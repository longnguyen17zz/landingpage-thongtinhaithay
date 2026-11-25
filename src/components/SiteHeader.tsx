import { useState } from 'react';
import { nav } from '../content/siteContent';
import { track } from '../lib/analytics';

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-black/5">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <a href="#top" className="flex items-center gap-2 font-extrabold text-pps-red">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-pps-red text-white">
            P
          </span>
          <span className="text-sm leading-tight sm:text-base">
            PPS Vietnam
            <br className="sm:hidden" /> IELTS
          </span>
        </a>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Điều hướng chính">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-ink hover:text-pps-red"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#consultation"
          onClick={() => track('consultation_cta_click', { source: 'header' })}
          className="hidden rounded-pill bg-pps-yellow px-5 py-2 text-sm font-bold text-ink hover:brightness-95 md:inline-block"
        >
          Đăng ký tư vấn
        </a>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-lg border border-black/10 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Đóng menu' : 'Mở menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            {open ? (
              <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            ) : (
              <path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" className="border-t border-black/5 bg-white px-4 py-3 md:hidden" aria-label="Điều hướng di động">
          <ul className="flex flex-col gap-3">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="block py-1 text-sm font-semibold text-ink"
                  onClick={() => setOpen(false)}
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
