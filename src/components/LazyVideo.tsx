"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  /** Varyantların ortak yolu, ör. "/media/home" → home-1080.mp4, home-1440.mp4, home-2160.mp4 */
  base: string;
  poster: string;
  ariaLabel: string;
  className?: string;
};

/**
 * Hücrenin ekran genişliğine ve piksel yoğunluğuna göre HD/2K/4K varyantlardan
 * en uygun olanı seçer. Görünür alana girmeden video indirilmez; hareketi
 * azaltma tercihinde video yerine afiş görseli gösterilir.
 */
function pickSource(el: HTMLElement, base: string): string {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const need = (el.clientWidth || window.innerWidth / 2) * dpr;
  if (need >= 2000) return `${base}-2160.mp4`;
  if (need >= 1300) return `${base}-1440.mp4`;
  return `${base}-1080.mp4`;
}

export default function LazyVideo({ base, poster, ariaLabel, className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState(false);
  const [src, setSrc] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduce(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduce(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setSrc(pickSource(el, base));
      setVisible(true);
      setActive(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setSrc(pickSource(el, base));
            setVisible(true);
            setActive(true);
            io.disconnect();
          }
        }
      },
      { rootMargin: "300px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [base]);

  return (
    <div ref={ref} className={`video-shell ${className}`} data-visible={visible ? "true" : "false"}>
      {active && !reduce && !failed && src ? (
        <video
          key={src}
          src={src}
          poster={poster}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-label={ariaLabel}
          onError={() => {
            const hd = `${base}-1080.mp4`;
            if (src !== hd) setSrc(hd);
            else setFailed(true);
          }}
        />
      ) : (
        <img className="video-poster" src={poster} alt={ariaLabel} loading="lazy" decoding="async" />
      )}
    </div>
  );
}
