import { learningPath } from '../content/siteContent';
import { track } from '../lib/analytics';

export function LearningPathSection() {
  return (
    <section id="learning-path" className="bg-surface-alt py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-center text-2xl font-extrabold text-navy sm:text-3xl">
          {learningPath.headline}
        </h2>

        <ol className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {learningPath.steps.map((step, i) => (
            <li
              key={step.title}
              className="relative flex flex-col gap-3 rounded-card bg-white p-6 shadow-card"
            >
              <span className="grid h-10 w-10 place-items-center rounded-full bg-pps-red text-base font-extrabold text-white">
                {i + 1}
              </span>
              <h3 className="text-lg font-extrabold text-navy">{step.title}</h3>
              <p className="text-sm text-ink/70">{step.description}</p>
              {i < learningPath.steps.length - 1 && (
                <span
                  className="absolute right-[-18px] top-1/2 hidden -translate-y-1/2 text-2xl text-pps-orange md:block"
                  aria-hidden="true"
                >
                  →
                </span>
              )}
            </li>
          ))}
        </ol>

        <div className="mt-10 text-center">
          <a
            href={learningPath.secondaryCta.href}
            onClick={() => track('consultation_cta_click', { source: 'learning_path' })}
            className="inline-block rounded-pill bg-pps-red px-6 py-3 text-sm font-bold text-white hover:brightness-95"
          >
            {learningPath.secondaryCta.label}
          </a>
        </div>
      </div>
    </section>
  );
}
