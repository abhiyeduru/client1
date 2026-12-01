import React from 'react';
import { Award, BadgeIndianRupee, Leaf, ShieldCheck, Sparkles, TrendingDown } from 'lucide-react';
import { ABOUT_HIGHLIGHTS, BUSINESS_INFO } from '../data/solarData';
import { useRevealOnScroll } from '../utils/whatsapp';

const HIGHLIGHT_ICONS = [ShieldCheck, BadgeIndianRupee, TrendingDown, Leaf];

export const AboutSection: React.FC = () => {
  const { ref, isVisible } = useRevealOnScroll();

  return (
    <section id="about" className="relative overflow-hidden bg-white py-20 sm:py-28">
      {/* Subtle Background Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-1/4 h-72 w-72 rounded-full bg-solar-green-500/8 blur-3xl"
      />

      <div
        ref={ref}
        className={`reveal-section mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Image Column */}
          <div className="relative lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl bg-navy-900 shadow-2xl ring-1 ring-slate-900/10">
              <img
                src="/images/about-rooftop.jpg"
                alt="Sunny modern rooftop terrace equipped with clean solar panels"
                loading="lazy"
                className="aspect-[3/4] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-solar-yellow-400 px-3 py-1 text-xs font-bold text-navy-950">
                  <Sparkles className="h-3.5 w-3.5" />
                  {BUSINESS_INFO.secondaryTagline}
                </span>
                <p className="mt-2 font-display text-lg font-bold text-white">
                  {BUSINESS_INFO.brandIdentity}
                </p>
                <p className="text-sm text-slate-200">
                  Trusted solar engineering rooted in Kalyan East, Mumbai
                </p>
              </div>
            </div>

            {/* Floating Accent Card */}
            <div className="mt-4 rounded-2xl border border-solar-green-100 bg-solar-green-50/90 p-4 shadow-sm sm:absolute sm:-bottom-6 sm:-right-6 sm:mt-0 sm:max-w-[260px] sm:backdrop-blur-md">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-solar-green-600 text-white shadow-sm">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-display text-sm font-bold text-navy-900">
                    End-to-End Accountability
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                    From free rooftop survey to net metering & ongoing maintenance.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Content Column */}
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-solar-green-50 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-solar-green-700 ring-1 ring-solar-green-600/20">
              About Us
            </span>

            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl lg:text-[2.6rem] lg:leading-tight">
              Powering Homes, Businesses & Industries Across Maharashtra
            </h2>

            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
              Headquartered in <strong className="font-semibold text-navy-900">Kalyan East, Mumbai</strong>,{' '}
              <strong className="font-semibold text-navy-900">Ramesh Solar Energy</strong> (operating under our{' '}
              <strong className="font-semibold text-solar-green-700">Bright Future Solar</strong> identity) is a
              dedicated solar energy and renewable power solutions provider. We engineer dependable rooftop solar
              systems for residential homes, commercial establishments, and industrial facilities across Kalyan,
              Thane, Navi Mumbai, and neighboring regions.
            </p>

            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Our mission is simple:{' '}
              <span className="font-semibold text-navy-900">
                {BUSINESS_INFO.tagline}
              </span>{' '}
              Every project is designed for safety, optimal sunlight yield, and hassle-free long-term ownership.
            </p>

            {/* 4 Required Highlights */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {ABOUT_HIGHLIGHTS.map((item, idx) => {
                const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
                return (
                  <div
                    key={item.title}
                    className="group rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-solar-green-500/40 hover:bg-white hover:shadow-lg hover:shadow-navy-900/5"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-solar-yellow-400 transition-colors group-hover:bg-solar-green-600 group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="font-display text-base font-bold capitalize text-navy-900">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.detail}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
