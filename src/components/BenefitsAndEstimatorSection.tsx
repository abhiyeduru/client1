import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Building,
  Calculator,
  Coins,
  Home,
  Leaf,
  PiggyBank,
  Sun,
  TrendingDown,
} from 'lucide-react';
import { SOLAR_BENEFITS } from '../data/solarData';
import { SurveyPrefill, useRevealOnScroll } from '../utils/whatsapp';

interface BenefitsAndEstimatorSectionProps {
  onEstimateSurvey: (prefill: SurveyPrefill) => void;
}

const BENEFIT_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  'reduce-bills': TrendingDown,
  'abundant-energy': Sun,
  'affordable-investment': Coins,
  'property-value': Building,
  'eco-friendly': Leaf,
  'long-term-savings': PiggyBank,
};

export const BenefitsAndEstimatorSection: React.FC<BenefitsAndEstimatorSectionProps> = ({
  onEstimateSurvey,
}) => {
  const { ref, isVisible } = useRevealOnScroll();
  const [monthlyBill, setMonthlyBill] = useState(6000);
  const [segment, setSegment] = useState<'Residential' | 'Commercial' | 'Industrial'>('Residential');

  // Indicative sizing based on typical Maharashtra rooftop tariff & yield assumptions (1 kW ~ 120 units/mo)
  const estimate = useMemo(() => {
    const tariffPerUnit = segment === 'Residential' ? 9.5 : segment === 'Commercial' ? 12.5 : 10.5;
    const monthlyUnits = monthlyBill / tariffPerUnit;
    const rawKw = Math.max(1, Math.round(monthlyUnits / 120));
    const recommendedKw = rawKw;
    const roofAreaSqFt = recommendedKw * 90;
    const estAnnualSavings = Math.round(monthlyBill * 12 * 0.8);
    return {
      recommendedKw,
      roofAreaSqFt,
      estAnnualSavings,
    };
  }, [monthlyBill, segment]);

  return (
    <section id="benefits" className="relative overflow-hidden bg-white py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-16 h-80 w-80 rounded-full bg-solar-yellow-400/10 blur-3xl"
      />

      <div
        ref={ref}
        className={`reveal-section mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-solar-green-50 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-solar-green-700 ring-1 ring-solar-green-600/20">
            Benefits of Going Solar
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl lg:text-[2.75rem]">
            Smart Savings for Your Roof, Wallet & Planet
          </h2>
          <p className="mt-4 text-base text-slate-600 sm:text-lg">
            Discover why homeowners and businesses across Kalyan, Mumbai, and Maharashtra are switching
            to clean rooftop solar power.
          </p>
        </div>

        {/* 6 Benefit Cards */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SOLAR_BENEFITS.map((benefit) => {
            const Icon = BENEFIT_ICONS[benefit.id] ?? Sun;
            return (
              <div
                key={benefit.id}
                className="group relative rounded-3xl border border-slate-200/80 bg-gradient-to-b from-white to-slate-50/70 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-solar-green-500/40 hover:shadow-xl hover:shadow-navy-900/5"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-solar-green-600 to-solar-green-500 text-white shadow-md shadow-solar-green-600/20 transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="rounded-full bg-solar-yellow-100 px-3 py-1 text-xs font-bold text-navy-900">
                    {benefit.accent}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold text-navy-900">{benefit.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Interactive Indicative Solar Sizing & Savings Calculator */}
        <div className="mt-16 overflow-hidden rounded-3xl border border-navy-900/10 bg-gradient-to-br from-navy-900 via-navy-800 to-navy-950 p-6 text-white shadow-2xl sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-solar-yellow-300">
                <Calculator className="h-3.5 w-3.5" />
                Quick Solar Estimator
              </div>
              <h3 className="mt-3 font-display text-2xl font-extrabold sm:text-3xl">
                Estimate Your Recommended Solar Capacity
              </h3>
              <p className="mt-2 text-sm text-slate-300">
                Select your property type and average monthly electricity bill to preview an indicative
                solar sizing before our free rooftop survey.
              </p>

              {/* Segment Selector */}
              <div className="mt-6 flex flex-wrap gap-2">
                {(['Residential', 'Commercial', 'Industrial'] as const).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setSegment(type)}
                    className={`inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-all ${
                      segment === type
                        ? 'bg-solar-yellow-400 text-navy-950 shadow-md'
                        : 'bg-white/10 text-slate-200 hover:bg-white/20'
                    }`}
                  >
                    <Home className="h-4 w-4" />
                    {type}
                  </button>
                ))}
              </div>

              {/* Monthly Bill Slider */}
              <div className="mt-6">
                <div className="flex items-center justify-between text-sm">
                  <label htmlFor="bill-range" className="font-semibold text-slate-200">
                    Average Monthly Electricity Bill
                  </label>
                  <span className="font-display text-xl font-extrabold text-solar-yellow-300">
                    ₹{monthlyBill.toLocaleString('en-IN')} / mo
                  </span>
                </div>
                <input
                  id="bill-range"
                  type="range"
                  min={2000}
                  max={100000}
                  step={500}
                  value={monthlyBill}
                  onChange={(e) => setMonthlyBill(Number(e.target.value))}
                  className="mt-3 h-2.5 w-full cursor-pointer appearance-none rounded-lg bg-white/20 accent-solar-yellow-400"
                />
                <div className="mt-1.5 flex justify-between text-xs text-slate-400">
                  <span>₹2,000</span>
                  <span>₹25,000</span>
                  <span>₹50,000</span>
                  <span>₹1,00,000+</span>
                </div>
              </div>
            </div>

            {/* Output Panel */}
            <div className="rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur-md lg:col-span-5">
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl bg-navy-950/60 p-4">
                  <p className="text-xs font-medium text-slate-300">Indicative System</p>
                  <p className="mt-1 font-display text-2xl font-extrabold text-solar-yellow-300 sm:text-3xl">
                    {estimate.recommendedKw} kW
                  </p>
                </div>

                <div className="rounded-xl bg-navy-950/60 p-4">
                  <p className="text-xs font-medium text-slate-300">Roof Space Needed</p>
                  <p className="mt-1 font-display text-2xl font-extrabold text-white sm:text-3xl">
                    ~{estimate.roofAreaSqFt} <span className="text-sm font-semibold">sq ft</span>
                  </p>
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-solar-green-500/35 bg-solar-green-600/20 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-200">
                  Indicative Annual Bill Savings*
                </p>
                <p className="mt-1 font-display text-2xl font-extrabold text-white">
                  Up to ₹{estimate.estAnnualSavings.toLocaleString('en-IN')} / year
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  onEstimateSurvey({
                    serviceType: `${segment} Solar Solutions`,
                    monthlyBill,
                  })
                }
                className="mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-solar-yellow-400 px-5 py-3.5 text-sm font-bold text-navy-950 shadow-lg transition-all hover:bg-solar-yellow-300"
              >
                <span>Lock In With a Free Site Survey</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <p className="mt-3 text-[11px] leading-relaxed text-slate-300">
                *Indicative estimation only. Exact capacity & savings depend on roof shadow, DISCOM
                tariff slab, and site survey assessment.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
