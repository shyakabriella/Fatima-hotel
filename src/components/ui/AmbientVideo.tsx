"use client";

import { useEffect, useRef, useState } from "react";

export default function AmbientVideo({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [hasPlayed, setHasPlayed] = useState(false);
  const [pausedByGuest, setPausedByGuest] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video || !("IntersectionObserver" in window)) return;

    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const data = navigator as Navigator & { connection?: { saveData?: boolean } };
    let visible = false;

    function syncPlayback() {
      if (!video) return;
      if (!visible || motion.matches || data.connection?.saveData || document.hidden || pausedByGuest) {
        video.pause();
        return;
      }
      if (!video.getAttribute("src")) video.src = src;
      void video.play().catch(() => setPlaying(false));
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncPlayback();
    });
    observer.observe(video);
    motion.addEventListener("change", syncPlayback);
    document.addEventListener("visibilitychange", syncPlayback);

    return () => {
      observer.disconnect();
      motion.removeEventListener("change", syncPlayback);
      document.removeEventListener("visibilitychange", syncPlayback);
      video.pause();
    };
  }, [src, pausedByGuest]);

  return (
    <>
      <video
        ref={ref}
        className="ambient-video"
        data-playing={playing || (hasPlayed && pausedByGuest)}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        onPlaying={() => { setPlaying(true); setHasPlayed(true); }}
        onError={() => { setPlaying(false); setHasPlayed(false); }}
        onPause={() => setPlaying(false)}
      />
      {hasPlayed && (
        <button type="button" className="media-playback hotel-button" onClick={() => setPausedByGuest(!pausedByGuest)}>
          {pausedByGuest ? "Play video" : "Pause video"}
        </button>
      )}
    </>
  );
}
