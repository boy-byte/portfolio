import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import type { Doom3DVariant } from './Doom3DScene';

const Doom3DScene = lazy(() =>
  import('./Doom3DScene').then((mod) => ({ default: mod.Doom3DScene }))
);

interface LazyDoom3DProps {
  variant?: Doom3DVariant;
  awakened?: boolean;
  interactiveSpinTick?: number;
  targetYaw?: number;
  className?: string;
  /**
   * When true (for example on Hero pointer/touch interaction), mounts immediately.
   * Otherwise waits until container enters near-viewport (`rootMargin`).
   */
  mountNow?: boolean;
  rootMargin?: string;
}

export function LazyDoom3D({
  variant = 'logo-relic',
  awakened = false,
  interactiveSpinTick = 0,
  targetYaw = 0,
  className = '',
  mountNow = false,
  rootMargin = '220px 0px',
}: LazyDoom3DProps) {
  const holderRef = useRef<HTMLDivElement>(null);
  const [shouldMount, setShouldMount] = useState(
    () => mountNow || awakened
  );

  useEffect(() => {
    if (mountNow || awakened) {
      setShouldMount(true);
    }
  }, [mountNow, awakened]);

  useEffect(() => {
    if (shouldMount || variant === 'hero-stage') return;
    const el = holderRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldMount(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldMount, variant, rootMargin]);

  return (
    <div ref={holderRef} className={`h-full w-full ${className}`} aria-hidden="true">
      {shouldMount && (
        <Suspense fallback={<div className="h-full w-full" aria-hidden="true" />}>
          <Doom3DScene
            variant={variant}
            awakened={awakened}
            interactiveSpinTick={interactiveSpinTick}
            targetYaw={targetYaw}
          />
        </Suspense>
      )}
    </div>
  );
}
