'use client';

import {
  useState,
  useEffect,
  useCallback,
  useRef,
  useSyncExternalStore,
  type KeyboardEvent,
  type TouchEvent,
} from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Calendar,
  Clock,
  MapPin,
  X,
  ArrowUpRight,
} from 'lucide-react';
import {
  CHRISTMAS_EXPERIENCES,
  type ChristmasExperience,
} from '@/lib/campaign-data';
import { usePrefersReducedMotion } from '@/lib/use-reduced-motion';

function subscribeResize(callback: () => void) {
  window.addEventListener('resize', callback);
  return () => window.removeEventListener('resize', callback);
}

function getVisibleCountSnapshot(): number {
  const width = window.innerWidth;
  if (width >= 640) return 2;
  return 1;
}

export default function ExperiencesCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [selectedExp, setSelectedExp] = useState<ChristmasExperience | null>(
    null
  );

  const visibleCount = useSyncExternalStore(
    subscribeResize,
    getVisibleCountSnapshot,
    () => 2
  );

  const prefersReducedMotion = usePrefersReducedMotion();

  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const totalItems = CHRISTMAS_EXPERIENCES.length;

  const maxIndex = Math.max(0, totalItems - visibleCount);
  const safeIndex = Math.min(currentIndex, maxIndex);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  // Gentle autoplay paused on hover, focus, modal open, or reduced motion
  useEffect(() => {
    if (isPaused || selectedExp || prefersReducedMotion) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 5200);
    return () => clearInterval(timer);
  }, [isPaused, selectedExp, prefersReducedMotion, maxIndex]);

  // Close detail modal on Escape
  useEffect(() => {
    if (!selectedExp) return;
    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedExp(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedExp]);

  const handleKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    }
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0].clientX;
    touchEndX.current = null;
    setIsPaused(true);
  };

  const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current !== null && touchEndX.current !== null) {
      const delta = touchStartX.current - touchEndX.current;
      if (Math.abs(delta) > 40) {
        if (delta > 0) handleNext();
        else handlePrev();
      }
    }
    touchStartX.current = null;
    touchEndX.current = null;
    setIsPaused(false);
  };

  // On mobile show 1 full-width card; on tablet and desktop show 2 large cards
  const slideWidthPercent = 100 / visibleCount;
  const translatePercent = safeIndex * slideWidthPercent;

  return (
    <section
      aria-label="Christmas Experiences Gallery"
      aria-roledescription="carousel"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      className="relative mx-auto w-full max-w-[1280px] px-2 pt-6 pb-1 focus-visible:outline-none sm:px-6 sm:pt-8 sm:pb-2 lg:px-8 lg:pt-10"
    >
      <div className="relative flex items-center">
        {/* Previous Enlarged Circular Frosted-Glass Arrow Button on Left Center Edge */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous Christmas experiences"
          className="absolute top-[41%] left-1 z-30 inline-flex h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#FFF4DF]/50 bg-[#3B0709]/34 text-[#FFF4DF] shadow-[inset_0_1px_0_rgba(255,244,223,0.4)] backdrop-blur-[5px] transition-all duration-200 hover:scale-105 hover:border-[#F2D59B]/90 hover:bg-[#3B0709]/48 active:scale-95 focus-visible:ring-2 focus-visible:ring-[#D9B46C] focus-visible:outline-none sm:left-0 sm:h-14 sm:w-14"
        >
          <ChevronLeft className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={1.5} />
        </button>

        {/* Carousel Track Viewport */}
        <div
          className="w-full overflow-hidden pt-2 pb-1 sm:py-3"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className={`flex ${
              prefersReducedMotion
                ? ''
                : 'transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]'
            }`}
            style={{
              transform:
                translatePercent === 0
                  ? 'translate3d(0, 0, 0)'
                  : `translate3d(-${translatePercent}%, 0, 0)`,
            }}
          >
            {CHRISTMAS_EXPERIENCES.map((exp) => (
              <div
                key={exp.id}
                style={{ width: `${slideWidthPercent}%` }}
                className="shrink-0 px-1 pb-1 sm:px-2.5 sm:pb-6"
              >
                <div
                  role="button"
                  tabIndex={0}
                  aria-label={`View details for ${exp.title}`}
                  onClick={() => setSelectedExp(exp)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      e.stopPropagation();
                      setSelectedExp(exp);
                    }
                  }}
                  className="group block w-full cursor-pointer text-left focus-visible:outline-none"
                >
                  <div className="transition-transform duration-300 ease-out group-hover:-translate-y-1">
                    {/* Scalloped Cream Card Border PNG framing the Experience Photograph */}
                    <div className="relative aspect-[3/2] w-full group-focus-visible:ring-2 group-focus-visible:ring-[#D9B46C]">
                      {/* Layer 1: Experience Photograph aligned inside transparent cutout with sharp edges */}
                      <div className="absolute inset-x-[5.4%] inset-y-[7.6%] z-0 overflow-hidden rounded-[7px] bg-[#3B0709]">
                        <Image
                          src={exp.image}
                          alt={exp.alt}
                          fill
                          loading="lazy"
                          sizes="(max-width: 640px) 96vw, (max-width: 1024px) 48vw, 580px"
                          referrerPolicy="no-referrer"
                          className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                      </div>

                      {/* Layer 2: Scalloped Cream Card Border PNG Overlay */}
                      <Image
                        src="/assets/campaign/Scalloped Cream Card Border.png"
                        alt=""
                        fill
                        loading="lazy"
                        aria-hidden="true"
                        sizes="(max-width: 640px) 98vw, (max-width: 1024px) 50vw, 600px"
                        referrerPolicy="no-referrer"
                        className="pointer-events-none z-10 object-fill select-none"
                      />
                    </div>

                    {/* Overlapping Golden Bow Green Gift Label Plaque */}
                    <div className="relative z-20 mx-auto -mt-11 aspect-[1920/819] w-[86%] transition-transform duration-200 group-hover:scale-[1.02] sm:-mt-12 lg:-mt-14">
                      <Image
                        src="/assets/campaign/Golden Bow Green Gift Label.png"
                        alt=""
                        fill
                        loading="lazy"
                        aria-hidden="true"
                        sizes="(max-width: 640px) 88vw, (max-width: 1024px) 44vw, 500px"
                        referrerPolicy="no-referrer"
                        className="pointer-events-none object-contain select-none"
                      />
                      <div className="absolute inset-x-[6%] top-[38%] bottom-[8%] flex items-center justify-center text-center">
                        <h3 className="font-gift text-[22px] leading-[1.08] tracking-[0.015em] text-[#FFF4DF] sm:text-[23px] lg:text-[27px] xl:text-[30px]">
                          <span className="block font-semibold">
                            {exp.shortLines[0]}
                          </span>
                          <span className="block font-light tracking-[0.02em]">
                            {exp.shortLines[1]}
                          </span>
                        </h3>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Next Enlarged Circular Frosted-Glass Arrow Button on Right Center Edge */}
        <button
          type="button"
          onClick={handleNext}
          aria-label="Next Christmas experiences"
          className="absolute top-[41%] right-1 z-30 inline-flex h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#FFF4DF]/50 bg-[#3B0709]/34 text-[#FFF4DF] shadow-[inset_0_1px_0_rgba(255,244,223,0.4)] backdrop-blur-[5px] transition-all duration-200 hover:scale-105 hover:border-[#F2D59B]/90 hover:bg-[#3B0709]/48 active:scale-95 focus-visible:ring-2 focus-visible:ring-[#D9B46C] focus-visible:outline-none sm:right-0 sm:h-14 sm:w-14"
        >
          <ChevronRight className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={1.5} />
        </button>
      </div>

      {/* Experience Quick-View Modal */}
      <AnimatePresence>
        {selectedExp && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedExp(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-[2px]"
            role="dialog"
            aria-modal="true"
            aria-labelledby="exp-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="bg-ivory-paper relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-[7px] border border-[#D9B46C]"
            >
              <button
                type="button"
                onClick={() => setSelectedExp(null)}
                aria-label="Close experience details"
                className="absolute top-3 right-3 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-[7px] border border-[#D9B46C]/70 bg-[#780B0D]/90 text-[#FFF4DF] transition-colors hover:bg-[#5E070A] focus-visible:ring-2 focus-visible:ring-[#FFF4DF] focus-visible:outline-none"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative aspect-[16/10] w-full bg-[#3B0709]">
                <Image
                  src={selectedExp.image}
                  alt={selectedExp.alt}
                  fill
                  sizes="448px"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </div>

              <div className="p-5 sm:p-6">
                <p className="text-[11px] font-bold tracking-[0.16em] text-[#234D39] uppercase">
                  FELIX PLAZA FESTIVE EXPERIENCE
                </p>
                <h3
                  id="exp-modal-title"
                  className="font-display mt-1 text-[21px] leading-tight font-bold tracking-[0.03em] text-[#780B0D]"
                >
                  {selectedExp.title}
                </h3>
                <p className="mt-2.5 text-[14px] leading-relaxed text-[#46332A]">
                  {selectedExp.description}
                </p>

                <div className="mt-4 space-y-2 border-t border-[#E4CCA3] pt-3.5 text-[13px] text-[#553D31]">
                  {selectedExp.sessions && selectedExp.sessions.length > 0 ? (
                    <div className="space-y-2">
                      {selectedExp.sessions.map((session) => (
                        <div
                          key={`${session.date}-${session.timing}`}
                          className="flex flex-wrap items-center gap-x-4 gap-y-1 rounded-[5px] border border-[#E4CCA3]/75 bg-[#FDF6E7]/85 px-2.5 py-1.5"
                        >
                          <p className="flex items-center gap-1.5 font-medium text-[#33251F]">
                            <Calendar
                              className="h-3.5 w-3.5 shrink-0 text-[#8B1114]"
                              aria-hidden="true"
                            />
                            <span>{session.date}</span>
                          </p>
                          <p className="flex items-center gap-1.5 text-[#553D31]">
                            <Clock
                              className="h-3.5 w-3.5 shrink-0 text-[#8B1114]"
                              aria-hidden="true"
                            />
                            <span>{session.timing}</span>
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <>
                      {selectedExp.dateLabel && (
                        <p className="flex items-center gap-2">
                          <Calendar
                            className="h-4 w-4 shrink-0 text-[#8B1114]"
                            aria-hidden="true"
                          />
                          <span>{selectedExp.dateLabel}</span>
                        </p>
                      )}
                      {selectedExp.timingLabel && (
                        <p className="flex items-center gap-2">
                          <Clock
                            className="h-4 w-4 shrink-0 text-[#8B1114]"
                            aria-hidden="true"
                          />
                          <span>{selectedExp.timingLabel}</span>
                        </p>
                      )}
                    </>
                  )}

                  <p className="flex items-center gap-2">
                    <MapPin
                      className="h-4 w-4 shrink-0 text-[#8B1114]"
                      aria-hidden="true"
                    />
                    <span>{selectedExp.location}</span>
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-3">
                  <a
                    href="#register"
                    onClick={() => setSelectedExp(null)}
                    className="flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-[7px] bg-[#7D0E12] px-4 py-2.5 text-xs font-bold tracking-[0.1em] text-[#FFF4DF] uppercase transition-colors hover:bg-[#66090C]"
                  >
                    <span>Reserve Free Entry Pass</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
