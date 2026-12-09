export default function Footer() {
  return (
    <footer className="w-full border-t border-[#D9B46C]/25 bg-[#63080B] px-4 py-4 text-center">
      <p className="mx-auto max-w-[1280px] text-[12px] leading-relaxed text-[#F3E1C8]/90 sm:text-[13px]">
        © 2026 Felix Plaza. All rights reserved.{' '}
        <span aria-hidden="true" className="mx-1.5 text-[#D9B46C]/70">
          |
        </span>{' '}
        Designed and Marketed by{' '}
        <a
          href="https://thecreativemonk.in/"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-[2px] font-semibold text-[#D9B46C] underline-offset-4 transition-colors hover:text-[#FFF4DF] hover:underline focus-visible:ring-2 focus-visible:ring-[#D9B46C] focus-visible:outline-none"
        >
          Creative Monk
        </a>
        .
      </p>
    </footer>
  );
}
