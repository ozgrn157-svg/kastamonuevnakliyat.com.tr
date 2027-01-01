"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Ekranın fiziksel piksel genişliğine (CSS genişlik × piksel yoğunluğu) göre
 * uygun hero videosunu seçer: 1080p, 1440p (QHD) veya 4K.
 */
function pickSource(): string {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const need = window.innerWidth * dpr;
  if (need >= 700) return "/media/hero-2160.mp4";
  if (need >= 350) return "/media/hero-1440.mp4";
  return "/media/hero-1080.mp4";
}

export default function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    setSrc(pickSource());
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!v || !src) return;
    if (v.getAttribute("src") !== src) v.src = src;
    v.load();
    const p = v.play();
    if (p) p.catch(() => {});
  }, [src]);

  return (
    <video
      ref={ref}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      poster="/media/hero-poster.webp"
      aria-hidden="true"
      tabIndex={-1}
      disablePictureInPicture
      onError={(e) => {
        if (src && src !== "/media/hero-1080.mp4") {
          setSrc("/media/hero-1080.mp4");
          return;
        }
        (e.currentTarget as HTMLVideoElement).style.display = "none";
      }}
    />
  );
}
