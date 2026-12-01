import React from 'react';
import { ArrowUpRight, Building2, Check, Factory, Home, MessageCircle, Wrench } from 'lucide-react';
import { SOLAR_SOLUTIONS, SolarService } from '../data/solarData';
import { buildWhatsAppUrl, useRevealOnScroll } from '../utils/whatsapp';

interface SolutionsSectionProps {
  onSelectServiceForSurvey: (serviceTitle: string) => void;
}

const SERVICE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  residential: Home,
  commercial: Building2,
  industrial: Factory,
  'epc-maintenance': Wrench,
};

export const SolutionsSection: React.FC<SolutionsSectionProps> = ({
  onSelectServiceForSurvey,
}) => {
  const { ref, isVisible } = useRevealOnScroll();

  const renderCard = (service: SolarService) => {
    const Icon = SERVICE_ICONS[service.id] ?? Home;
    const whatsappHref = buildWhatsAppUrl(
      `Hello Ramesh Solar Energy, I am interested in ${service.title}. Please share details and schedule a free site survey.`
    );

    return (
      <article
        key={service.id}
        className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-solar-green-500/40 hover:shadow-2xl hover:shadow-navy-900/10"
      >
        {/* Visual Header */}
        <div className="relative aspect-[4/3] overflow-hidden bg-navy-900">
          <img
            src={service.image}
            alt={service.imageAlt}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/20 to-transparent" />

          <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-navy-950/80 px-3 py-1 text-xs font-semibold text-solar-yellow-300 backdrop-blur-md ring-1 ring-white/15">
            {service.capacityRange}
          </div>

          <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-solar-green-600 text-white shadow-lg">
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-200">
                {service.shortTag}
              </p>
              <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                {service.title}
              </h3>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col p-6">
          <p className="text-sm font-medium leading-relaxed text-slate-700 sm:text-base">
            {service.description}
          </p>

          <ul className="mt-5 flex-1 space-y-2.5 border-t border-slate-100 pt-4">
            {service.highlights.map((bullet) => (
              <li key={bullet} className="flex items-start gap-2.5 text-sm text-slate-600">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-solar-green-50 text-solar-green-600">
                  <Check className="h-3.5 w-3.5" />
                </span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex items-center gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => onSelectServiceForSurvey(service.title)}
              className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-navy-900 px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-navy-800"
            >
              <span>Book Free Survey</span>
              <ArrowUpRight className="h-4 w-4 text-solar-yellow-400" />
            </button>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Enquire about ${service.title} on WhatsApp`}
              className="inline-flex items-center justify-center rounded-xl border border-solar-green-600/30 bg-solar-green-50 p-3 text-solar-green-700 transition-colors hover:bg-solar-green-600 hover:text-white"
            >
              <MessageCircle className="h-5 w-5" />
            </a>
          </div>
        </div>
      </article>
    );
  };

  return (
    <section
      id="solutions"
      className="relative bg-gradient-to-b from-slate-50 via-white to-slate-50 py-20 sm:py-28"
    >
      <div
        ref={ref}
        className={`reveal-section mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-navy-900/5 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-navy-900 ring-1 ring-navy-900/10">
            Our Solar Solutions
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl lg:text-[2.75rem]">
            Tailored Solar Systems for Every Roof & Scale
          </h2>
          <p className="mt-4 text-base text-slate-600 sm:text-lg">
            Whether you are powering an independent home, lowering commercial overheads, or running an
            industrial plant, we engineer reliable systems built for maximum energy yield.
          </p>
        </div>

        {/* 4 Service Cards */}
        <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4">
          {SOLAR_SOLUTIONS.map(renderCard)}
        </div>
      </div>
    </section>
  );
};
