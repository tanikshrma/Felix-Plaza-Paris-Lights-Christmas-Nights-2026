'use client';

import { useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { TreePine, Store, Gift, Snowflake } from 'lucide-react';
import {
  FLEA_MARKET_CONFIG,
  FLEA_MARKET_WEEKENDS,
  type FleaMarketWeekend,
} from '@/lib/campaign-data';
import { usePrefersReducedMotion } from '@/lib/use-reduced-motion';

type WeekendStatus = 'upcoming' | 'live' | 'completed';

const STATUS_LABELS: Record<WeekendStatus, string> = {
  upcoming: 'Upcoming',
  live: 'Happening Now',
  completed: 'Completed',
};

function getKolkataIsoDate(): string {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date());

  const year = parts.find((p) => p.type === 'year')?.value ?? '2026';
  const month = parts.find((p) => p.type === 'month')?.value ?? '12';
  const day = parts.find((p) => p.type === 'day')?.value ?? '01';

  return `${year}-${month}-${day}`;
}

function subscribeKolkataDate(callback: () => void) {
  const intervalId = window.setInterval(callback, 60_000);
  const handleVisibility = () => {
    if (document.visibilityState === 'visible') {
      callback();
    }
  };
  document.addEventListener('visibilitychange', handleVisibility);
  return () => {
    window.clearInterval(intervalId);
    document.removeEventListener('visibilitychange', handleVisibility);
  };
}

function getWeekendStatus(
  weekend: FleaMarketWeekend,
  todayIsoIst: string
): WeekendStatus {
  if (todayIsoIst < weekend.startDate) return 'upcoming';
  if (todayIsoIst > weekend.endDate) return 'completed';
  return 'live';
}

