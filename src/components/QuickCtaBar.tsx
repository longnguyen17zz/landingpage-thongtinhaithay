import { track } from '../lib/analytics';

function PaperPlaneDecor() {
  return (
    <svg viewBox="0 0 36 36" className="h-9 w-9 text-pps-yellow shrink-0" fill="none" aria-hidden="true">
      {/* Dashed trail */}
      <path
        d="M2 30 C 8 30, 10 24, 16 22"
        stroke="#ffc20e"
        strokeWidth="1.5"
        strokeDasharray="2 2"
        strokeLinecap="round"
      />
      {/* Plane */}
      <path
        d="M14 23 L32 7 L21 31 L17 21 L14 23 Z"
        fill="#ffc20e"
      />
      <path
        d="M17 21 L32 7 L20 18 Z"
        fill="#e0a500"
      />
    </svg>
  );
}

function SparkRays({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} fill="none" stroke="#ffc20e" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
      <line x1="10" y1="2" x2="10" y2="6" />
      <line x1="3" y1="5" x2="6" y2="8" />
      <line x1="17" y1="5" x2="14" y2="8" />
    </svg>
  );
}

export function QuickCtaBar() {
  return (
    <div className="bg-white pb-10 pt-2 px-4 sm:px-6">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 rounded-2xl sm:rounded-full bg-[#102237] px-6 py-4 text-white shadow-xl sm:flex-row sm:px-8 sm:py-3.5">
        {/* Left: Paper Plane + Slogan */}
        <div className="flex items-center gap-3 text-center sm:text-left">
          <PaperPlaneDecor />
          <p className="text-sm font-bold text-white sm:text-base">
            Đừng tự loay hoay một mình. Hãy bắt đầu từ{' '}
            <span className="font-black italic underline decoration-pps-yellow decoration-2 underline-offset-4">
              đúng chỗ.
            </span>
          </p>
        </div>

        {/* Right: CTA Button with Spark Rays */}
        <div className="relative shrink-0">
          <SparkRays className="absolute -right-2 -top-2.5 h-4 w-4" />
          <a
            href="#consultation"
            onClick={() => track('consultation_cta_click', { source: 'quick_bar' })}
            className="inline-flex items-center gap-1.5 rounded-full bg-pps-yellow px-7 py-2.5 text-xs font-black uppercase tracking-wide text-[#102237] shadow-md transition duration-200 hover:brightness-105 hover:scale-105 active:scale-95 sm:text-sm"
          >
            ĐĂNG KÝ TƯ VẤN →
          </a>
        </div>
      </div>
    </div>
  );
}
