'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'motion/react';
import { Music, Snowflake } from 'lucide-react';
import featuredSantaFamilyImg from '@/src/assets/images/Festive Mall Santa Family Portrait.png';

export default function FeaturedExperienceCard() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.article
      aria-label="Featured Experience: Santa & Santarina Meet & Greet"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.55,
        delay: prefersReducedMotion ? 0 : 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group relative aspect-[3/2] w-full select-none"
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
      <div className="absolute top-[78.2%] right-[15.5%] bottom-[6.8%] left-[15.5%] z-20 flex items-center justify-between gap-2 px-1 sm:px-3">
        <Music
          className="h-4 w-4 shrink-0 text-[#E5C17B] sm:h-5 sm:w-5"
          strokeWidth={1.75}
          aria-hidden="true"
        />

        <div className="min-w-0 text-center">
          <p className="font-sans text-[8.5px] leading-none font-semibold tracking-[0.18em] text-[#E6C37E] uppercase sm:text-[10px]">
            FEATURED EXPERIENCE
          </p>
          <h2 className="font-display mt-0.5 truncate text-[13px] leading-tight font-bold tracking-[0.03em] text-[#FFF4DF] sm:text-[16.5px] xl:text-[18px]">
            Santa &amp; Santarina Meet &amp; Greet
          </h2>
        </div>

        <Snowflake
          className="h-4 w-4 shrink-0 text-[#E5C17B] sm:h-5 sm:w-5"
          strokeWidth={1.65}
          aria-hidden="true"
        />
      </div>
    </motion.article>
  );
}
