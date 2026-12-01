import React, { useEffect, useState } from 'react';
import { Menu, Phone, SunMedium, X } from 'lucide-react';
import { BUSINESS_INFO, NAV_LINKS } from '../data/solarData';
import { BrandLogo } from './BrandLogo';
import { buildWhatsAppUrl } from '../utils/whatsapp';

interface NavbarProps {
  onOpenSurvey: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenSurvey }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState('#home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);

      const sectionIds = NAV_LINKS.map((item) => item.href.replace('#', ''));
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140) {
            setActiveHash(`#${sectionIds[i]}`);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const whatsappUrl = buildWhatsAppUrl(
    'Hello Ramesh Solar Energy, I would like to enquire about solar installation and a free site survey.'
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-slate-200/80 bg-white/95 py-2.5 shadow-sm backdrop-blur-md'
          : 'bg-gradient-to-b from-navy-950/85 via-navy-950/45 to-transparent py-4'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <BrandLogo variant={scrolled ? 'dark' : 'light'} />

        {/* Desktop Nav */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeHash === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                  scrolled
                    ? isActive
                      ? 'bg-solar-green-50 text-solar-green-700'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-navy-900'
                    : isActive
                      ? 'bg-white/15 text-solar-yellow-300'
                      : 'text-white/90 hover:bg-white/10 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={BUSINESS_INFO.phones[0].href}
            className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
              scrolled
                ? 'text-navy-900 hover:bg-slate-100'
                : 'text-white/95 hover:bg-white/10'
            }`}
            aria-label={`Call ${BUSINESS_INFO.phones[0].display}`}
          >
            <Phone className="h-4 w-4 text-solar-green-500" />
            <span>{BUSINESS_INFO.phones[0].display}</span>
          </a>

          <button
            type="button"
            onClick={onOpenSurvey}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-solar-yellow-400 px-4 py-2.5 text-sm font-bold text-navy-950 shadow-md shadow-solar-yellow-400/20 transition-all hover:-translate-y-0.5 hover:bg-solar-yellow-300 focus:outline-none focus:ring-2 focus:ring-solar-yellow-400 focus:ring-offset-2"
          >
            <SunMedium className="h-4 w-4" />
            <span>Free Site Survey</span>
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className={`inline-flex items-center justify-center rounded-xl p-2.5 transition-colors lg:hidden ${
            scrolled
              ? 'bg-slate-100 text-navy-900 hover:bg-slate-200'
              : 'bg-white/15 text-white backdrop-blur-sm hover:bg-white/25'
          }`}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 pb-6 pt-4 shadow-xl lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-4 py-3 text-base font-semibold text-navy-900 transition-colors hover:bg-solar-green-50 hover:text-solar-green-700"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 grid gap-2.5 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenSurvey();
              }}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-solar-yellow-400 px-4 py-3 text-sm font-bold text-navy-950 shadow-sm"
            >
              <SunMedium className="h-4 w-4" />
              Get a Free Site Survey
            </button>

            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={BUSINESS_INFO.phones[0].href}
                className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-semibold text-navy-900"
              >
                <Phone className="h-4 w-4 text-solar-green-600" />
                {BUSINESS_INFO.phones[0].display}
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl bg-solar-green-600 px-3 py-2.5 text-sm font-semibold text-white"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