export default function FleaMarketSection() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [imageError, setImageError] = useState(false);

  // Compute current Asia/Kolkata date strictly on the client to guarantee
  // zero hydration mismatches across server/client timezones and midnight rollovers.
  const todayIsoIst = useSyncExternalStore(
    subscribeKolkataDate,
    getKolkataIsoDate,
    () => null
  );

  const scheduleWithStatus = FLEA_MARKET_WEEKENDS.map((weekend) => ({
    weekend,
    status: todayIsoIst ? getWeekendStatus(weekend, todayIsoIst) : null,
  }));

  const highlightedId =
    scheduleWithStatus.find((item) => item.status === 'live')?.weekend.id ??
    scheduleWithStatus.find((item) => item.status === 'upcoming')?.weekend.id ??
    null;

  const revealInitial = prefersReducedMotion ? false : { opacity: 0, y: 18 };
  const revealAnimate = { opacity: 1, y: 0 };

  return (
    <section
      id="christmas-flea-market"
      aria-labelledby="flea-market-heading"
      className="relative z-20 overflow-x-clip pt-6 pb-2 sm:pt-8 sm:pb-3 lg:pt-10 lg:pb-4"
    >
      {/* Main Centered Container matching page rhythm */}
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Two-Column Desktop Split: Sticky Left Photograph + Scrollable Right Content */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-10 xl:gap-12">
          {/* Left Column: Pinned (Sticky) Christmas Flea Market Photograph on Desktop */}
          <div className="lg:col-span-6">
            <div className="lg:sticky lg:top-24">
              <motion.div
                initial={revealInitial}
                animate={prefersReducedMotion ? revealAnimate : undefined}
                whileInView={revealAnimate}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.6,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <div className="@container group relative mx-auto aspect-[3/2] w-full max-w-[640px] select-none lg:max-w-none">
                  {/* Layer 1: Realistic Christmas Flea Market Photograph inside Featured Experience frame cutout */}
                  <div className="absolute top-[7%] right-[5%] bottom-[21%] left-[5%] z-0 overflow-hidden rounded-[7px] bg-[#4E0A0C]">
                    {imageError ? (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#4A080A] px-6 text-center text-[#FFF4DF]">
                        <Store
                          className="h-9 w-9 text-[#E6C782]"
                          strokeWidth={1.6}
                          aria-hidden="true"
                        />
                        <p className="font-display text-lg font-bold tracking-[0.04em] text-[#E6C782]">
                          {FLEA_MARKET_CONFIG.heading}
                        </p>
                      </div>
                    ) : (
                      <Image
                        src={FLEA_MARKET_CONFIG.image}
                        alt={FLEA_MARKET_CONFIG.imageAlt}
                        fill
                        loading="lazy"
                        sizes="(max-width: 1024px) 94vw, 600px"
                        referrerPolicy="no-referrer"
                        onError={() => setImageError(true)}
                        className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                      />
                    )}
                  </div>

                  {/* Layer 2: Featured Experience Scalloped Holiday Frame with Candy Canes PNG Overlay */}
                  <Image
                    src="/assets/campaign/Scalloped Holiday Frame with Candy Canes.png"
                    alt=""
                    fill
                    loading="lazy"
                    aria-hidden="true"
                    sizes="(max-width: 1024px) 98vw, 640px"
                    referrerPolicy="no-referrer"
                    className="pointer-events-none z-10 object-fill"
                  />

                  {/* Layer 3: Caption centered inside the frame's dark red ribbon bar */}
                  <div className="absolute top-[78%] right-[14%] bottom-[6.8%] left-[14%] z-20 flex items-center justify-between gap-[1.8cqw] px-[1.5cqw]">
                    <Gift
                      className="h-[3.6cqw] w-[3.6cqw] max-h-5 max-w-5 shrink-0 text-[#E5C17B]"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />

                    <div className="min-w-0 flex-1 text-center">
                      <p className="font-sans text-[2cqw] leading-none font-semibold tracking-[0.16em] text-[#E6C37E] uppercase @md:text-[1.65cqw] @md:tracking-[0.18em]">
                        {FLEA_MARKET_CONFIG.secondaryHeading}
                      </p>
                      <p className="font-display mt-[0.4cqw] text-[3.1cqw] leading-[1.12] font-bold tracking-[0.02em] text-[#FFF4DF] @md:text-[2.65cqw] @md:leading-tight @md:whitespace-nowrap">
                        <span className="inline-block">The Christmas</span>{' '}
                        <span className="inline-block">Flea Market</span>
                      </p>
                    </div>

                    <Snowflake
                      className="h-[3.6cqw] w-[3.6cqw] max-h-5 max-w-5 shrink-0 text-[#E5C17B]"
                      strokeWidth={1.65}
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right Column: Scrolls smoothly alongside the pinned left photograph */}
          <div className="flex flex-col lg:col-span-6 lg:py-2">
            {/* Editorial Header Block */}
            <motion.div
              initial={revealInitial}
              animate={prefersReducedMotion ? revealAnimate : undefined}
              whileInView={revealAnimate}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.6,
                delay: prefersReducedMotion ? 0 : 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {/* Eyebrow */}
              <p className="text-center font-sans text-[11px] font-bold tracking-[0.24em] text-[#E6C782] uppercase sm:text-[12px] lg:text-left">
                {FLEA_MARKET_CONFIG.eyebrow}
              </p>

              {/* Main Decorative Serif Heading */}
              <h2
                id="flea-market-heading"
                className="font-display mt-2.5 text-center text-[24px] leading-[1.18] font-bold tracking-[0.04em] text-balance text-[#FFF4DF] uppercase sm:text-[32px] lg:text-left xl:text-[36px]"
              >
                {FLEA_MARKET_CONFIG.heading}
              </h2>

              {/* Subtitle */}
              <p className="mx-auto mt-3 max-w-[540px] text-center font-sans text-[14.5px] leading-relaxed text-[#FFF4DF]/90 sm:text-[16px] lg:mx-0 lg:text-left">
                {FLEA_MARKET_CONFIG.subtitle}
              </p>
            </motion.div>

            {/* Four Festive Weekends Schedule Block */}
            <motion.div
              initial={revealInitial}
              animate={prefersReducedMotion ? revealAnimate : undefined}
              whileInView={revealAnimate}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.6,
                delay: prefersReducedMotion ? 0 : 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-5 sm:mt-6"
            >
              {/* Secondary Heading */}
              <div className="mb-4 flex items-center justify-center gap-2 lg:justify-start">
                <TreePine
                  className="h-4 w-4 shrink-0 text-[#E6C782]"
                  strokeWidth={1.9}
                  aria-hidden="true"
                />
                <h3 className="font-display text-[15px] font-bold tracking-[0.08em] text-[#E6C782] uppercase sm:text-[17.5px]">
                  {FLEA_MARKET_CONFIG.secondaryHeading}
                </h3>
              </div>

              {/* 3-Card Official Flea Market Schedule Grid */}
              <div
                role="list"
                aria-label="Christmas Flea Market weekend schedules"
                className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-3.5 lg:gap-4"
              >
                {scheduleWithStatus.map(({ weekend, status }) => {
                  const isCompleted = status === 'completed';
                  const isLive = status === 'live';
                  const isHighlighted = weekend.id === highlightedId;

                  return (
                    <article
                      key={weekend.id}
                      role="listitem"
                      aria-label={`${weekend.weekendNumber}, ${weekend.dateRangeLabel} ${weekend.monthYear}, ${weekend.days}${status ? `, ${STATUS_LABELS[status]}` : ''}`}
                      className={`bg-ivory-paper relative flex flex-col justify-between rounded-[7px] border p-4 transition-colors duration-200 sm:p-4 xl:p-4.5 ${
                        isCompleted
                          ? 'border-[#D9B46C]/45 opacity-70'
                          : isLive
                            ? 'border-[#8B1114] ring-1 ring-[#E6C782]'
                            : isHighlighted
                              ? 'border-[#E6C782] ring-1 ring-[#E6C782]/70'
                              : 'border-[#D9B46C]/80'
                      }`}
                    >
                      {/* Subtle top accent hairline on the live or next upcoming weekend */}
                      {(isLive || isHighlighted) && (
                        <span
                          aria-hidden="true"
                          className={`pointer-events-none absolute inset-x-4 top-0 h-[2.5px] rounded-b ${
                            isLive ? 'bg-[#8B1114]' : 'bg-[#8B1114]/70'
                          }`}
                        />
                      )}

                      {/* Top Row: Weekend Number (Dark Green) & Dynamic IST Status */}
                      <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                        <span className="font-sans text-[10.5px] font-bold tracking-[0.11em] text-[#234D39] uppercase">
                          {weekend.weekendNumber}
                        </span>

                        <span
                          className={`min-h-[15px] font-sans text-[10px] tracking-[0.03em] sm:text-[10.5px] ${
                            status === null
                              ? 'opacity-0'
                              : isLive
                                ? 'font-bold text-[#8B1114]'
                                : isCompleted
                                  ? 'font-semibold text-[#7A6658]'
                                  : isHighlighted
                                    ? 'font-semibold text-[#780B0D]'
                                    : 'font-semibold text-[#234D39]'
                          }`}
                        >
                          {status ? STATUS_LABELS[status] : '\u00A0'}
                        </span>
                      </div>

                      {/* Large Date Range in Burgundy */}
                      <p
                        className={`font-display mt-3 text-[18px] leading-tight font-bold tracking-[0.01em] whitespace-nowrap tabular-nums sm:text-[16.5px] md:text-[18px] lg:text-[16.5px] xl:text-[19px] ${
                          isCompleted ? 'text-[#780B0D]/75' : 'text-[#780B0D]'
                        }`}
                      >
                        <span>{weekend.startDay}</span>
                        <sup className="relative -top-[0.38em] ml-0.5 text-[10.5px] font-bold sm:text-[10.5px]">
                          {weekend.startOrdinal}
                        </sup>
                        <span className="mx-1">–</span>
                        <span>{weekend.endDay}</span>
                        <sup className="relative -top-[0.38em] ml-0.5 text-[10.5px] font-bold sm:text-[10.5px]">
                          {weekend.endOrdinal}
                        </sup>
                      </p>

                      {/* Month / Year & Day Range */}
                      <div className="mt-2.5 border-t border-[#E4CCA3]/80 pt-2 sm:mt-3 sm:pt-2.5">
                        <p className="font-sans text-[12.5px] font-semibold text-[#33251F] sm:text-[12.5px] xl:text-[13px]">
                          {weekend.monthYear}
                        </p>
                        <p className="mt-0.5 font-sans text-[11px] font-medium text-[#234D39] sm:text-[11px] xl:text-[11.5px]">
                          {weekend.days}
                        </p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
