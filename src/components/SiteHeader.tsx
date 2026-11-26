import { useState } from 'react';
import { nav } from '../content/siteContent';
import { track } from '../lib/analytics';
import ppsLogoHorizontal from '../assets/images/pps_logo_horizontal.png';

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm py-2 px-4 sm:px-8">
      <div className="mx-auto flex max-w-[1520px] items-center justify-between gap-4 xl:px-4">
        {/* Left: Official PPS Vietnam Logo */}
        <a href="#top" className="flex items-center gap-2 sm:gap-3 transition hover:opacity-90">
          <img
            src={ppsLogoHorizontal}
            alt="PPS Vietnam"
            className="h-8 sm:h-10 w-auto object-contain"
          />
          <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] sm:text-xs font-black tracking-widest text-[#1a1a2e] uppercase border border-slate-200/60">
            IELTS
          </span>
        </a>

        {/* Right: Desktop Navigation & CTA Button */}
        <nav
          className="hidden items-center gap-6 md:flex lg:gap-8"
          aria-label="Điều hướng chính"
        >
          {/* Navigation links separated by | */}
          <div className="flex items-center text-xs font-bold text-[#1a1a2e] lg:text-sm">
            {nav.slice(0, 3).map((item, index) => (
              <div key={item.href} className="flex items-center">
                {index > 0 && (
                  <span className="mx-3.5 select-none text-slate-300 font-normal" aria-hidden="true">
                    |
                  </span>
                )}
                <a
                  href={item.href}
                  className="transition hover:text-pps-red whitespace-nowrap text-[#1a1a2e] font-bold"
                >
                  {item.label}
                </a>
              </div>
            ))}
          </div>

          {/* Prominent Header CTA Button */}
          <a
            href="#consultation"
            onClick={() => track('consultation_cta_click', { source: 'header' })}
            className="rounded-full bg-[#ffc20e] px-6 py-2.5 text-xs font-black uppercase tracking-wider text-[#1a1a2e] shadow-sm transition duration-200 hover:brightness-105 hover:scale-105 active:scale-95 sm:text-sm"
          >
            Đăng ký tư vấn
          </a>
        </nav>

        {/* Mobile menu button */}
        <div className="md:hidden">
          <button
            type="button"
            className="flex items-center justify-center rounded-xl bg-slate-100 p-2.5 text-[#1a1a2e] transition hover:bg-slate-200"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Đóng menu' : 'Mở menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Menu</span>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              {open ? (
                <path d="M18 6L6 18M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile nav drawer */}
      {open && (
        <nav
          id="mobile-nav"
          className="mx-auto mt-2 max-w-[1520px] rounded-2xl bg-white p-4 shadow-xl border border-slate-100 md:hidden"
          aria-label="Điều hướng di động"
        >
          <ul className="flex flex-col divide-y divide-slate-100">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="block py-2.5 text-sm font-bold text-[#1a1a2e] hover:text-pps-red"
                  onClick={() => {
                    setOpen(false);
                    if (item.href === '#consultation') {
                      track('consultation_cta_click', { source: 'header_mobile' });
                    }
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
