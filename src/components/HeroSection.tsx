import React from 'react';
import { ArrowRight, CheckCircle2, MapPin, PhoneCall, ShieldCheck, Sun } from 'lucide-react';
import { BUSINESS_INFO } from '../data/solarData';

interface HeroSectionProps {
  onOpenSurvey: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenSurvey }) => {
  return (
    <section
      id="home"
      className="relative flex min-h-[92vh] items-center overflow-hidden bg-navy-950 pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      {/* Background Hero Image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-solar.jpg"
          alt="Rooftop solar panel installation at sunrise by Ramesh Solar Energy"
          className="h-full w-full object-cover object-center"
          fetchPriority="high"
        />
        {/* Layered Navy + Emerald Architectural Scrim */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-900/82 to-navy-950/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-navy-950/40" />
      </div>

      {/* Subtle Ambient Solar Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-10 h-96 w-96 rounded-full bg-solar-yellow-400/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-1/3 h-80 w-80 rounded-full bg-solar-green-500/15 blur-3xl"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8 animate-fade-up">
            {/* Brand & Location Badge */}
            <div className="mb-5 inline-flex flex-wrap items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold text-white backdrop-blur-md sm:text-sm">
              <span className="inline-flex items-center gap-1.5 text-solar-yellow-300">
                <Sun className="h-4 w-4" />
                {BUSINESS_INFO.brandIdentity}
              </span>
              <span className="text-white/40">•</span>
              <span className="text-emerald-200">{BUSINESS_INFO.tagline}</span>
            </div>

            <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.08]">
              Power Your Future with{' '}
              <span className="bg-gradient-to-r from-solar-yellow-300 via-solar-yellow-400 to-solar-green-500 bg-clip-text text-transparent">
                Solar Energy
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg lg:text-xl">
              Switch to clean, affordable and sustainable energy. Reduce electricity bills and enjoy
              long-term savings with{' '}
              <strong className="font-semibold text-white">Ramesh Solar Energy</strong>.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={onOpenSurvey}
                className="group inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-solar-yellow-400 px-7 py-4 text-base font-bold text-navy-950 shadow-lg shadow-solar-yellow-400/25 transition-all hover:-translate-y-0.5 hover:bg-solar-yellow-300 focus:outline-none focus:ring-2 focus:ring-solar-yellow-300 focus:ring-offset-2 focus:ring-offset-navy-950"
              >
                <span>Get a Free Site Survey</span>
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </button>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-white/25 bg-white/10 px-7 py-4 text-base font-semibold text-white backdrop-blur-md transition-all hover:border-white/45 hover:bg-white/20"
              >
                <PhoneCall className="h-5 w-5 text-solar-green-500" />
                <span>Contact Us</span>
              </a>
            </div>

            {/* Secondary Tagline + Trust Strip */}
            <div className="mt-10 grid gap-3 border-t border-white/15 pt-6 sm:grid-cols-3 sm:gap-5">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-solar-green-500" />
                <div>
                  <p className="text-sm font-semibold text-white">Homes, Businesses & Industries</p>
                  <p className="text-xs text-slate-300">Customized rooftop & EPC solutions</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-solar-yellow-400" />
                <div>
                  <p className="text-sm font-semibold text-white">Net Metering Assistance</p>
                  <p className="text-xs text-slate-300">End-to-end documentation & support</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-solar-green-500" />
                <div>
                  <p className="text-sm font-semibold text-white">Kalyan East, Mumbai & MMR</p>
                  <p className="text-xs text-slate-300">Serving across Maharashtra</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Highlight Card on Desktop */}
          <div className="hidden lg:col-span-4 lg:block">
            <div className="animate-float-slow rounded-2xl border border-white/15 bg-navy-900/75 p-6 shadow-2xl backdrop-blur-xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-solar-yellow-400">
                    {BUSINESS_INFO.secondaryTagline}
                  </p>
                  <p className="mt-1 font-display text-lg font-bold text-white">
                    Book Your Free Rooftop Check
                  </p>
                </div>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-solar-green-600/25 text-solar-green-500 ring-1 ring-solar-green-500/40">
                  <Sun className="h-5 w-5" />
                </span>
              </div>

              <ul className="mt-4 space-y-3 text-sm text-slate-200">
                <li className="flex items-center gap-2.5">
                  <span className="h-2 w-2 rounded-full bg-solar-green-500" />
                  Shadow & roof structure assessment
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="h-2 w-2 rounded-full bg-solar-yellow-400" />
                  Electricity bill & kW capacity sizing
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="h-2 w-2 rounded-full bg-solar-green-500" />
                  Clear quote with net metering guidance
                </li>
              </ul>

              <div className="mt-5 rounded-xl bg-white/5 p-3.5 ring-1 ring-white/10">
                <p className="text-xs text-slate-300">Speak directly with our Kalyan East team</p>
                <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 font-display text-base font-bold text-white">
                  <a
                    href={BUSINESS_INFO.phones[0].href}
                    className="transition-colors hover:text-solar-yellow-300"
                  >
                    {BUSINESS_INFO.phones[0].display}
                  </a>
                  <span className="text-white/30">/</span>
                  <a
                    href={BUSINESS_INFO.phones[1].href}
                    className="transition-colors hover:text-solar-yellow-300"
                  >
                    {BUSINESS_INFO.phones[1].display}
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={onOpenSurvey}
                className="mt-5 w-full cursor-pointer rounded-xl bg-gradient-to-r from-solar-green-600 to-solar-green-500 px-4 py-3 text-center text-sm font-bold text-white shadow-md transition-all hover:brightness-110"
              >
                Schedule Free Site Survey
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
