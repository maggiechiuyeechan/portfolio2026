// Keep the original bytes available across slide changes; no re-encoding.
const prepared = new Map<string, string>();
const pending = new Map<string, Promise<void>>();

export function preparedMedia(src: string) {
  return prepared.get(src) ?? src;
}

export function prepareMedia(src: string): Promise<void> {
  if (prepared.has(src)) return Promise.resolve();
  const existing = pending.get(src);
  if (existing) return existing;
  const task = fetch(src, { priority: 'low' })
    .then(async response => {
      if (!response.ok) throw new Error(`Media load failed: ${response.status}`);
      prepared.set(src, URL.createObjectURL(await response.blob()));
    })
    .catch(() => { /* Fall back to normal loading; allow another attempt. */ })
    .finally(() => pending.delete(src));
  pending.set(src, task);
  return task;
}

export const largeProductMedia = [
  '/anthropicxmaggie/slides/product-scope/core-product.mp4',
  '/anthropicxmaggie/slides/product-scope/innovation-brain.gif',
];
