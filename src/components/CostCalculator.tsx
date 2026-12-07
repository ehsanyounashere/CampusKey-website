import React, { useState } from 'react';
import { DestinationId } from '../types';
import { Calculator, ArrowRight, ShieldCheck } from 'lucide-react';

interface CostEstimatorProps {
  onOpenBooking: () => void;
}

export const CostCalculator: React.FC<CostEstimatorProps> = ({ onOpenBooking }) => {
  const [selectedCountry, setSelectedCountry] = useState<DestinationId>('uk');
  const [degreeLevel, setDegreeLevel] = useState<'bachelor' | 'master'>('master');
  const [scholarshipPercent, setScholarshipPercent] = useState<number>(20);

  // Conversion rates (approx benchmark PKR values for planning)
  const rates: Record<DestinationId, { currency: string; symbol: string; pkrRate: number; avgTuition: number; livingCost: number; visaFundsReq: string }> = {
    uk: {
      currency: 'GBP',
      symbol: '£',
      pkrRate: 360,
      avgTuition: 15500,
      livingCost: 10200, // 9 months standard
      visaFundsReq: '£9,207 (Outside London) / £12,006 (London) for 28 consecutive days'
    },
    usa: {
      currency: 'USD',
      symbol: '$',
      pkrRate: 280,
      avgTuition: 24000,
      livingCost: 14000,
      visaFundsReq: 'Full Year 1 I-20 Total ($38,000 – $42,000) liquid funds in bank'
    },
    australia: {
      currency: 'AUD',
      symbol: 'AUD $',
      pkrRate: 185,
      avgTuition: 28000,
      livingCost: 24505, // Official DHA benchmark
      visaFundsReq: 'AUD $24,505 + 1st year remaining tuition + OSHC + travel'
    },
    europe: {
      currency: 'EUR',
      symbol: '€',
      pkrRate: 305,
      avgTuition: 1500, // Many public German unis are €0 to ~€300/semester
      livingCost: 11904, // Official German blocked account standard (€992/mo)
      visaFundsReq: '€11,904 in a German Blocked Account (Expatrio / Fintiba)'
    }
  };

  const current = rates[selectedCountry];
  const netTuitionForeign = Math.round(current.avgTuition * (1 - scholarshipPercent / 100));
  const totalYearOneForeign = netTuitionForeign + current.livingCost;
  const totalYearOnePKR = (totalYearOneForeign * current.pkrRate) / 100000; // in Lakhs PKR

  return (
    <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl p-6 sm:p-8 shadow-xl">
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-accent)] mb-2">
        <Calculator className="w-4 h-4" />
        <span>Financial & Budget Transparency</span>
      </div>
      <h3 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)] tracking-tight">
        Tuition, Living Costs & Visa Bank Statement Estimator
      </h3>
      <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-1 max-w-2xl">
        Estimate your first-year investment in both international currency and Pakistani Rupees (PKR) with estimated scholarship deductions.
      </p>

      {/* Country selection tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-6">
        {[
          { id: 'uk' as DestinationId, label: 'United Kingdom', flag: '🇬🇧' },
          { id: 'usa' as DestinationId, label: 'United States', flag: '🇺🇸' },
          { id: 'australia' as DestinationId, label: 'Australia', flag: '🇦🇺' },
          { id: 'europe' as DestinationId, label: 'Germany / Europe', flag: '🇪🇺' }
        ].map((c) => (
          <button
            key={c.id}
            onClick={() => setSelectedCountry(c.id)}
            className={`p-3 rounded-xl border text-left text-xs font-semibold transition-all ${
              selectedCountry === c.id
                ? 'border-[#E3610B] bg-[#E3610B]/12 text-[var(--text-primary)]'
                : 'border-[var(--border-subtle)] bg-[var(--bg-input)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
          >
            <div className="text-lg">{c.flag}</div>
            <div className="mt-1">{c.label}</div>
          </button>
        ))}
      </div>

      {/* Interactive Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 p-4 bg-[var(--bg-input)] rounded-xl border border-[var(--border-subtle)]">
        <div>
          <label className="block text-xs font-medium text-[var(--text-secondary)] mb-2">
            Degree Level
          </label>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => setDegreeLevel('master')}
              className={`py-2 px-3 text-xs font-medium rounded-lg border transition-colors ${
                degreeLevel === 'master'
                  ? 'border-[#E3610B] bg-[#671A7C] text-[#FFF6E8]'
                  : 'border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              Master’s Degree (1–2 Yrs)
            </button>
            <button
              onClick={() => setDegreeLevel('bachelor')}
              className={`py-2 px-3 text-xs font-medium rounded-lg border transition-colors ${
                degreeLevel === 'bachelor'
                  ? 'border-[#E3610B] bg-[#671A7C] text-[#FFF6E8]'
                  : 'border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              Bachelor’s Degree (3–4 Yrs)
            </button>
          </div>
        </div>

        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="text-xs font-medium text-[var(--text-secondary)]">
              Estimated Scholarship Award
            </label>
            <span className="text-xs font-bold text-[var(--text-accent)]">{scholarshipPercent}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="50"
            step="5"
            value={scholarshipPercent}
            onChange={(e) => setScholarshipPercent(Number(e.target.value))}
            className="w-full accent-[#E3610B] bg-[var(--bg-subtle)] rounded-lg h-2 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-[var(--text-muted)] mt-1">
            <span>0% (Standard Fee)</span>
            <span>25% (Merit Grant)</span>
            <span>50% (High Achiever)</span>
          </div>
        </div>
      </div>

      {/* Breakdown Display */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        <div className="p-4 bg-[var(--bg-input)] border border-[var(--border-subtle)] rounded-xl space-y-1">
          <div className="text-xs text-[var(--text-muted)] font-medium">Net Tuition (After Award)</div>
          <div className="text-lg font-bold text-[var(--text-primary)] font-mono tabular-nums">
            {current.symbol}{netTuitionForeign.toLocaleString()}
          </div>
          <div className="text-xs text-[var(--text-muted)]">
            ≈ PKR {Math.round((netTuitionForeign * current.pkrRate) / 100000)} Lakhs
          </div>
        </div>

        <div className="p-4 bg-[var(--bg-input)] border border-[var(--border-subtle)] rounded-xl space-y-1">
          <div className="text-xs text-[var(--text-muted)] font-medium">Estimated 1st Year Living Cost</div>
          <div className="text-lg font-bold text-[var(--text-primary)] font-mono tabular-nums">
            {current.symbol}{current.livingCost.toLocaleString()}
          </div>
          <div className="text-xs text-[var(--text-muted)]">
            ≈ PKR {Math.round((current.livingCost * current.pkrRate) / 100000)} Lakhs
          </div>
        </div>

        <div className="p-4 border border-[#F89D12]/50 rounded-xl space-y-1" style={{ background: 'var(--card-highlight-bg)' }}>
          <div className="text-xs text-[var(--text-accent)] font-semibold">Total Year 1 Investment</div>
          <div className="text-xl font-extrabold text-[var(--text-primary)] font-mono tabular-nums">
            {current.symbol}{totalYearOneForeign.toLocaleString()}
          </div>
          <div className="text-xs text-[var(--text-accent)] font-medium">
            ≈ PKR {Math.round(totalYearOnePKR)} Lakhs
          </div>
        </div>
      </div>

      {/* Official Visa Bank Statement Requirement Note */}
      <div className="mt-4 p-4 bg-[var(--bg-subtle)] border border-[var(--border-subtle)] rounded-xl flex items-start gap-3 text-xs text-[var(--text-secondary)]">
        <ShieldCheck className="w-4 h-4 text-[var(--text-emerald)] shrink-0 mt-0.5" />
        <div className="leading-relaxed">
          <span className="font-semibold text-[var(--text-primary)]">Official Visa Proof of Funds Requirement: </span>
          <span>{current.visaFundsReq}. </span>
          <span className="text-[var(--text-muted)]">CampusKey assists with verified bank statements, acceptable source of funds affidavits, and loan guidance.</span>
        </div>
      </div>

      <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
        <p className="text-xs text-[var(--text-muted)]">
          *Estimates based on current exchange rates and standard public university fees.
        </p>
        <button
          onClick={onOpenBooking}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--text-accent)] hover:text-[var(--text-accent-hover)]"
        >
          <span>Get Exact Fee Quote & Scholarship Evaluation</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
