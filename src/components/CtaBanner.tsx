import React from 'react';
import { ArrowRight, MessageCircle, Sun } from 'lucide-react';
import { BUSINESS_INFO } from '../data/solarData';
import { buildWhatsAppUrl, useRevealOnScroll } from '../utils/whatsapp';

interface CtaBannerProps {
  onOpenSurvey: () => void;
}

export const CtaBanner: React.FC<CtaBannerProps> = ({ onOpenSurvey }) => {
  const { ref, isVisible } = useRevealOnScroll();
  const whatsappUrl = buildWhatsAppUrl(
    'Hello Ramesh Solar Energy, I would like to request a FREE Site Survey for solar panel installation.'
  );

  return (
    <section className="relative overflow-hidden bg-navy-950 py-20 sm:py-24">
      {/* Subtle Background Photo Layer */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-solar.jpg"
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-900/95 to-solar-green-700/80" />
      </div>

      {/* Sun Flare Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-24 h-80 w-80 rounded-full bg-solar-yellow-400/20 blur-3xl"
      />

      <div
        ref={ref}
        className={`reveal-section relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-solar-yellow-400/35 bg-solar-yellow-400/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-solar-yellow-300">
          <Sun className="h-4 w-4" />
          {BUSINESS_INFO.tagline}
        </div>

        <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Solar Today. Savings for a Lifetime!
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
          Take control of your energy and secure a greener, brighter future for the next generation.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <button
            type="button"
            onClick={onOpenSurvey}
            className="group inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-solar-yellow-400 px-8 py-4 text-sm font-extrabold uppercase tracking-wide text-navy-950 shadow-xl shadow-solar-yellow-400/25 transition-all hover:-translate-y-0.5 hover:bg-solar-yellow-300 sm:w-auto sm:text-base"
          >
            <span>REQUEST A FREE SITE SURVEY</span>
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl border border-white/25 bg-white/10 px-7 py-4 text-sm font-bold text-white backdrop-blur-md transition-all hover:bg-solar-green-600 hover:border-solar-green-500 sm:w-auto sm:text-base"
          >
            <MessageCircle className="h-5 w-5" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
};
