'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { Snowflake } from 'lucide-react';
import { usePrefersReducedMotion } from '@/lib/use-reduced-motion';
import felixPlazaLogo from '@/src/assets/images/felix-plaza-logo.png';

const SNOWFLAKES = [
  { left: '7%', size: 4, delay: '0s', duration: '9.5s', opacity: 0.55 },
  { left: '15%', size: 3, delay: '2.2s', duration: '11.5s', opacity: 0.4 },
  { left: '23%', size: 5, delay: '4.1s', duration: '10.2s', opacity: 0.45 },
  { left: '34%', size: 3, delay: '1.1s', duration: '12s', opacity: 0.35 },
  { left: '46%', size: 4, delay: '5.5s', duration: '10.8s', opacity: 0.4 },
  { left: '57%', size: 3, delay: '0.8s', duration: '11.2s', opacity: 0.45 },
  { left: '68%', size: 5, delay: '3.4s', duration: '9.8s', opacity: 0.42 },
  { left: '77%', size: 3, delay: '6.1s', duration: '12.4s', opacity: 0.35 },
  { left: '86%', size: 4, delay: '1.9s', duration: '10.4s', opacity: 0.5 },
  { left: '93%', size: 3, delay: '4.6s', duration: '11s', opacity: 0.42 },
];

const FAIRY_LIGHTS = [
  { left: '19%', top: '8%', delay: '0.2s' },
  { left: '25%', top: '3%', delay: '1.1s' },
  { left: '75%', top: '3%', delay: '0.6s' },
  { left: '81%', top: '8%', delay: '1.7s' },
];

