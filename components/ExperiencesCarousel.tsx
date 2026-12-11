'use client';

import {
  useState,
  useEffect,
  useCallback,
  useMemo,
  useRef,
  useSyncExternalStore,
  type KeyboardEvent,
  type PointerEvent,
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
  EVENT_DATE_FILTERS,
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
  const [selectedDate, setSelectedDate] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState(0);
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
  const pointerStartX = useRef<number | null>(null);
  const didDragRef = useRef(false);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const filteredEvents = useMemo(() => {
    if (selectedDate === 'all') return CHRISTMAS_EXPERIENCES;
    return CHRISTMAS_EXPERIENCES.filter((exp) =>
      exp.dates.includes(selectedDate)
    );
  }, [selectedDate]);

  const pages = useMemo(() => {
    const chunked: ChristmasExperience[][] = [];
    for (let i = 0; i < filteredEvents.length; i += visibleCount) {
      chunked.push(filteredEvents.slice(i, i + visibleCount));
    }
    return chunked;
  }, [filteredEvents, visibleCount]);

  const totalPages = pages.length;
  const safePage = Math.min(currentPage, Math.max(0, totalPages - 1));
  const canSlide = totalPages > 1;

  const handleFilterChange = (filterId: string) => {
    setSelectedDate(filterId);
    setCurrentPage(0);
  };

  const handleNext = useCallback(() => {
    if (totalPages <= 1) return;
    setCurrentPage((prev) => (prev >= totalPages - 1 ? 0 : prev + 1));
  }, [totalPages]);

  const handlePrev = useCallback(() => {
    if (totalPages <= 1) return;
    setCurrentPage((prev) => (prev <= 0 ? totalPages - 1 : prev - 1));
  }, [totalPages]);

  const openExperienceModal = (
    exp: ChristmasExperience,
    triggerEl?: HTMLElement | null
  ) => {
    if (triggerEl) {
      lastTriggerRef.current = triggerEl;
    } else if (document.activeElement instanceof HTMLElement) {
      lastTriggerRef.current = document.activeElement;
    }
    setSelectedExp(exp);
  };

  const closeExperienceModal = useCallback(() => {
    setSelectedExp(null);
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }, []);

  // Gentle 5-second autoplay paused on hover, focus, modal open, or reduced motion
  useEffect(() => {
    if (!canSlide || isPaused || selectedExp || prefersReducedMotion) return;
    const timer = setInterval(() => {
      setCurrentPage((prev) => (prev >= totalPages - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, [canSlide, isPaused, selectedExp, prefersReducedMotion, totalPages]);

  // Modal accessibility: background scroll lock, Escape close, and initial focus
  useEffect(() => {
    if (!selectedExp) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeExperienceModal();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      cancelAnimationFrame(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedExp, closeExperienceModal]);

  const handleCarouselKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!canSlide) return;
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
    if (canSlide && touchStartX.current !== null && touchEndX.current !== null) {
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

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || e.button !== 0 || !canSlide) return;
    pointerStartX.current = e.clientX;
    didDragRef.current = false;
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current === null) return;
    if (Math.abs(e.clientX - pointerStartX.current) > 12) {
      didDragRef.current = true;
    }
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current === null) return;
    const delta = pointerStartX.current - e.clientX;
    pointerStartX.current = null;
    if (canSlide && Math.abs(delta) > 45) {
      if (delta > 0) handleNext();
      else handlePrev();
    }
    requestAnimationFrame(() => {
      didDragRef.current = false;
    });
  };

  const handleReserveCtaClick = () => {
    setSelectedExp(null);
    const registerEl = document.getElementById('register');
    if (registerEl) {
      registerEl.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  const renderExperienceCard = (exp: ChristmasExperience) => (
    <div
      role="button"
      tabIndex={0}
      aria-label={`View details for ${exp.title} (${exp.dateLabel}, ${exp.timingLabel})`}
      onClick={(e) => {
        if (didDragRef.current) return;
        openExperienceModal(exp, e.currentTarget);
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          e.stopPropagation();
          openExperienceModal(exp, e.currentTarget);
        }
      }}
      className="group block w-full cursor-pointer text-left select-none focus-visible:outline-none"
    >
      <div className="transition-transform duration-300 ease-out group-hover:-translate-y-1">
        {/* Scalloped Cream Card Border PNG framing the Experience Photograph */}
        <div className="relative aspect-[3/2] w-full rounded-[7px] group-focus-visible:ring-2 group-focus-visible:ring-[#D9B46C]">
          {/* Layer 1: Experience Photograph aligned inside transparent cutout */}
          <div className="absolute inset-x-[5.4%] inset-y-[7.6%] z-0 overflow-hidden rounded-[7px] bg-[#3B0709]">
            <Image
              src={exp.image}
              alt={exp.alt}
              fill
              loading="lazy"
              draggable={false}
              sizes="(max-width: 640px) 94vw, (max-width: 1024px) 46vw, 560px"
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
            draggable={false}
            aria-hidden="true"
            sizes="(max-width: 640px) 96vw, (max-width: 1024px) 48vw, 580px"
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
            draggable={false}
            aria-hidden="true"
            sizes="(max-width: 640px) 88vw, (max-width: 1024px) 44vw, 500px"
            referrerPolicy="no-referrer"
            className="pointer-events-none object-contain select-none"
          />
          <div className="absolute inset-x-[6%] top-[38%] bottom-[8%] flex items-center justify-center text-center">
            <h3 className="font-gift text-[22px] leading-[1.08] tracking-[0.015em] text-[#FFF4DF] sm:text-[23px] lg:text-[27px] xl:text-[30px]">
              <span className="block font-semibold">{exp.shortLines[0]}</span>
              <span className="block font-light tracking-[0.02em]">
                {exp.shortLines[1]}
              </span>
            </h3>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <section
      id="experiences"
      aria-label="Christmas Experiences Gallery"
      className="relative mx-auto w-full max-w-[1280px] px-2 pt-6 pb-1 sm:px-6 sm:pt-8 sm:pb-2 lg:px-8 lg:pt-10"
    >
      {/* Christmas Calendar Navigation Tabs */}
      <div className="mb-6 w-full sm:mb-8">
        <div
          role="tablist"
          aria-label="Filter Christmas events by date"
          className="mx-auto w-full max-w-[540px] px-1 sm:max-w-none sm:px-4"
        >
          <div className="grid w-full grid-cols-6 gap-1 sm:mx-auto sm:flex sm:w-fit sm:flex-nowrap sm:items-center sm:justify-center sm:gap-3.5">
            {EVENT_DATE_FILTERS.map((filter) => {
              const isActive = selectedDate === filter.id;
              const isAll = filter.id === 'all';

              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleFilterChange(filter.id)}
                  className={`relative cursor-pointer rounded-[7px] border transition-all duration-200 focus-visible:ring-2 focus-visible:ring-[#DDB46B] focus-visible:outline-none sm:rounded-[11px] sm:shrink-0 ${
                    isActive
                      ? 'border-[#DDB46B] bg-[#07513A] scale-[1.02]'
                      : 'border-[#DDB46B]/60 bg-[#790D09] hover:border-[#DDB46B] hover:bg-[#8D130E]'
                  } ${
                    isAll
                      ? 'h-[52px] w-full px-0.5 py-1 xs:h-[56px] sm:h-[64px] sm:w-auto sm:px-7 sm:py-3'
                      : 'h-[52px] w-full py-1 xs:h-[56px] sm:h-[64px] sm:w-[84px] sm:py-2'
                  }`}
                >
                  {isAll ? (
                    <>
                      {/* Mobile 3-tier lockup matching date tabs */}
                      <div className="flex h-full flex-col items-center justify-center text-center text-[#FFF2D5] sm:hidden">
                        <Calendar
                          className="h-3 w-3 shrink-0 text-[#DDB46B]"
                          aria-hidden="true"
                        />
                        <span className="font-serif text-[15px] leading-tight font-bold tracking-[0.02em]">
                          ALL
                        </span>
                        <span className="text-[7.5px] leading-tight font-bold tracking-[0.08em] uppercase text-[#DDB46B]">
                          EVENTS
                        </span>
                      </div>

                      {/* Desktop Horizontal lockup */}
                      <div className="hidden sm:flex sm:h-full sm:items-center sm:gap-2.5 sm:text-[#FFF2D5]">
                        <Calendar
                          className="h-4 w-4 shrink-0 text-[#DDB46B]"
                          aria-hidden="true"
                        />
                        <span className="text-[13px] font-bold tracking-[0.14em] uppercase sm:text-[14px]">
                          {filter.label}
                        </span>
                      </div>
                    </>
                  ) : (
                    <div className="flex h-full flex-col items-center justify-center text-center text-[#FFF2D5]">
                      <span className="text-[8.5px] leading-none font-bold tracking-[0.14em] uppercase text-[#DDB46B] sm:text-[10px]">
                        {filter.subMonth || 'DEC'}
                      </span>
                      <span className="font-serif text-[17px] leading-[1.1] font-bold tracking-[0.02em] xs:text-[19px] sm:text-[23px]">
                        {filter.subDate || filter.label.split(' ')[0]}
                      </span>
                      <span className="text-[8px] leading-none font-bold tracking-[0.12em] uppercase text-[#FFF2D5]/90 sm:text-[9.5px]">
                        {filter.subWeekday || filter.label.split(' ')[1] || ''}
                      </span>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Two-Card Sliding Grouped Carousel */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Christmas Experiences Gallery"
        tabIndex={0}
        onKeyDown={handleCarouselKeyDown}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={() => setIsPaused(false)}
        className="relative mx-auto w-full max-w-[1220px] focus-visible:outline-none"
      >
        <div className="relative flex items-center">
          {/* Previous Arrow Button */}
          {canSlide && (
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous Christmas experiences"
              className="absolute top-[37%] left-1 z-30 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#FFF4DF]/50 bg-[#3B0709]/45 text-[#FFF4DF] shadow-[inset_0_1px_0_rgba(255,244,223,0.4)] backdrop-blur-[5px] transition-all duration-200 hover:scale-105 hover:border-[#F2D59B]/90 hover:bg-[#3B0709]/65 active:scale-95 focus-visible:ring-2 focus-visible:ring-[#D9B46C] focus-visible:outline-none sm:left-0 sm:h-13 sm:w-13 lg:-left-3 lg:h-14 lg:w-14"
            >
              <ChevronLeft className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={1.5} />
            </button>
          )}

          {/* Carousel Track Viewport */}
          <div
            className="w-full overflow-hidden pt-2 pb-2"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={() => {
              pointerStartX.current = null;
            }}
          >
            <div
              className={`flex ${
                prefersReducedMotion
                  ? ''
                  : 'transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]'
              }`}
              style={{
                transform:
                  safePage === 0
                    ? 'translate3d(0, 0, 0)'
                    : `translate3d(-${safePage * 100}%, 0, 0)`,
              }}
            >
              {pages.map((pageEvents, pageIndex) => (
                <div
                  key={`page-${selectedDate}-${pageIndex}`}
                  className="w-full shrink-0 px-1 pb-2 sm:px-3 sm:pb-4"
                >
                  {visibleCount === 1 ? (
                    <div className="mx-auto w-full max-w-[440px]">
                      {renderExperienceCard(pageEvents[0])}
                    </div>
                  ) : pageEvents.length === 1 ? (
                    <div className="flex justify-center">
                      <div className="w-full sm:w-[calc(50%-1rem)] xl:w-[calc(50%-1.25rem)]">
                        {renderExperienceCard(pageEvents[0])}
                      </div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-8 xl:gap-10">
                      {pageEvents.map((exp) => (
                        <div key={exp.id} className="w-full">
                          {renderExperienceCard(exp)}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Next Arrow Button */}
          {canSlide && (
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next Christmas experiences"
              className="absolute top-[37%] right-1 z-30 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#FFF4DF]/50 bg-[#3B0709]/45 text-[#FFF4DF] shadow-[inset_0_1px_0_rgba(255,244,223,0.4)] backdrop-blur-[5px] transition-all duration-200 hover:scale-105 hover:border-[#F2D59B]/90 hover:bg-[#3B0709]/65 active:scale-95 focus-visible:ring-2 focus-visible:ring-[#D9B46C] focus-visible:outline-none sm:right-0 sm:h-13 sm:w-13 lg:-right-3 lg:h-14 lg:w-14"
            >
              <ChevronRight className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={1.5} />
            </button>
          )}
        </div>
      </div>

      {/* Experience Quick-View Modal */}
      <AnimatePresence>
        {selectedExp && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeExperienceModal}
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
                ref={closeButtonRef}
                type="button"
                onClick={closeExperienceModal}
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
                      <p className="flex items-center gap-2">
                        <Calendar
                          className="h-4 w-4 shrink-0 text-[#8B1114]"
                          aria-hidden="true"
                        />
                        <span>{selectedExp.dateLabel}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <Clock
                          className="h-4 w-4 shrink-0 text-[#8B1114]"
                          aria-hidden="true"
                        />
                        <span>{selectedExp.timingLabel}</span>
                      </p>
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
                  <button
                    type="button"
                    onClick={handleReserveCtaClick}
                    className="flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-[7px] bg-[#7D0E12] px-4 py-2.5 text-xs font-bold tracking-[0.1em] text-[#FFF4DF] uppercase transition-colors hover:bg-[#66090C] focus-visible:ring-2 focus-visible:ring-[#D9B46C] focus-visible:outline-none"
                  >
                    <span>Reserve Free Entry Pass</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
