import React from 'react';
import { Clock, Mail, MapPin, MessageCircle, Phone, Sun } from 'lucide-react';
import { BUSINESS_INFO } from '../data/solarData';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { BrandLogo } from './BrandLogo';

export const UpdateSoonPage: React.FC = () => {
  const whatsappUrl = buildWhatsAppUrl(
    'Hello Ramesh Solar Energy, I visited your website and would like to enquire about solar installation.'
  );

  return (
    <div className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-navy-950 text-white">
      {/* Subtle Solar Background */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-solar.jpg"
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-navy-950/95 via-navy-900/90 to-navy-950/95" />
      </div>

      {/* Ambient Solar Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-solar-yellow-400/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-solar-green-500/15 blur-3xl"
      />

      {/* Top Brand Header */}
      <header className="relative z-10 mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-6 sm:px-6">
        <BrandLogo variant="light" showTagline />
        <a
          href={BUSINESS_INFO.phones[0].href}
          className="hidden items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/20 sm:inline-flex"
        >
          <Phone className="h-4 w-4 text-solar-green-500" />
          {BUSINESS_INFO.phones[0].display}
        </a>
      </header>

      {/* Main Update Soon Content */}
      <main className="relative z-10 mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-4 py-10 text-center sm:px-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-solar-yellow-400/35 bg-solar-yellow-400/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-solar-yellow-300">
          <Clock className="h-3.5 w-3.5" />
          Website Update in Progress
        </div>

        <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
          Update{' '}
          <span className="bg-gradient-to-r from-solar-yellow-300 via-solar-yellow-400 to-solar-green-500 bg-clip-text text-transparent">
            Soon
          </span>
        </h1>

        <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
          Our website is currently being updated with new details and will be back live shortly.{' '}
          <span className="font-semibold text-solar-yellow-300">{BUSINESS_INFO.tagline}</span>
        </p>

        {/* Direct Enquiry Actions While Website Updates */}
        <div className="mt-8 flex w-full flex-col items-center justify-center gap-3.5 sm:w-auto sm:flex-row">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-solar-green-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-solar-green-600/25 transition-all hover:-translate-y-0.5 hover:bg-solar-green-500 sm:w-auto sm:text-base"
          >
            <MessageCircle className="h-5 w-5" />
            <span>WhatsApp Enquiry</span>
          </a>

          <a
            href={BUSINESS_INFO.phones[0].href}
            className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-solar-yellow-400 px-7 py-3.5 text-sm font-bold text-navy-950 shadow-lg shadow-solar-yellow-400/20 transition-all hover:-translate-y-0.5 hover:bg-solar-yellow-300 sm:w-auto sm:text-base"
          >
            <Phone className="h-5 w-5" />
            <span>Call {BUSINESS_INFO.phones[0].display}</span>
          </a>
        </div>

        {/* Contact Details Card */}
        <div className="mt-10 w-full rounded-3xl border border-white/15 bg-white/[0.06] p-6 text-left backdrop-blur-xl sm:p-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-solar-yellow-300">
            <Sun className="h-4 w-4" />
            Reach Ramesh Solar Energy Directly
          </div>

          <div className="mt-4 grid gap-4 text-sm text-slate-200 sm:grid-cols-2">
            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-solar-green-500" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Phone
                </p>
                <div className="mt-1 flex flex-wrap gap-x-2 font-semibold text-white">
                  <a href={BUSINESS_INFO.phones[0].href} className="hover:text-solar-yellow-300">
                    {BUSINESS_INFO.phones[0].display}
                  </a>
                  <span className="text-slate-500">/</span>
                  <a href={BUSINESS_INFO.phones[1].href} className="hover:text-solar-yellow-300">
                    {BUSINESS_INFO.phones[1].display}
                  </a>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-solar-yellow-400" />
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Email
                </p>
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="mt-1 block break-all font-semibold text-white hover:text-solar-yellow-300"
                >
                  {BUSINESS_INFO.email}
                </a>
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-start gap-3 border-t border-white/10 pt-4 text-sm text-slate-300">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-solar-green-500" />
            <span>{BUSINESS_INFO.address}</span>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 mx-auto w-full max-w-5xl px-4 py-6 text-center text-xs text-slate-400 sm:px-6">
        © {new Date().getFullYear()} {BUSINESS_INFO.name} ({BUSINESS_INFO.brandIdentity}) • Kalyan
        East, Mumbai, Maharashtra
      </footer>
    </div>
  );
};
