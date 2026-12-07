"use client";
import { useEffect, useRef } from "react";

/** Muted, looping, controls-free background-style video.
 *  React doesn't emit the `muted` attribute in server HTML, which blocks autoplay
 *  on iOS/Safari, so we set it and call play() on mount. */
export function LoopVideo({ src, poster, label, className }: { src: string; poster?: string; label: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    v.defaultMuted = true;
    v.setAttribute("muted", "");
    v.play().catch(() => {}); // stays on the poster if the browser refuses (e.g. Low Power Mode)
  }, []);
  return (
    <video ref={ref} className={className} src={src} poster={poster} autoPlay muted loop playsInline preload="auto"
      disablePictureInPicture disableRemotePlayback aria-label={label} />
  );
}
