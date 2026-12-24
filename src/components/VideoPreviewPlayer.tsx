import { useEffect, useRef, useState } from 'react';
import { getPosterSize, getPosterThumbSrc } from '../data/portfolio';

interface VideoPreviewPlayerProps {
  src: string;
  poster: string;
  alt: string;
  aspect?: 'landscape' | 'portrait';
  active?: boolean;
  className?: string;
}

export function VideoPreviewPlayer({
  src,
  poster,
  alt,
  aspect = 'portrait',
  active = false,
  className = '',
}: VideoPreviewPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [inView, setInView] = useState(false);
  const [hasActivated, setHasActivated] = useState(active);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setReducedMotion(
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  }, []);

  useEffect(() => {
    if (active) setHasActivated(true);
  }, [active]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (active && inView && !reducedMotion) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [active, inView, reducedMotion]);

  const showVideo = active && inView && !reducedMotion;
  const [w, h] = getPosterSize(aspect, poster, false);
  const thumbPoster = getPosterThumbSrc(poster);

  return (
    <div ref={containerRef} className={`relative h-full w-full overflow-hidden ${className}`}>
      <img
        src={poster}
        srcSet={`${thumbPoster} ${aspect === 'landscape' ? 280 : 220}w, ${poster} ${w}w`}
        sizes="(max-width: 1024px) 92vw, 594px"
        alt={alt}
        width={w}
        height={h}
        loading="lazy"
        decoding="async"
        className={`h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] ${
          showVideo ? 'opacity-0' : 'opacity-100'
        }`}
      />
      {hasActivated && (
        <video
          ref={videoRef}
          src={src}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
            showVideo ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        />
      )}
    </div>
  );
}