export default function ChristmasHero() {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <header className="relative flex w-full flex-col justify-center overflow-hidden pt-7 pb-16 sm:pt-9 sm:pb-24 lg:pt-10 lg:pb-28">
      {/* Subtle low-opacity snowflake tapestry, fairy glints, and gentle falling snow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] overflow-hidden"
      >
        <Snowflake
          className="absolute top-12 left-[24%] h-9 w-9 text-[#FFF4DF]/12"
          strokeWidth={1.25}
        />
        <Snowflake
          className="absolute top-28 left-[11%] h-11 w-11 text-[#FFF4DF]/12"
          strokeWidth={1.15}
        />
        <Snowflake
          className="absolute top-14 right-[30%] h-7 w-7 text-[#FFF4DF]/12"
          strokeWidth={1.25}
        />
        <Snowflake
          className="absolute top-24 right-[18%] h-10 w-10 text-[#FFF4DF]/12"
          strokeWidth={1.15}
        />

        {FAIRY_LIGHTS.map((light, idx) => (
          <span
            key={idx}
            className="animate-fairy-twinkle absolute h-2 w-2 rounded-full bg-[#FFE6A3] shadow-[0_0_12px_4px_rgba(255,222,140,0.75)]"
            style={{
              left: light.left,
              top: light.top,
              animationDelay: light.delay,
            }}
          />
        ))}

        {SNOWFLAKES.map((flake, idx) => (
          <span
            key={idx}
            className="animate-snowfall absolute -top-3 rounded-full bg-[#FFFDF8]"
            style={{
              left: flake.left,
              width: `${flake.size}px`,
              height: `${flake.size}px`,
              opacity: flake.opacity,
              animationDelay: flake.delay,
              animationDuration: flake.duration,
            }}
          />
        ))}
      </div>

      {/* Top-Left Golden Baubles and Festive Lights */}
      <div
        aria-hidden="true"
        className="animate-ornament-sway pointer-events-none absolute top-0 left-0 z-10 w-[145px] sm:w-[235px] lg:w-[335px] xl:w-[375px]"
      >
        <Image
          src="/assets/campaign/Golden Baubles and Festive Lights.png"
          alt=""
          width={1755}
          height={896}
          priority
          sizes="(max-width: 640px) 145px, (max-width: 1024px) 235px, 375px"
          referrerPolicy="no-referrer"
          className="h-auto w-full select-none drop-shadow-[0_8px_16px_rgba(38,4,6,0.45)]"
        />
      </div>

      {/* Top-Right Mirrored Golden Baubles and Festive Lights */}
      <div
        aria-hidden="true"
        className="animate-ornament-sway pointer-events-none absolute top-0 right-0 z-10 w-[145px] sm:w-[235px] lg:w-[335px] xl:w-[375px]"
        style={{ animationDelay: '-3.2s' }}
      >
        <Image
          src="/assets/campaign/Golden Baubles and Festive Lights.png"
          alt=""
          width={1755}
          height={896}
          priority
          sizes="(max-width: 640px) 145px, (max-width: 1024px) 235px, 375px"
          referrerPolicy="no-referrer"
          className="h-auto w-full -scale-x-100 select-none drop-shadow-[0_8px_16px_rgba(38,4,6,0.45)]"
        />
      </div>

      {/* Centrally aligned campaign lockup (horizontal & vertical) */}
      <div className="relative z-20 mx-auto my-auto flex w-full max-w-[820px] flex-col items-center justify-center px-5 text-center">
        {/* Original Felix Plaza white logo */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.55,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="mb-1.5"
        >
          <Image
            src={felixPlazaLogo}
            alt="Felix Plaza"
            priority
            sizes="(max-width: 640px) 68px, 90px"
            referrerPolicy="no-referrer"
            className="h-12 w-auto sm:h-[60px] lg:h-[66px]"
          />
        </motion.div>

        {/* PRESENTS */}
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.5,
            delay: prefersReducedMotion ? 0 : 0.1,
          }}
          className="font-sans text-[10px] font-medium tracking-[0.42em] text-[#F2D59B] uppercase sm:text-[11px]"
        >
          PRESENTS
        </motion.p>

        {/* Official Paris Lights & Christmas Nights Logo Artwork */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.65,
            delay: prefersReducedMotion ? 0 : 0.15,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="relative mt-3 w-full max-w-[330px] sm:mt-4 sm:max-w-[540px] lg:max-w-[660px]"
        >
          <h1 className="sr-only">
            Paris Lights &amp; Christmas Nights 2026 at Felix Plaza Gurugram
          </h1>
          <Image
            src="/assets/campaign/Paris Lights & Christmas Nights LOGO.png"
            alt="Paris Lights & Christmas Nights"
            width={3937}
            height={943}
            priority
            sizes="(max-width: 640px) 330px, (max-width: 1024px) 540px, 660px"
            referrerPolicy="no-referrer"
            className="mx-auto h-auto w-full select-none drop-shadow-[0_4px_16px_rgba(44,3,5,0.58)]"
          />
        </motion.div>

        {/* Ready for a Christmas packed with Surprises? gift-box lockup */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.55,
            delay: prefersReducedMotion ? 0 : 0.25,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="mt-4 flex flex-col items-center sm:mt-5"
        >
          <p className="font-display text-[19px] leading-[1.2] font-bold tracking-[0.04em] text-[#E6C782] drop-shadow-[0_2px_8px_rgba(44,3,5,0.65)] sm:text-[26px] lg:text-[30px]">
            <span className="block">Ready for a</span>
            <span className="block">Christmas packed with</span>
          </p>

          {/* Festive Green Gift Box with Lid & Bow framing "Surprises?" */}
          <div className="relative mt-1.5 aspect-[1920/819] w-[178px] sm:mt-2 sm:w-[215px] lg:w-[235px]">
            <Image
              src="/assets/campaign/Golden Bow Green Gift Label.png"
              alt=""
              fill
              priority
              aria-hidden="true"
              sizes="(max-width: 640px) 178px, 235px"
              referrerPolicy="no-referrer"
              className="pointer-events-none object-contain select-none"
            />
            <div className="absolute inset-x-[6%] top-[38%] bottom-[8%] flex items-center justify-center">
              <span className="font-gift text-[24px] leading-none font-semibold tracking-[0.02em] text-[#FFF4DF] sm:text-[28px] lg:text-[31px]">
                Surprises?
              </span>
            </div>
          </div>
        </motion.div>

        {/* Champagne-Gold Two-Line Event Date centered cleanly above Snowy Hillside Cottages and Pines.png */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.55,
            delay: prefersReducedMotion ? 0 : 0.32,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="font-display mt-5 flex flex-col items-center text-center text-[#E6C782] drop-shadow-[0_2px_10px_rgba(44,4,6,0.7)] sm:mt-6 lg:mt-7"
        >
          <p className="inline-flex items-baseline justify-center leading-none font-bold tracking-[0.02em] whitespace-nowrap tabular-nums">
            <span className="text-[24px] sm:text-[36px] lg:text-[42px]">
              12
            </span>
            <sup className="relative -top-[0.42em] ml-0.5 text-[11px] font-bold sm:text-[15px] lg:text-[18px]">
              TH
            </sup>
            <span className="mx-1 text-[20px] sm:mx-1.5 sm:text-[28px] lg:text-[34px]">
              –
            </span>
            <span className="text-[24px] sm:text-[36px] lg:text-[42px]">
              31
            </span>
            <sup className="relative -top-[0.42em] ml-0.5 text-[11px] font-bold sm:text-[15px] lg:text-[18px]">
              ST
            </sup>
          </p>
          <p className="mt-1 text-[18px] leading-none font-bold tracking-[0.06em] whitespace-nowrap sm:mt-1.5 sm:text-[25px] lg:text-[29px]">
            DEC&rsquo; 2026
          </p>
        </motion.div>
      </div>

      {/* Hero Bottom Snowy Hillside Cottages and Pines Horizon anchored along bottom edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[8] w-full overflow-hidden"
      >
        <Image
          src="/assets/campaign/Snowy Hillside Cottages and Pines.png"
          alt=""
          width={2172}
          height={724}
          priority
          sizes="100vw"
          referrerPolicy="no-referrer"
          className="mask-hero-snow-merge block h-auto min-h-[125px] w-full object-cover object-bottom select-none"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-5 bg-gradient-to-t from-[#7D0A0A]/85 via-[#7D0A0A]/30 to-transparent" />
      </div>
    </header>
  );
}
