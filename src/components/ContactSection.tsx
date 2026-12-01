import React from 'react';
import { ExternalLink, Mail, MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { BUSINESS_INFO } from '../data/solarData';
import { buildWhatsAppUrl, SurveyPrefill, useRevealOnScroll } from '../utils/whatsapp';
import { LeadEnquiryForm } from './LeadEnquiryForm';

interface ContactSectionProps {
  prefill?: SurveyPrefill;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ prefill }) => {
  const { ref, isVisible } = useRevealOnScroll();

  const directWhatsappHref = buildWhatsAppUrl(
    'Hello Ramesh Solar Energy, I would like to enquire about rooftop solar installation and request a Free Site Survey.'
  );

  const mapEmbedUrl = `https://maps.google.com/maps?q=${BUSINESS_INFO.mapQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  return (
    <section id="contact" className="relative bg-slate-50 py-20 sm:py-28">
      <div
        ref={ref}
        className={`reveal-section mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-solar-green-50 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-solar-green-700 ring-1 ring-solar-green-600/20">
            Contact Us & Free Site Survey
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl lg:text-[2.75rem]">
            Start Your Solar Journey Today
          </h2>
          <p className="mt-4 text-base text-slate-600 sm:text-lg">
            Reach out to our Kalyan East office for residential, commercial, or industrial solar
            consultations across Kalyan, Thane, Mumbai, and Maharashtra.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Contact Info + Map */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8">
              <h3 className="font-display text-xl font-bold text-navy-900">
                {BUSINESS_INFO.name}
              </h3>
              <p className="mt-1 text-xs font-bold uppercase tracking-wider text-solar-green-700">
                {BUSINESS_INFO.brandIdentity}
              </p>

              <div className="mt-6 space-y-5">
                {/* Clickable Phone Numbers */}
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-solar-yellow-400">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Phone Numbers (Click to Call)
                    </p>
                    <div className="mt-1.5 flex flex-wrap gap-2.5">
                      {BUSINESS_INFO.phones.map((phone) => (
                        <a
                          key={phone.display}
                          href={phone.href}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1.5 font-display text-sm font-bold text-navy-900 transition-colors hover:bg-solar-yellow-400 hover:text-navy-950"
                        >
                          <Phone className="h-3.5 w-3.5 text-solar-green-600" />
                          {phone.display}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Clickable Email */}
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-solar-green-50 text-solar-green-700">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Email Address
                    </p>
                    <a
                      href={`mailto:${BUSINESS_INFO.email}`}
                      className="mt-1 block break-all text-sm font-semibold text-navy-900 underline decoration-solar-green-500/40 underline-offset-4 transition-colors hover:text-solar-green-700 sm:text-base"
                    >
                      {BUSINESS_INFO.email}
                    </a>
                  </div>
                </div>

                {/* Business Address */}
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-solar-yellow-100 text-navy-900">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Business Address
                    </p>
                    <address className="mt-1 text-sm not-italic leading-relaxed text-slate-700">
                      {BUSINESS_INFO.address}
                    </address>
                    <a
                      href={BUSINESS_INFO.googleMapsLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-solar-green-700 hover:underline"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Direct WhatsApp Enquiry Button */}
              <div className="mt-7 border-t border-slate-100 pt-6">
                <a
                  href={directWhatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-solar-green-600 px-5 py-3.5 text-sm font-bold text-white shadow-md shadow-solar-green-600/20 transition-all hover:bg-solar-green-700"
                >
                  <MessageCircle className="h-5 w-5" />
                  <span>WhatsApp Enquiry ({BUSINESS_INFO.phones[0].display})</span>
                </a>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3.5">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-navy-900">
                  <MapPin className="h-4 w-4 text-solar-green-600" />
                  Kalyan East Location Map
                </span>
                <a
                  href={BUSINESS_INFO.googleMapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-solar-green-700 hover:underline"
                >
                  Directions →
                </a>
              </div>
              <div className="relative h-64 w-full bg-slate-100">
                <iframe
                  title="Ramesh Solar Energy Location — Chinchpada Gaon, Kalyan East"
                  src={mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                  allowFullScreen
                />
              </div>
            </div>
          </div>

          {/* Right Column: Lead Generation & Survey Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xl shadow-navy-900/5 sm:p-10">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-6">
                <div>
                  <h3 className="font-display text-2xl font-extrabold text-navy-900">
                    Request a Free Site Survey or Quote
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Fill in your details below and our engineering team will prepare a custom solar
                    proposal.
                  </p>
                </div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-solar-green-50 px-3 py-1.5 text-xs font-bold text-solar-green-700">
                  <ShieldCheck className="h-4 w-4" />
                  Zero Obligation
                </div>
              </div>

              <LeadEnquiryForm mode="contact" prefill={prefill} />

              <div className="mt-6 rounded-2xl bg-slate-50 px-4 py-3 text-xs text-slate-500">
                Serving <strong className="text-navy-900">Kalyan East & West</strong>,{' '}
                <strong className="text-navy-900">Dombivli</strong>,{' '}
                <strong className="text-navy-900">Ambernath</strong>,{' '}
                <strong className="text-navy-900">Ulhasnagar</strong>,{' '}
                <strong className="text-navy-900">Thane</strong>,{' '}
                <strong className="text-navy-900">Navi Mumbai</strong> &{' '}
                <strong className="text-navy-900">Mumbai</strong>.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
