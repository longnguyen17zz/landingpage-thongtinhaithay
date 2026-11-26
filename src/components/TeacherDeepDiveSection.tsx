import { useState } from 'react';
import { teacherPhotos, type TeacherPhotoKey } from '../content/images';
import { VideoModal } from './VideoModal';
import { track } from '../lib/analytics';

type TeacherDeepDiveSectionProps = {
  anchor: string;
  eyebrow: string;
  headline: string;
  copy: string;
  bullets: string[];
  video: {
    title: string;
    description: string;
    url: string | null;
    posterKey: TeacherPhotoKey;
  };
  reverse?: boolean;
  tone: 'red' | 'navy';
};

export function TeacherDeepDiveSection({
  anchor,
  eyebrow,
  headline,
  copy,
  bullets,
  video,
  reverse,
  tone,
}: TeacherDeepDiveSectionProps) {
  const [modalOpen, setModalOpen] = useState(false);

  const isRed = tone === 'red';
  const accentColor = isRed ? '#c8102e' : '#10243e';
  const cardGradient = isRed
    ? 'bg-gradient-to-br from-[#c8102e] via-[#ab0c24] to-[#780616]'
    : 'bg-gradient-to-br from-[#10243e] via-[#0d1d33] to-[#07111d]';
  const cardShadow = isRed
    ? 'shadow-[0_20px_50px_-10px_rgba(200,16,46,0.28)]'
    : 'shadow-[0_20px_50px_-10px_rgba(16,36,62,0.28)]';
  const checkBg = isRed ? 'bg-[#c8102e]' : 'bg-[#10243e]';
  const bgSection = isRed ? 'bg-white' : 'bg-[#fafaf9] border-t border-slate-100';

  return (
    <section id={anchor} className={`${bgSection} py-16 sm:py-24 font-mulish`}>
      <div
        className={`mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 ${
          reverse ? 'lg:[&>*:first-child]:order-2' : ''
        }`}
      >
        {/* Left Column: Text Content & Bullets */}
        <div className="lg:col-span-6 flex flex-col">
          {/* Eyebrow tag */}
          <div className="inline-flex items-center gap-2 mb-3">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: accentColor }}
              aria-hidden="true"
            />
            <span
              className="text-xs sm:text-sm font-black uppercase tracking-[0.2em]"
              style={{ color: accentColor }}
            >
              {eyebrow}
            </span>
          </div>

          {/* Main Headline with Mulish typography */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-black text-[#10243e] leading-[1.22] tracking-tight">
            {headline}
          </h2>

          {/* Supporting Copy */}
          <p className="mt-4 text-base sm:text-lg font-medium text-slate-600 leading-relaxed">
            {copy}
          </p>

          {/* Bullet List with sharp SVG checkmarks */}
          <ul className="mt-7 flex flex-col gap-3.5 sm:gap-4">
            {bullets.map((bullet) => (
              <li key={bullet} className="flex items-start gap-3.5">
                <span
                  className={`mt-0.5 flex h-5 w-5 sm:h-6 sm:w-6 shrink-0 items-center justify-center rounded-full text-white shadow-sm ${checkBg}`}
                  aria-hidden="true"
                >
                  <svg
                    viewBox="0 0 16 16"
                    className="h-3 w-3 sm:h-3.5 sm:w-3.5 fill-current"
                    aria-hidden="true"
                  >
                    <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0z" />
                  </svg>
                </span>
                <span className="text-sm sm:text-base font-semibold text-slate-700 leading-snug">
                  {bullet}
                </span>
              </li>
            ))}
          </ul>

          {/* Action Link to Consultation */}
          <div className="mt-8 pt-2">
            <a
              href="#consultation"
              onClick={() => track('consultation_cta_click', { source: `deep_dive_${anchor}` })}
              className="group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm sm:text-base font-bold text-white shadow-md transition-all hover:scale-105 active:scale-95"
              style={{ backgroundColor: accentColor }}
            >
              <span>Đăng ký học cùng {isRed ? 'Thầy Phúc' : 'Thầy Riley'}</span>
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
          </div>
        </div>

        {/* Right Column: High-Impact Video Poster Card */}
        <div className="lg:col-span-6">
          <button
            type="button"
            onClick={() => {
              track('video_play', { section: anchor });
              setModalOpen(true);
            }}
            className={`group relative block w-full overflow-hidden rounded-3xl border border-white/20 ${cardShadow} transition-transform duration-300 hover:scale-[1.015] active:scale-[0.99] text-left focus:outline-none focus:ring-4 focus:ring-offset-2`}
            aria-haspopup="dialog"
            aria-label={`Xem video: ${video.title}`}
          >
            {/* Poster Canvas with Gradient & Cutout Image */}
            <div className={`relative flex aspect-[16/10] sm:aspect-[16/9] w-full items-end justify-center overflow-hidden ${cardGradient}`}>
              {/* Background watermark label for editorial feel */}
              <div
                className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-10 font-heading text-8xl sm:text-9xl font-black text-white select-none uppercase tracking-widest"
                aria-hidden="true"
              >
                {isRed ? 'PHÚC' : 'RILEY'}
              </div>

              {/* Cutout Teacher Portrait */}
              <img
                src={teacherPhotos[video.posterKey]}
                alt={`Ảnh đại diện video: ${video.title}`}
                className="relative z-10 h-[92%] sm:h-[95%] w-auto max-w-[85%] object-contain object-bottom drop-shadow-[0_20px_35px_rgba(0,0,0,0.45)] transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />

              {/* Darkened overlay on hover */}
              <div className="absolute inset-0 z-20 bg-black/20 transition-colors duration-300 group-hover:bg-black/35" />

              {/* Glassmorphic Play Button in Center */}
              <div className="absolute inset-0 z-30 flex items-center justify-center">
                <div className="relative flex items-center justify-center">
                  {/* Subtle pulsing aura ring */}
                  <span className="absolute h-16 w-16 sm:h-20 sm:w-20 rounded-full bg-white/30 animate-ping opacity-75" />

                  {/* Frosted circular play button */}
                  <span className="relative flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full bg-white/95 backdrop-blur-md shadow-[0_10px_25px_rgba(0,0,0,0.4)] transition-transform duration-300 group-hover:scale-110">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-7 w-7 sm:h-8 sm:w-8 ml-1 fill-current"
                      style={{ color: accentColor }}
                      aria-hidden="true"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                </div>
              </div>

              {/* Bottom Caption Overlay */}
              <div className="absolute inset-x-0 bottom-0 z-30 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-5 sm:p-6 backdrop-blur-[1px]">
                <span className="block text-base sm:text-lg font-bold text-white drop-shadow-sm flex items-center gap-2">
                  <span>{video.title}</span>
                  <span className="inline-block rounded bg-[#ffc20e] px-1.5 py-0.5 text-[10px] font-black uppercase text-[#1a1a2e]">
                    Video
                  </span>
                </span>
                <span className="block text-xs sm:text-sm text-white/85 mt-1 font-medium leading-relaxed">
                  {video.description}
                </span>
              </div>
            </div>
          </button>
        </div>
      </div>

      <VideoModal
        open={modalOpen}
        title={video.title}
        url={video.url}
        onClose={() => setModalOpen(false)}
      />
    </section>
  );
}
