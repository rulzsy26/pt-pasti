"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

/**
 * Video latar hero. Autoplay, senyap, berulang.
 * - prefers-reduced-motion: video tidak diputar otomatis, hanya poster yang tampil.
 * - Tombol jeda/putar tersedia untuk aksesibilitas (WCAG 2.2.2).
 */
export function HeroVideo({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    video.muted = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    video.play().catch(() => {});
  }, []);

  function toggle() {
    const video = ref.current;
    if (!video) return;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  }

  return (
    <>
      <video
        ref={ref}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", zIndex: -2 }}
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden
        tabIndex={-1}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        <source src={src} type="video/mp4" />
      </video>
      {/* Lapisan navy + gradasi agar teks tetap terbaca di atas footage yang terang */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          zIndex: -1,
          background:
            "linear-gradient(90deg, rgba(10,28,46,0.92) 0%, rgba(16,42,67,0.78) 55%, rgba(16,42,67,0.5) 100%)",
        }}
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Jeda video latar" : "Putar video latar"}
        style={{ position: "absolute", bottom: 16, right: 16, zIndex: 10 }}
        className="grid size-10 place-items-center rounded-full bg-navy-950/60 text-white ring-1 ring-white/25 transition-colors hover:bg-navy-950/90"
      >
        {playing ? <Pause className="size-4" aria-hidden /> : <Play className="size-4" aria-hidden />}
      </button>
    </>
  );
}
