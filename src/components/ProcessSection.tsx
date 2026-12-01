import React from 'react';
import { ClipboardCheck, Compass, FileSpreadsheet, Hammer, PhoneCall, Zap } from 'lucide-react';
import { INSTALLATION_PROCESS } from '../data/solarData';
import { useRevealOnScroll } from '../utils/whatsapp';

const STEP_ICONS = [PhoneCall, Compass, FileSpreadsheet, Hammer, Zap];

export const ProcessSection: React.FC = () => {
  const { ref, isVisible } = useRevealOnScroll();

  return (
    <section
      id="process"
      className="relative bg-gradient-to-b from-slate-50 to-white py-20 sm:py-28"
    >
      <div
        ref={ref}
        className={`reveal-section mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-navy-900/5 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-navy-900 ring-1 ring-navy-900/10">
            <ClipboardCheck className="h-3.5 w-3.5 text-solar-green-600" />
            Our Installation Process
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl lg:text-[2.75rem]">
            From First Call to Clean Solar Power in 5 Simple Steps
          </h2>
          <p className="mt-4 text-base text-slate-600 sm:text-lg">
            We handle site inspection, custom engineering, net metering documentation, and installation
            with minimal disruption to your daily routine.
          </p>
        </div>

        {/* 5-Step Visual Timeline */}
        <div className="relative mt-16">
          {/* Connecting Line on Desktop */}
          <div
            aria-hidden="true"
            className="absolute left-10 right-10 top-10 hidden h-0.5 bg-gradient-to-r from-solar-green-500 via-solar-yellow-400 to-solar-green-600 lg:block"
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {INSTALLATION_PROCESS.map((item, idx) => {
              const Icon = STEP_ICONS[idx % STEP_ICONS.length];
              return (
                <div
                  key={item.step}
                  className="group relative flex flex-col rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-solar-green-500/40 hover:shadow-xl hover:shadow-navy-900/5"
                >
                  <div className="relative z-10 flex items-center justify-between lg:flex-col lg:items-start lg:gap-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-navy-900 text-solar-yellow-400 shadow-lg ring-4 ring-white transition-colors duration-300 group-hover:bg-solar-green-600 group-hover:text-white">
                      <Icon className="h-7 w-7" />
                    </div>
                    <span className="inline-flex h-8 items-center rounded-full bg-solar-green-50 px-3 font-display text-xs font-extrabold tracking-wider text-solar-green-700 ring-1 ring-solar-green-600/20">
                      STEP {item.step}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-bold text-navy-900">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
