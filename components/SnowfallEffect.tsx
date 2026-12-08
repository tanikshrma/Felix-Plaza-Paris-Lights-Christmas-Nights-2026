'use client';

import { useMemo, useSyncExternalStore, type CSSProperties } from 'react';

type ViewportTier = 'mobile' | 'tablet' | 'desktop';
type FlakeCategory = 'small-dot' | 'small-flake' | 'medium-flake' | 'large-flake';

interface SnowParticle {
  id: number;
  category: FlakeCategory;
  leftPercent: number;
  sizePx: number;
  opacity: number;
  fallDurationSec: number;
  fallDelaySec: number;
  driftDurationSec: number;
  driftDelaySec: number;
  driftDistancePx: number;
  spinDurationSec: number;
  spinDirection: 'normal' | 'reverse';
  initialRotationDeg: number;
  blurPx: number;
}

const emptySubscribe = () => () => {};

function subscribeResize(callback: () => void) {
  window.addEventListener('resize', callback, { passive: true });
  return () => window.removeEventListener('resize', callback);
}

function getViewportTierSnapshot(): ViewportTier {
  const width = window.innerWidth;
  if (width >= 1024) return 'desktop';
  if (width >= 640) return 'tablet';
  return 'mobile';
}

function subscribeReducedMotion(callback: () => void) {
  const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
  mql.addEventListener('change', callback);
  return () => mql.removeEventListener('change', callback);
}

function getReducedMotionSnapshot(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function subscribeVisibility(callback: () => void) {
  document.addEventListener('visibilitychange', callback);
  return () => document.removeEventListener('visibilitychange', callback);
}

function getVisibilityHiddenSnapshot(): boolean {
  return document.hidden;
}

function randomRange(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

function generateSnowParticles(tier: ViewportTier): SnowParticle[] {
  // Responsive counts: Desktop 35-50, Tablet 20-30, Mobile 12-20
  const count = tier === 'desktop' ? 44 : tier === 'tablet' ? 24 : 16;
  const sizeScale = tier === 'mobile' ? 0.78 : tier === 'tablet' ? 0.88 : 1;

  const particles: SnowParticle[] = [];

  for (let i = 0; i < count; i++) {
    // Stratify horizontal placement gently across the viewport so flakes cover red areas naturally
    const bandWidth = 100 / count;
    const leftPercent = Math.min(
      98.5,
      Math.max(1.5, i * bandWidth + randomRange(0, bandWidth))
    );

    const roll = Math.random();
    let category: FlakeCategory;
    let baseSize: number;
    let opacity: number;
    let blurPx = 0;

    if (roll < 0.34) {
      // Tiny soft white snow dots (4-8px)
      category = 'small-dot';
      baseSize = randomRange(4, 7.5);
      opacity = randomRange(0.2, 0.55);
      if (Math.random() < 0.35) blurPx = Number(randomRange(0.6, 1.3).toFixed(1));
    } else if (roll < 0.52) {
      // Small decorative snowflake PNGs (6-8px)
      category = 'small-flake';
      baseSize = randomRange(6, 8);
      opacity = randomRange(0.22, 0.55);
    } else if (roll < 0.82) {
      // Medium decorative snowflake PNGs (10-18px)
      category = 'medium-flake';
      baseSize = randomRange(10, 18);
      opacity = randomRange(0.2, 0.62);
      if (Math.random() < 0.25) blurPx = Number(randomRange(0.5, 1.0).toFixed(1));
    } else {
      // Large decorative snowflake PNGs (22-32px) with occasional depth blur
      category = 'large-flake';
      baseSize = randomRange(22, 32);
      opacity = randomRange(0.15, 0.48);
      if (Math.random() < 0.45) blurPx = Number(randomRange(0.8, 1.8).toFixed(1));
    }

    const sizePx = Number(Math.max(3.5, baseSize * sizeScale).toFixed(1));
    const fallDurationSec = Number(randomRange(12, 25).toFixed(2));
    // Negative delay distributes flakes seamlessly from top to bottom immediately on load
    const fallDelaySec = Number((-randomRange(0, fallDurationSec)).toFixed(2));

    const driftDurationSec = Number(randomRange(5.5, 11).toFixed(2));
    const driftDelaySec = Number((-randomRange(0, driftDurationSec)).toFixed(2));
    const driftMagnitude =
      tier === 'mobile' ? randomRange(10, 22) : randomRange(16, 36);
    const driftDistancePx = Number(
      (Math.random() < 0.5 ? -driftMagnitude : driftMagnitude).toFixed(1)
    );

    const spinDurationSec = Number(randomRange(10, 24).toFixed(2));
    const spinDirection = Math.random() < 0.5 ? 'normal' : 'reverse';
    const initialRotationDeg = Math.floor(randomRange(0, 360));

    particles.push({
      id: i,
      category,
      leftPercent: Number(leftPercent.toFixed(2)),
      sizePx,
      opacity: Number(opacity.toFixed(2)),
      fallDurationSec,
      fallDelaySec,
      driftDurationSec,
      driftDelaySec,
      driftDistancePx,
      spinDurationSec,
      spinDirection,
      initialRotationDeg,
      blurPx,
    });
  }

  return particles;
}

export default function SnowfallEffect() {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const tier = useSyncExternalStore<ViewportTier>(
    subscribeResize,
    getViewportTierSnapshot,
    () => 'desktop'
  );

  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );

  const isTabHidden = useSyncExternalStore(
    subscribeVisibility,
    getVisibilityHiddenSnapshot,
    () => false
  );

  const particles = useMemo(() => {
    if (!isClient || prefersReducedMotion) return [];
    return generateSnowParticles(tier);
  }, [isClient, prefersReducedMotion, tier]);

  if (!isClient || prefersReducedMotion || particles.length === 0) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className={`snowfall-layer pointer-events-none fixed inset-0 z-[1] overflow-hidden select-none${
        isTabHidden ? ' snowfall-paused' : ''
      }`}
    >
      {particles.map((flake) => {
        const trackStyle = {
          left: `${flake.leftPercent}%`,
          animationDuration: `${flake.fallDurationSec}s`,
          animationDelay: `${flake.fallDelaySec}s`,
          '--flake-opacity': flake.opacity,
        } as CSSProperties;

        const driftStyle = {
          animationDuration: `${flake.driftDurationSec}s`,
          animationDelay: `${flake.driftDelaySec}s`,
          '--drift-x': `${flake.driftDistancePx}px`,
        } as CSSProperties;

        const visualStyle: CSSProperties = {
          width: `${flake.sizePx}px`,
          height: `${flake.sizePx}px`,
          filter: flake.blurPx > 0 ? `blur(${flake.blurPx}px)` : undefined,
        };

        if (flake.category === 'small-dot') {
          return (
            <span
              key={flake.id}
              className="snowfall-track"
              style={trackStyle}
            >
              <span className="snowfall-drift" style={driftStyle}>
                <span className="snowfall-dot" style={visualStyle} />
              </span>
            </span>
          );
        }

        const spinStyle = {
          ...visualStyle,
          animationDuration: `${flake.spinDurationSec}s`,
          animationDirection: flake.spinDirection,
          '--start-rot': `${flake.initialRotationDeg}deg`,
        } as CSSProperties;

        return (
          <span
            key={flake.id}
            className="snowfall-track"
            style={trackStyle}
          >
            <span className="snowfall-drift" style={driftStyle}>
              <span className="snowfall-flake-png" style={spinStyle} />
            </span>
          </span>
        );
      })}
    </div>
  );
}
