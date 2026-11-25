import { consultation } from '../content/siteContent';
import { ConsultationForm } from './ConsultationForm';

export function ConsultationCTASection() {
  return (
    <section id="consultation" className="bg-navy py-16 text-white sm:py-20">
      <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-10 px-4 sm:px-6 md:grid-cols-2">
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-extrabold sm:text-3xl">{consultation.headline}</h2>
          <p className="mt-4 text-base text-white/80">{consultation.copy}</p>
        </div>
        <ConsultationForm />
      </div>
    </section>
  );
}
