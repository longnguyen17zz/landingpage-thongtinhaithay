import { useState } from 'react';
import { studentResults } from '../content/siteContent';

export function StudentResultsSection() {
  const [index, setIndex] = useState(0);
  const total = studentResults.length;

  function go(delta: number) {
    setIndex((i) => (i + delta + total) % total);
  }

  const current = studentResults[index];

  return (
    <section id="results" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <h2 className="text-2xl font-extrabold text-navy sm:text-3xl">Kết quả học viên</h2>
        <p className="mt-2 text-sm font-semibold text-pps-orange">
          NEED OWNER CONFIRMATION — nội dung dưới đây là placeholder, chờ dữ liệu đã được xác
          minh và có sự cho phép của học viên.
        </p>

        <div
          className="mt-8 rounded-card bg-surface p-8 shadow-card"
          role="group"
          aria-roledescription="carousel"
          aria-label="Kết quả học viên"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') go(-1);
            if (e.key === 'ArrowRight') go(1);
          }}
        >
          <p className="text-lg italic text-ink/80">“{current.quote}”</p>
          <p className="mt-4 font-bold text-navy">{current.name}</p>
          <p className="text-sm text-pps-red">{current.scoreLabel}</p>

          {total > 1 && (
            <div className="mt-6 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Kết quả trước"
                className="grid h-9 w-9 place-items-center rounded-full border border-navy/20 hover:bg-navy/5"
              >
                ←
              </button>
              <span className="text-sm text-ink/60">
                {index + 1}/{total}
              </span>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Kết quả tiếp theo"
                className="grid h-9 w-9 place-items-center rounded-full border border-navy/20 hover:bg-navy/5"
              >
                →
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
