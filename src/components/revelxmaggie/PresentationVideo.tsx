import { useMemo, useState, type VideoHTMLAttributes } from "react";
import dimensions from "./video-dimensions.json";
import posters from "./video-posters.json";
import { preparedMedia } from "./prepared-media";

/** Reserve video geometry before metadata; reveal only a decoded frame or poster. */
export default function PresentationVideo({ src, style, width, height, onLoadedData, onCanPlay, ...props }: VideoHTMLAttributes<HTMLVideoElement>) {
  const playbackSrc = useMemo(() => src ? preparedMedia(src) : src, [src]);
  const [readySrc, setReadySrc] = useState<string>();
  const size = (dimensions as Record<string, number[]>)[src?.split("#")[0].split("?")[0] ?? ""];
  const poster = props.poster ?? (posters as Record<string, string>)[src?.split("#")[0].split("?")[0] ?? ""];
  const ready = readySrc === src || Boolean(poster);
  return <video {...props} poster={poster} src={playbackSrc} width={width ?? size?.[0]} height={height ?? size?.[1]}
    style={{ ...style, aspectRatio: style?.aspectRatio ?? (size ? `${size[0]} / ${size[1]}` : undefined), background: "transparent", visibility: ready ? style?.visibility : "hidden" }}
    onLoadedData={event => { setReadySrc(src); onLoadedData?.(event); }}
    onCanPlay={event => { setReadySrc(src); onCanPlay?.(event); }} />;
}
