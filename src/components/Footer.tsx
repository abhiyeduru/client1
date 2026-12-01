import React from 'react';
import { Facebook, Instagram, Linkedin, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO, NAV_LINKS, SOLAR_SOLUTIONS } from '../data/solarData';
import { BrandLogo } from './BrandLogo';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const whatsappUrl = buildWhatsAppUrl(
    'Hello Ramesh Solar Energy, I visited your website and would like to know more about solar solutions.'
  );

  return (
    <footer className="bg-navy-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <BrandLogo variant="light" />
            <p className="mt-4 text-sm font-semibold text-solar-yellow-300">
              {BUSINESS_INFO.tagline}
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-400">
              Delivering reliable, affordable, and sustainable rooftop solar installations for homes,
              businesses, and industries across Kalyan, Mumbai, Thane, and Maharashtra.
            </p>
            <p className="mt-3 text-xs font-bold uppercase tracking-wider text-solar-green-500">
              {BUSINESS_INFO.secondaryTagline}
            </p>

            {/* WhatsApp & Social Links */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                title="Chat with Ramesh Solar Energy on WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-solar-green-600 text-white transition-transform hover:-translate-y-0.5 hover:bg-solar-green-500"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ramesh Solar Energy on Facebook"
                title="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-slate-200 transition-colors hover:bg-white/20 hover:text-white"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ramesh Solar Energy on Instagram"
                title="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-slate-200 transition-colors hover:bg-white/20 hover:text-white"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ramesh Solar Energy on LinkedIn"
                title="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-slate-200 transition-colors hover:bg-white/20 hover:text-white"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-400 transition-colors hover:text-solar-yellow-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Solar Services */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Solar Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SOLAR_SOLUTIONS.map((service) => (
                <li key={service.id}>
                  <a
                    href="#solutions"
                    className="text-slate-400 transition-colors hover:text-solar-yellow-300"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Contact Details
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-solar-green-500" />
                <div className="flex flex-wrap gap-x-2 gap-y-1">
                  <a
                    href={BUSINESS_INFO.phones[0].href}
                    className="font-medium text-slate-200 hover:text-solar-yellow-300"
                  >
                    {BUSINESS_INFO.phones[0].display}
                  </a>
                  <span className="text-slate-600">/</span>
                  <a
                    href={BUSINESS_INFO.phones[1].href}
                    className="font-medium text-slate-200 hover:text-solar-yellow-300"
                  >
                    {BUSINESS_INFO.phones[1].display}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-solar-yellow-400" />
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="break-all text-slate-300 hover:text-solar-yellow-300"
                >
                  {BUSINESS_INFO.email}
                </a>
              </li>

              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-solar-green-500" />
                <span className="text-xs leading-relaxed text-slate-400">
                  {BUSINESS_INFO.address}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-xs text-slate-400 sm:flex-row">
          <p>
            © {currentYear} {BUSINESS_INFO.name} ({BUSINESS_INFO.brandIdentity}). All rights reserved.
          </p>
          <p className="text-slate-500">Kalyan East, Mumbai, Maharashtra – 421306</p>
        </div>
      </div>
    </footer>
  );
};
