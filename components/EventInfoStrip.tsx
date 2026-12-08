'use client';

import { Calendar, MapPin, Music } from 'lucide-react';
import { motion } from 'motion/react';

export default function EventInfoStrip() {
  return (
    <motion.section
      aria-label="Event details"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-30 mx-auto -mt-7 w-full max-w-[1280px] px-4 sm:-mt-8 sm:px-6 lg:px-8"
    >
      <div className="mx-auto flex w-full max-w-[780px] flex-col items-center justify-center gap-2.5 rounded-2xl border border-[#D9B46C]/80 bg-[#7A0E12] px-5 py-3 text-[#FFF4DF] shadow-[0_10px_24px_rgba(42,3,5,0.45),inset_0_1px_0_rgba(255,244,223,0.16)] sm:flex-row sm:flex-wrap sm:gap-x-8 sm:gap-y-2 sm:rounded-full sm:px-8 sm:py-2.5">
        {/* Dates */}
        <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.06em] whitespace-nowrap sm:text-[13px]">
          <Calendar
            className="h-4 w-4 shrink-0 text-[#D9B46C]"
            strokeWidth={1.9}
            aria-hidden="true"
          />
          <span className="tabular-nums">
            12<sup className="text-[0.65em] font-semibold">TH</sup> – 31
            <sup className="text-[0.65em] font-semibold">ST</sup> DEC 2026
          </span>
        </div>

        {/* Location */}
        <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.06em] whitespace-nowrap sm:text-[13px]">
          <MapPin
            className="h-4 w-4 shrink-0 text-[#D9B46C]"
            strokeWidth={1.9}
            aria-hidden="true"
          />
          <span>SECTOR 82A, GURUGRAM</span>
        </div>

        {/* Activities */}
        <div className="flex items-center gap-2 text-xs tracking-[0.05em] whitespace-nowrap sm:text-[13px]">
          <Music
            className="h-4 w-4 shrink-0 text-[#D9B46C]"
            strokeWidth={1.9}
            aria-hidden="true"
          />
          <span>
            <strong className="font-semibold">FEATURING</strong>{' '}
            <span className="font-serif text-[15px] font-medium tracking-normal text-[#FFF4DF] sm:text-[16px]">
              Festive Activities
            </span>
          </span>
        </div>
      </div>
    </motion.section>
  );
}
