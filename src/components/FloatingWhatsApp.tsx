import React, { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export const FloatingWhatsApp: React.FC = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 520);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const whatsappUrl = buildWhatsAppUrl(
    'Hello Ramesh Solar Energy, I would like to request a Free Site Survey & solar quote.'
  );

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {showBackToTop && (
        <a
          href="#home"
          aria-label="Back to top"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-navy-900 shadow-lg backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:bg-navy-900 hover:text-white"
        >
          <ArrowUp className="h-4 w-4" />
        </a>
      )}

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Enquire on WhatsApp"
        className="group relative flex items-center gap-2.5 rounded-full bg-solar-green-600 px-4 py-3 text-white shadow-xl shadow-solar-green-700/30 transition-all hover:-translate-y-0.5 hover:bg-solar-green-700"
      >
        <span
          aria-hidden="true"
          className="animate-pulse-ring absolute inset-0 rounded-full bg-solar-green-500"
        />
        <MessageCircle className="relative h-6 w-6 shrink-0" />
        <span className="relative hidden text-sm font-bold sm:inline">WhatsApp Enquiry</span>
      </a>
    </div>
  );
};
