'use client';

import { useSyncExternalStore } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { usePrefersReducedMotion } from '@/lib/use-reduced-motion';

const SCROLL_THRESHOLD = 220;

function subscribeScroll(callback: () => void) {
  window.addEventListener('scroll', callback, { passive: true });
  window.addEventListener('resize', callback, { passive: true });
  return () => {
    window.removeEventListener('scroll', callback);
    window.removeEventListener('resize', callback);
  };
}

function getScrollProgressSnapshot(): number {
  const scrollTop = window.scrollY;
  if (scrollTop <= SCROLL_THRESHOLD) return -1;
  const maxScroll = Math.max(
    1,
    document.documentElement.scrollHeight - window.innerHeight
  );
  return Math.min(1, Math.max(0, scrollTop / maxScroll));
}

export default function BackToTopButton() {
  const prefersReducedMotion = usePrefersReducedMotion();

  const progress = useSyncExternalStore(
    subscribeScroll,
    getScrollProgressSnapshot,
    () => -1
  );

  const isVisible = progress >= 0;
  const progressDeg = Math.round(Math.max(0, progress) * 360);

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          type="button"
          onClick={handleScrollToTop}
          aria-label="Back to top"
          title="Back to top"
          initial={
            prefersReducedMotion
              ? { opacity: 1 }
              : { opacity: 0, scale: 0.85, y: 12 }
          }
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={
            prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, scale: 0.85, y: 12 }
          }
          transition={{
            duration: prefersReducedMotion ? 0 : 0.22,
            ease: [0.16, 1, 0.3, 1],
          }}
          style={{
            background: `conic-gradient(#E6C782 ${progressDeg}deg, rgba(255, 244, 223, 0.3) ${progressDeg}deg 360deg)`,
          }}
          className="fixed right-4 bottom-5 z-40 inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-full p-[2px] shadow-[0_6px_18px_rgba(38,4,6,0.42)] transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:ring-2 focus-visible:ring-[#E6C782] focus-visible:ring-offset-2 focus-visible:ring-offset-[#63080B] focus-visible:outline-none sm:right-6 sm:bottom-6 sm:h-[52px] sm:w-[52px] lg:right-8 lg:bottom-8"
        >
          <span className="flex h-full w-full items-center justify-center rounded-full bg-[#780B0D] text-[#FFF4DF] transition-colors duration-200 hover:bg-[#8E1014]">
            <motion.span
              animate={
                prefersReducedMotion ? undefined : { y: [2, -2.5, 2] }
              }
              transition={
                prefersReducedMotion
                  ? undefined
                  : {
                      duration: 1.6,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }
              }
              className="inline-flex items-center justify-center"
            >
              <ArrowUp className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
            </motion.span>
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
