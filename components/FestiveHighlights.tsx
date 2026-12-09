'use client';

import { motion } from 'motion/react';
import {
  Gift,
  Drum,
  Dog,
  MicVocal,
  WandSparkles,
  TreePine,
} from 'lucide-react';
import {
  FESTIVE_HIGHLIGHTS,
  type FestiveHighlight,
} from '@/lib/campaign-data';
import { usePrefersReducedMotion } from '@/lib/use-reduced-motion';

function HighlightIcon({ type }: { type: FestiveHighlight['icon'] }) {
  const iconClass = 'h-4 w-4 text-[#8B1114] sm:h-5 sm:w-5';
  switch (type) {
    case 'santa-hat':
      return <Drum className={iconClass} strokeWidth={1.9} aria-hidden="true" />;
    case 'paw':
      return <Dog className={iconClass} strokeWidth={1.9} aria-hidden="true" />;
    case 'music':
      return (
        <MicVocal className={iconClass} strokeWidth={1.9} aria-hidden="true" />
      );
    case 'magic-star':
      return (
        <WandSparkles
          className={iconClass}
          strokeWidth={1.9}
          aria-hidden="true"
        />
      );
  }
}

export default function FestiveHighlights() {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <motion.section
      aria-labelledby="festive-highlights-heading"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
      animate={prefersReducedMotion ? { opacity: 1, y: 0 } : undefined}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.55,
        delay: prefersReducedMotion ? 0 : 0.14,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="bg-ivory-paper flex flex-1 flex-col rounded-[7px] border border-[#D9B46C]/75 px-4 py-5 sm:px-7 sm:py-7"
    >
      {/* Header: left-aligned on mobile, centered on tablet/desktop */}
      <div className="text-left sm:text-center">
        <p className="inline-flex items-center justify-start gap-1.5 font-sans text-[10.5px] font-bold tracking-[0.18em] text-[#8B1114] uppercase sm:justify-center">
          <TreePine
            className="h-3.5 w-3.5 text-[#C79B4B]"
            strokeWidth={2}
            aria-hidden="true"
          />
          <span>CURATED EXPERIENCES</span>
        </p>

        <h2
          id="festive-highlights-heading"
          className="font-display mt-1.5 flex items-center justify-start gap-2 text-[20px] leading-tight font-bold tracking-[0.04em] text-[#780B0D] uppercase sm:justify-center sm:text-[27px]"
        >
          <Gift
            className="h-5 w-5 shrink-0 text-[#8B1114] sm:h-6 sm:w-6"
            strokeWidth={1.9}
            aria-hidden="true"
          />
          <span>FESTIVE HIGHLIGHTS</span>
        </h2>
      </div>

      {/* 2x2 Equal-Height Highlights Grid (2 cards per row on mobile & desktop) */}
      <div className="mt-4 grid flex-1 grid-cols-2 gap-2.5 sm:mt-5 sm:gap-4">
        {FESTIVE_HIGHLIGHTS.map((item) => (
          <article
            key={item.id}
            className="flex h-full flex-col rounded-[7px] border border-[#DFC69C] bg-[#FDF5E4]/95 p-3 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#CFA862] sm:p-5"
          >
            <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-start sm:gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[7px] border border-[#E5C993] bg-[#F4E2BC] sm:h-11 sm:w-11">
                <HighlightIcon type={item.icon} />
              </div>
              <h3 className="font-display text-[12.5px] leading-[1.28] font-bold tracking-[0.02em] text-[#780B0D] sm:text-[15.5px]">
                {item.title}
              </h3>
            </div>

            <p className="mt-2 text-[11.5px] leading-[1.45] text-[#46332A] sm:mt-3 sm:text-[13.5px] sm:leading-relaxed">
              {item.description}
            </p>
          </article>
        ))}
      </div>
    </motion.section>
  );
}
