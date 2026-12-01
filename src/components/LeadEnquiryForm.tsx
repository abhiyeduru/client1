import React, { useEffect, useState } from 'react';
import { CheckCircle2, Mail, MessageCircle, Send } from 'lucide-react';
import { SOLAR_SOLUTIONS } from '../data/solarData';
import { buildMailtoUrl, buildWhatsAppUrl, SurveyPrefill } from '../utils/whatsapp';

interface LeadEnquiryFormProps {
  mode?: 'survey' | 'contact';
  prefill?: SurveyPrefill;
  compact?: boolean;
  onSubmitted?: () => void;
}

export const LeadEnquiryForm: React.FC<LeadEnquiryFormProps> = ({
  mode = 'contact',
  prefill,
  compact = false,
}) => {
  const [enquiryMode, setEnquiryMode] = useState<'Free Site Survey' | 'General Enquiry'>(
    mode === 'survey' ? 'Free Site Survey' : 'General Enquiry'
  );
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [cityArea, setCityArea] = useState('Kalyan East');
  const [serviceType, setServiceType] = useState(
    prefill?.serviceType || SOLAR_SOLUTIONS[0].title
  );
  const [monthlyBill, setMonthlyBill] = useState(
    prefill?.monthlyBill ? String(prefill.monthlyBill) : ''
  );
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefill?.serviceType) {
      setServiceType(prefill.serviceType);
      setEnquiryMode('Free Site Survey');
    }
    if (prefill?.monthlyBill) {
      setMonthlyBill(String(prefill.monthlyBill));
    }
  }, [prefill]);

  const buildLeadText = () => {
    const lines = [
      `Hello Ramesh Solar Energy (Bright Future Solar),`,
      `Request Type: ${enquiryMode}`,
      `Name: ${fullName.trim()}`,
      `Phone: ${phone.trim()}`,
      `Location: ${cityArea.trim() || 'Kalyan / Mumbai'}`,
      `Solar Solution: ${serviceType}`,
    ];
    if (monthlyBill.trim()) {
      lines.push(`Approx. Monthly Electricity Bill: ₹${monthlyBill.trim()}`);
    }
    if (message.trim()) {
      lines.push(`Notes: ${message.trim()}`);
    }
    return lines.join('\n');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedDigits = phone.replace(/\D/g, '');
    if (fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (cleanedDigits.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setFullName('');
    setPhone('');
    setMessage('');
  };

  if (submitted) {
    const whatsappHref = buildWhatsAppUrl(buildLeadText());
    const emailHref = buildMailtoUrl(
      `${enquiryMode} — ${fullName.trim()} (${serviceType})`,
      buildLeadText()
    );

    return (
      <div className="rounded-2xl border border-solar-green-500/30 bg-solar-green-50 p-6 text-center sm:p-8">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-solar-green-600 text-white shadow-md">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h3 className="mt-4 font-display text-2xl font-bold text-navy-900">
          Thank You, {fullName.trim()}!
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
          Your <strong>{enquiryMode}</strong> details for <strong>{serviceType}</strong> are ready.
          Send them directly to our Kalyan East engineering desk via WhatsApp or Email for instant
          confirmation.
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-solar-green-600 px-6 py-3.5 text-sm font-bold text-white shadow-md transition-colors hover:bg-solar-green-700"
          >
            <MessageCircle className="h-5 w-5" />
            Send Instantly on WhatsApp
          </a>

          <a
            href={emailHref}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-navy-900/20 bg-white px-6 py-3.5 text-sm font-bold text-navy-900 transition-colors hover:bg-slate-100"
          >
            <Mail className="h-5 w-5 text-navy-900" />
            Send via Email
          </a>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="mt-5 cursor-pointer text-xs font-semibold text-slate-500 underline underline-offset-4 hover:text-navy-900"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {/* Mode Switcher */}
      <div className="grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1">
        {(['Free Site Survey', 'General Enquiry'] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setEnquiryMode(tab)}
            className={`cursor-pointer rounded-lg py-2.5 text-xs font-bold transition-all sm:text-sm ${
              enquiryMode === tab
                ? 'bg-navy-900 text-white shadow-sm'
                : 'text-slate-600 hover:text-navy-900'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-medium text-red-700"
        >
          {error}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`name-${compact ? 'modal' : 'page'}`} className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600">
            Full Name *
          </label>
          <input
            id={`name-${compact ? 'modal' : 'page'}`}
            type="text"
            required
            placeholder="e.g., Rajesh Patil"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-navy-900 outline-none transition-all placeholder:text-slate-400 focus:border-solar-green-600 focus:bg-white focus:ring-2 focus:ring-solar-green-500/20"
          />
        </div>

        <div>
          <label htmlFor={`phone-${compact ? 'modal' : 'page'}`} className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600">
            Phone / WhatsApp Number *
          </label>
          <input
            id={`phone-${compact ? 'modal' : 'page'}`}
            type="tel"
            required
            placeholder="10-digit mobile number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-navy-900 outline-none transition-all placeholder:text-slate-400 focus:border-solar-green-600 focus:bg-white focus:ring-2 focus:ring-solar-green-500/20"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`service-${compact ? 'modal' : 'page'}`} className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600">
            Solar Solution
          </label>
          <select
            id={`service-${compact ? 'modal' : 'page'}`}
            value={serviceType}
            onChange={(e) => setServiceType(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm font-medium text-navy-900 outline-none transition-all focus:border-solar-green-600 focus:bg-white focus:ring-2 focus:ring-solar-green-500/20"
          >
            {SOLAR_SOLUTIONS.map((sol) => (
              <option key={sol.id} value={sol.title}>
                {sol.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={`bill-${compact ? 'modal' : 'page'}`} className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600">
            Monthly Bill (₹ approx.)
          </label>
          <input
            id={`bill-${compact ? 'modal' : 'page'}`}
            type="number"
            min={0}
            placeholder="e.g., 5000"
            value={monthlyBill}
            onChange={(e) => setMonthlyBill(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-navy-900 outline-none transition-all placeholder:text-slate-400 focus:border-solar-green-600 focus:bg-white focus:ring-2 focus:ring-solar-green-500/20"
          />
        </div>
      </div>

      <div>
        <label htmlFor={`area-${compact ? 'modal' : 'page'}`} className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600">
          Property Location / Area
        </label>
        <input
          id={`area-${compact ? 'modal' : 'page'}`}
          type="text"
          placeholder="e.g., Kalyan East, Dombivli, Thane, Navi Mumbai"
          value={cityArea}
          onChange={(e) => setCityArea(e.target.value)}
          className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-navy-900 outline-none transition-all placeholder:text-slate-400 focus:border-solar-green-600 focus:bg-white focus:ring-2 focus:ring-solar-green-500/20"
        />
      </div>

      {!compact && (
        <div>
          <label htmlFor="message-page" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600">
            Roof Details or Questions (Optional)
          </label>
          <textarea
            id="message-page"
            rows={3}
            placeholder="Share your roof type (RCC terrace / tin shed), preferred callback time, or questions..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-navy-900 outline-none transition-all placeholder:text-slate-400 focus:border-solar-green-600 focus:bg-white focus:ring-2 focus:ring-solar-green-500/20"
          />
        </div>
      )}

      <button
        type="submit"
        className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-solar-green-600 to-solar-green-500 px-6 py-4 text-sm font-extrabold uppercase tracking-wide text-white shadow-lg shadow-solar-green-600/20 transition-all hover:brightness-105"
      >
        <Send className="h-4 w-4" />
        <span>
          {enquiryMode === 'Free Site Survey'
            ? 'Request a Free Site Survey'
            : 'Submit Solar Enquiry'}
        </span>
      </button>
    </form>
  );
};
