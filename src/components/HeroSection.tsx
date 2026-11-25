import { hero, teachers } from '../content/siteContent';
import { teacherPhotos } from '../content/images';
import { track } from '../lib/analytics';

export function HeroSection() {
  const [phuc, riley] = teachers;

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-br from-pps-red to-pps-red-dark text-white"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 20%, white 1px, transparent 1px), radial-gradient(circle at 80% 60%, white 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 py-14 sm:px-6 md:grid-cols-[auto_1fr_auto] md:gap-6 md:py-20">
        <figure className="order-1 mx-auto flex flex-col items-center gap-3 md:order-none">
          <img
            src={teacherPhotos[phuc.photoKey]}
            alt={`${phuc.name} — ${phuc.title}`}
            className="h-32 w-32 rounded-full border-4 border-white object-cover sm:h-40 sm:w-40"
          />
          <figcaption className="text-center text-sm font-bold uppercase tracking-wide">
            {phuc.name}
            <span className="mt-1 block text-xs font-medium normal-case text-white/80">
              {phuc.title}
            </span>
          </figcaption>
        </figure>

        <div className="order-3 text-center md:order-none">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-pps-yellow">
            {hero.eyebrow}
          </p>
          <h1 className="text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl">
            {hero.headline}
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base text-white/90 sm:text-lg">
            {hero.supporting}
          </p>

          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={hero.primaryCta.href}
              onClick={() => track('hero_primary_cta_click')}
              className="w-full rounded-pill bg-pps-yellow px-6 py-3 text-sm font-extrabold text-ink shadow-card transition hover:brightness-95 sm:w-auto"
            >
              {hero.primaryCta.label} →
            </a>
            <a
              href={hero.secondaryCta.href}
              onClick={() => track('consultation_cta_click', { source: 'hero' })}
              className="w-full rounded-pill border-2 border-white/80 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10 sm:w-auto"
            >
              {hero.secondaryCta.label}
            </a>
          </div>
        </div>

        <figure className="order-2 mx-auto flex flex-col items-center gap-3 md:order-none">
          <img
            src={teacherPhotos[riley.photoKey]}
            alt={`${riley.name} — ${riley.title}`}
            className="h-32 w-32 rounded-full border-4 border-white object-cover sm:h-40 sm:w-40"
          />
          <figcaption className="text-center text-sm font-bold uppercase tracking-wide">
            {riley.name}
            <span className="mt-1 block text-xs font-medium normal-case text-white/80">
              {riley.title}
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
