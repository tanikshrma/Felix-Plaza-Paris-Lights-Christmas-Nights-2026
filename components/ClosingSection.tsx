'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { usePrefersReducedMotion } from '@/lib/use-reduced-motion';
import snowyMarketPanorama from '@/src/assets/images/Snowy Christmas Market Panorama.png';

export default function ClosingSection() {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <section
      aria-label="Snowy Christmas Market Panorama"
      className="pointer-events-none relative z-10 -mt-4 w-full overflow-hidden sm:-mt-8 lg:-mt-16 xl:-mt-22"
    >
      {/* Snowy Christmas Market Panorama merged smoothly into the burgundy footer */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
        animate={prefersReducedMotion ? { opacity: 1, y: 0 } : undefined}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{
          duration: prefersReducedMotion ? 0 : 0.65,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="relative z-10 w-full overflow-hidden"
      >
        <Image
          src={snowyMarketPanorama}
          alt="Snowy Christmas market panorama featuring a grand decorated Christmas tree, glowing string lights, wooden holiday stalls, a vintage streetlamp, a red gift truck, and snowy pine trees"
          loading="lazy"
          sizes="100vw"
          referrerPolicy="no-referrer"
          className="mask-hero-snow-merge block h-auto min-h-[190px] w-full object-cover object-bottom select-none sm:min-h-[260px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#63080B] via-[#63080B]/70 to-transparent sm:h-14"
        />
      </motion.div>
    </section>
  );
}
