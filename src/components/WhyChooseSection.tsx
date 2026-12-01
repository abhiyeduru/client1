import React from 'react';
import { Award, Cpu, FileCheck2, Headphones, Sliders, Users } from 'lucide-react';
import { WHY_CHOOSE_FEATURES } from '../data/solarData';
import { useRevealOnScroll } from '../utils/whatsapp';

const FEATURE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  quality: Cpu,
  team: Users,
  custom: Sliders,
  'net-metering': FileCheck2,
  support: Headphones,
};

interface WhyChooseSectionProps {
  onOpenSurvey: () => void;
}

export const WhyChooseSection: React.FC<WhyChooseSectionProps> = ({ onOpenSurvey }) => {
  const { ref, isVisible } = useRevealOnScroll();

  return (
    <section
      id="why-choose-us"
      className="relative overflow-hidden bg-navy-900 py-20 text-white sm:py-28"
    >
      {/* Architectural Grid & Gradient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.45) 1px, transparent 0)',
          backgroundSize: '32px 32px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-0 h-96 w-96 rounded-full bg-solar-green-500/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-solar-yellow-400/10 blur-3xl"
      />

      <div
        ref={ref}
        className={`reveal-section relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-solar-yellow-400/30 bg-solar-yellow-400/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-solar-yellow-300">
              <Award className="h-3.5 w-3.5" />
              Why Choose Us
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
              Why Choose Ramesh Solar Energy?
            </h2>
            <p className="mt-4 text-base text-slate-300 sm:text-lg">
              Engineering excellence, transparent guidance, and dependable local support across Kalyan,
              Mumbai, and Maharashtra.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenSurvey}
            className="inline-flex shrink-0 cursor-pointer items-center justify-center rounded-xl bg-solar-yellow-400 px-6 py-3.5 text-sm font-bold text-navy-950 shadow-lg shadow-solar-yellow-400/15 transition-all hover:-translate-y-0.5 hover:bg-solar-yellow-300"
          >
            Consult Our Solar Team
          </button>
        </div>

        {/* 5 Feature Cards */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_FEATURES.map((feature, index) => {
            const Icon = FEATURE_ICONS[feature.id] ?? Cpu;
            const isHighlighted = index === 3 || index === 4;

            return (
              <div
                key={feature.id}
                className={`group relative overflow-hidden rounded-2xl border border-white/12 bg-white/[0.05] p-7 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-solar-yellow-400/50 hover:bg-white/[0.09] ${
                  index === 4 ? 'sm:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl shadow-md transition-transform duration-300 group-hover:scale-110 ${
                      isHighlighted
                        ? 'bg-solar-green-600 text-white'
                        : 'bg-solar-yellow-400 text-navy-950'
                    }`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="font-display text-2xl font-extrabold text-white/15">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-xl font-bold text-white">{feature.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {feature.description}
                </p>

                <div className="mt-5 h-0.5 w-12 rounded-full bg-gradient-to-r from-solar-yellow-400 to-solar-green-500 transition-all duration-300 group-hover:w-24" />
              </div>
            );
          })}

          {/* 6th Balanced Summary Tile to keep 3-col grid symmetric on desktop */}
          <div className="flex flex-col justify-between rounded-2xl border border-solar-green-500/35 bg-gradient-to-br from-solar-green-600/25 via-navy-800/80 to-navy-900 p-7">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-solar-yellow-300">
                Bright Future Solar Promise
              </p>
              <h3 className="mt-2 font-display text-2xl font-extrabold text-white">
                Go Solar. Go Smart. Go Green.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-200">
                Ready to evaluate your rooftop in Kalyan East, Thane, Navi Mumbai, or anywhere in
                Maharashtra? Book a zero-obligation survey with our engineering team.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenSurvey}
              className="mt-6 inline-flex w-full cursor-pointer items-center justify-center rounded-xl bg-white px-5 py-3 text-sm font-bold text-navy-900 transition-colors hover:bg-solar-yellow-300"
            >
              Get a Free Site Survey
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
