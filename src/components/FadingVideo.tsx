import { useEffect, useRef } from 'react';

interface FadingVideoProps {
  src: string;
  className?: string;
  fadeMs?: number;
  fadeOutLead?: number;
}

/**
 * Custom requestAnimationFrame-driven crossfading video loop
 * (no CSS transitions, manual loop via `ended`, matching the reference spec).
 */
export function FadingVideo({
  src,
  className = '',
  fadeMs = 500,
  fadeOutLead = 0.55,
}: FadingVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !src) return;

    let rafId: number | null = null;
    let timerId: number | null = null;
    let fadingOut = false;

    video.muted = true;
    video.loop = false;
    video.style.opacity = '0';

    const fadeTo = (target: number, duration: number) => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      const start = parseFloat(video.style.opacity || '0') || 0;
      const t0 = performance.now();

      const step = (now: number) => {
        const progress = duration > 0 ? Math.min(1, (now - t0) / duration) : 1;
        video.style.opacity = String(start + (target - start) * progress);
        rafId = progress < 1 ? requestAnimationFrame(step) : null;
      };
      rafId = requestAnimationFrame(step);
    };

    const safePlay = () => {
      const promise = video.play();
      if (promise && typeof promise.catch === 'function') {
        promise.catch(() => {});
      }
    };

    const onLoadedData = () => {
      video.style.opacity = '0';
      safePlay();
      fadeTo(1, fadeMs);
    };

    const onTimeUpdate = () => {
      const d = video.duration;
      if (fadingOut || !d || !Number.isFinite(d)) return;
      const remaining = d - video.currentTime;
      if (remaining <= fadeOutLead && remaining > 0) {
        fadingOut = true;
        fadeTo(0, fadeMs);
      }
    };

    const onEnded = () => {
      video.style.opacity = '0';
      timerId = window.setTimeout(() => {
        video.currentTime = 0;
        safePlay();
        fadingOut = false;
        fadeTo(1, fadeMs);
      }, 100);
    };

    video.addEventListener('loadeddata', onLoadedData);
    video.addEventListener('timeupdate', onTimeUpdate);
    video.addEventListener('ended', onEnded);

    if (video.readyState >= 2) {
      onLoadedData();
    }

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      if (timerId !== null) window.clearTimeout(timerId);
      video.removeEventListener('loadeddata', onLoadedData);
      video.removeEventListener('timeupdate', onTimeUpdate);
      video.removeEventListener('ended', onEnded);
    };
  }, [src, fadeMs, fadeOutLead]);

  if (!src) return null;

  return (
    <video
      ref={videoRef}
      src={src}
      autoPlay
      muted
      playsInline
      preload="auto"
      aria-hidden="true"
      className={className}
      style={{ opacity: 0 }}
    />
  );
}
