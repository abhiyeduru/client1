import React, { useEffect } from 'react';
import { SunMedium, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/solarData';
import { SurveyPrefill } from '../utils/whatsapp';
import { LeadEnquiryForm } from './LeadEnquiryForm';

interface SurveyModalProps {
  isOpen: boolean;
  onClose: () => void;
  prefill?: SurveyPrefill;
}

export const SurveyModal: React.FC<SurveyModalProps> = ({ isOpen, onClose, prefill }) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEsc);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="survey-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-navy-950/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative my-8 w-full max-w-xl overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-slate-200 animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-gradient-to-r from-navy-900 via-navy-800 to-solar-green-700 px-6 py-5 text-white">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-solar-yellow-300">
                <SunMedium className="h-4 w-4" />
                {BUSINESS_INFO.name} • {BUSINESS_INFO.brandIdentity}
              </span>
              <h2 id="survey-modal-title" className="mt-1 font-display text-2xl font-extrabold">
                Book Your Free Site Survey
              </h2>
              <p className="mt-1 text-xs text-slate-200 sm:text-sm">
                Get an expert rooftop assessment & custom solar savings quote in Kalyan, Mumbai &
                Maharashtra.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="cursor-pointer rounded-xl bg-white/10 p-2 text-white transition-colors hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="p-6">
          <LeadEnquiryForm mode="survey" prefill={prefill} compact />
        </div>
      </div>
    </div>
  );
};
