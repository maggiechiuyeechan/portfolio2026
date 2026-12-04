import PresentationVideo from "./PresentationVideo";
import PresentationArrow from "./PresentationArrow";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import HeadspaceHeroDemo from "../work/HeadspaceHeroDemo";
import UberEPaletteDemo from "../work/UberEPaletteDemo";
import UberVehicleDashboardDemo from "../work/UberVehicleDashboardDemo";

export type PresentationGalleryItem = {
  src: string;
  label: string;
  media?: "headspace" | "uber-dashboard" | "uber-epalette" | "video";
  elevation?: boolean;
  borderElevation?: boolean;
  aspectRatio?: string;
  notesId?: string;
};

type PresentationGalleryProps = {
  items: PresentationGalleryItem[];
  alignment?: "start" | "center";
  activeIndex?: number;
  onSelect?: (index: number) => void;
};

const galleryTransition = "transform 0.42s cubic-bezier(0.25, 0.1, 0.25, 1)";
const galleryIntervalMs = 6000;

export default function PresentationGallery({ items, alignment = "center", activeIndex, onSelect }: PresentationGalleryProps) {
  const [localActive, setActive] = useState(0);
  const active = activeIndex ?? localActive;
  const [hasNavigated, setHasNavigated] = useState(false);
  const [isTimerPaused, setIsTimerPaused] = useState(false);
  const [trackX, setTrackX] = useState(0);
  const viewportRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLElement | null>>([]);
  const previousActive = useRef(active);
  const item = items[active];

  useEffect(() => {
    if (activeIndex !== undefined || items.length < 2 || isTimerPaused) return;
    const timer = window.setTimeout(() => {
      setHasNavigated(true);
      setActive(value => (value + 1) % items.length);
    }, galleryIntervalMs);
    return () => window.clearTimeout(timer);
  }, [active, activeIndex, isTimerPaused, items.length]);

  const measureTrack = useCallback(() => {
    const viewport = viewportRef.current;
    const activeItem = itemRefs.current[active];
    if (!viewport || !activeItem) return;

    const leftInset = alignment === "center"
      ? (viewport.clientWidth - activeItem.offsetWidth) / 2
      : viewport.clientWidth * (64 / 1728);
    setTrackX(leftInset - activeItem.offsetLeft);
  }, [active, alignment]);

  useLayoutEffect(() => {
    if (previousActive.current !== active) {
      setHasNavigated(true);
      previousActive.current = active;
    }
    measureTrack();
    const observer = new ResizeObserver(measureTrack);
    if (viewportRef.current) observer.observe(viewportRef.current);
    itemRefs.current.forEach((node) => node && observer.observe(node));
    return () => observer.disconnect();
  }, [active, items, measureTrack]);

  const move = (direction: number) => {
    setIsTimerPaused(true);
    setHasNavigated(true);
    const next = (active + direction + items.length) % items.length;
    if (onSelect) onSelect(next);
    else setActive(next);
  };

  return (
    <div className="axm-gallery-component" style={{ "--presentation-gallery-timer-duration": `${galleryIntervalMs}ms` } as CSSProperties}>
      <div className="axm-gallery-viewport" ref={viewportRef} aria-live="polite">
        <div
          className="axm-gallery-track"
          style={{ transform: `translateX(${trackX}px)`, transition: hasNavigated ? galleryTransition : "none" }}
        >
          {items.map((galleryItem, index) => (
            <figure
              className={`axm-gallery-item${index === active ? " axm-gallery-item--active" : ""}${galleryItem.media === "headspace" ? " axm-gallery-item--headspace" : ""}${galleryItem.media === "uber-dashboard" ? " axm-gallery-item--uber-dashboard" : ""}${galleryItem.media === "uber-epalette" ? " axm-gallery-item--uber-epalette" : ""}${galleryItem.elevation === false ? " axm-gallery-item--flat" : ""}${galleryItem.borderElevation === false ? " axm-gallery-item--no-border-elevation" : ""}`}
              style={galleryItem.aspectRatio && (!galleryItem.media || galleryItem.media === "video") ? { aspectRatio: galleryItem.aspectRatio } : undefined}
              key={galleryItem.src}
              ref={(node) => { itemRefs.current[index] = node; }}
              aria-hidden={index !== active}
            >
              {galleryItem.media === "headspace" ? (
                <HeadspaceHeroDemo compactOnMobile={false} />
              ) : galleryItem.media === "uber-dashboard" ? (
                <UberVehicleDashboardDemo />
              ) : galleryItem.media === "uber-epalette" ? (
                <UberEPaletteDemo autoPlay />
              ) : galleryItem.media === "video" ? (
                <PresentationVideo
                  src={galleryItem.src}
                  onLoadedMetadata={measureTrack}
                  aria-label={galleryItem.label}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload={index === 0 ? "auto" : "metadata"}
                />
              ) : (
                <img src={galleryItem.src} alt={galleryItem.label} loading={Math.abs(index - active) <= 1 ? "eager" : "lazy"} decoding="async" onLoad={measureTrack} />
              )}
            </figure>
          ))}
        </div>
      </div>
      <div className="axm-gallery-meta">
        <span key={active} className={`axm-gallery-timer-caption${isTimerPaused || activeIndex !== undefined ? " axm-gallery-timer-caption--paused" : ""}`} aria-live="polite">
          {String(active + 1).padStart(2, "0")}/{String(items.length).padStart(2, "0")}: {item.label}
        </span>
        <div className="axm-gallery-switcher-buttons">
          <PresentationArrow direction="previous" onClick={() => move(-1)} aria-label="Previous gallery image" />
          <PresentationArrow direction="next" onClick={() => move(1)} aria-label="Next gallery image" />
        </div>
      </div>
    </div>
  );
}
