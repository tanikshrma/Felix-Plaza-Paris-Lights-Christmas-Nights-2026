'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { Music, Snowflake } from 'lucide-react';
import { usePrefersReducedMotion } from '@/lib/use-reduced-motion';
import featuredSantaFamilyImg from '@/src/assets/images/Festive Mall Santa Family Portrait.png';

export default function FeaturedExperienceCard() {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <motion.article
      aria-label="Featured Experience: Santa & Santarina Meet & Greet"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
      animate={prefersReducedMotion ? { opacity: 1, y: 0 } : undefined}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.55,
        delay: prefersReducedMotion ? 0 : 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="@container group relative aspect-[3/2] w-full select-none"
    >
      {/* Layer 1: Original untouched Santa & Santarina Meet & Greet photograph framed behind the transparent cutout */}
      <div className="absolute top-[7%] right-[5%] bottom-[21%] left-[5%] z-0 overflow-hidden rounded-[7px] bg-[#4E0A0C]">
        <Image
          src={featuredSantaFamilyImg}
          alt="Festive Santa Claus greeting a joyful family for a Christmas portrait in front of the holiday tree at Felix Plaza"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 600px"
          referrerPolicy="no-referrer"
          className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.025]"
        />
      </div>

      {/* Layer 2: Scalloped Holiday Frame with Candy Canes PNG overlay */}
      <Image
        src="/assets/campaign/Scalloped Holiday Frame with Candy Canes.png"
        alt=""
        fill
        priority
        aria-hidden="true"
        sizes="(max-width: 1024px) 100vw, 620px"
        referrerPolicy="no-referrer"
        className="pointer-events-none z-10 object-fill"
      />

      {/* Layer 3: Real HTML caption text centered inside the frame's dark red ribbon bar */}
      <div className="absolute top-[78%] right-[14%] bottom-[6.8%] left-[14%] z-20 flex items-center justify-between gap-[1.8cqw] px-[1.5cqw]">
        <Music
          className="h-[3.6cqw] w-[3.6cqw] max-h-5 max-w-5 shrink-0 text-[#E5C17B]"
          strokeWidth={1.75}
          aria-hidden="true"
        />

        <div className="min-w-0 flex-1 text-center">
          <p className="font-sans text-[2cqw] leading-none font-semibold tracking-[0.16em] text-[#E6C37E] uppercase @md:text-[1.65cqw] @md:tracking-[0.18em]">
            FEATURED EXPERIENCE
          </p>
          <h2 className="font-display mt-[0.4cqw] text-[3.1cqw] leading-[1.12] font-bold tracking-[0.02em] text-[#FFF4DF] @md:text-[2.45cqw] @md:leading-tight @md:whitespace-nowrap">
            <span className="inline-block">Santa &amp; Santarina</span>{' '}
            <span className="inline-block">Meet &amp; Greet</span>
          </h2>
        </div>

        <Snowflake
          className="h-[3.6cqw] w-[3.6cqw] max-h-5 max-w-5 shrink-0 text-[#E5C17B]"
          strokeWidth={1.65}
          aria-hidden="true"
        />
      </div>
    </motion.article>
  );
}
