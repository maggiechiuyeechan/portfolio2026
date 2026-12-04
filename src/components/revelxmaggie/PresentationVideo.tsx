import { useState, type VideoHTMLAttributes } from "react";
import dimensions from "./video-dimensions.json";

/** Reserve video geometry before metadata; reveal only a decoded frame or poster. */
export default function PresentationVideo({ src, style, width, height, onLoadedData, onCanPlay, ...props }: VideoHTMLAttributes<HTMLVideoElement>) {
  const [readySrc, setReadySrc] = useState<string>();
  const size = (dimensions as Record<string, number[]>)[src?.split("#")[0].split("?")[0] ?? ""];
  const ready = readySrc === src || Boolean(props.poster);
  return <video {...props} src={src} width={width ?? size?.[0]} height={height ?? size?.[1]}
    style={{ ...style, aspectRatio: style?.aspectRatio ?? (size ? `${size[0]} / ${size[1]}` : undefined), background: "transparent", visibility: ready ? style?.visibility : "hidden" }}
    onLoadedData={event => { setReadySrc(src); onLoadedData?.(event); }}
    onCanPlay={event => { setReadySrc(src); onCanPlay?.(event); }} />;
}
