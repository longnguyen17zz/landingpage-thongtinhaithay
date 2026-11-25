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

  const accentText = tone === 'red' ? 'text-pps-red' : 'text-navy';
  const accentBg = tone === 'red' ? 'bg-pps-red' : 'bg-navy';

  return (
    <section id={anchor} className="bg-white py-16 sm:py-20">
      <div
        className={`mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 md:grid-cols-2 md:gap-14 ${
          reverse ? 'md:[&>*:first-child]:order-2' : ''
        }`}
      >
        <div>
          <p className={`mb-2 text-xs font-bold uppercase tracking-[0.2em] ${accentText}`}>
            {eyebrow}
          </p>
          <h2 className="text-2xl font-extrabold text-navy sm:text-3xl">{headline}</h2>
          <p className="mt-4 text-base text-ink/70">{copy}</p>
          <ul className="mt-6 flex flex-col gap-3">
            {bullets.map((b) => (
              <li key={b} className="flex items-start gap-3 text-sm text-ink/80">
                <span
                  className={`mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full text-[10px] font-bold text-white ${accentBg}`}
                  aria-hidden="true"
                >
                  ✓
                </span>
                {b}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <button
            type="button"
            onClick={() => {
              track('video_play', { section: anchor });
              setModalOpen(true);
            }}
            className="group relative block w-full overflow-hidden rounded-card shadow-card"
            aria-haspopup="dialog"
          >
            <img
              src={teacherPhotos[video.posterKey]}
              alt={`Ảnh đại diện video: ${video.title}`}
              className="aspect-video w-full object-cover"
              loading="lazy"
            />
            <span className="absolute inset-0 flex items-center justify-center bg-black/30 transition group-hover:bg-black/40">
              <span className="grid h-16 w-16 place-items-center rounded-full bg-white/95 text-2xl text-pps-red shadow-card transition group-hover:scale-105">
                ▶
              </span>
            </span>
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4 text-left">
              <span className="block text-sm font-bold text-white">{video.title}</span>
              <span className="block text-xs text-white/80">{video.description}</span>
            </span>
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
