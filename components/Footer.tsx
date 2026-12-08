export default function Footer() {
  return (
    <footer className="w-full border-t border-[#D9B46C]/25 bg-[#63080B] px-4 py-4 text-center">
      <p className="mx-auto max-w-[1280px] text-[12px] leading-relaxed text-[#F3E1C8]/90 sm:text-[13px]">
        © 2026 Felix Plaza. All rights reserved.{' '}
        <span aria-hidden="true" className="mx-1.5 text-[#D9B46C]/70">
          |
        </span>{' '}
        Designed and Marketed by{' '}
        <span className="font-semibold text-[#D9B46C]">Creative Monk.</span>
      </p>
    </footer>
  );
}
