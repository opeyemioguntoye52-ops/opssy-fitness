import { useState } from 'react';
import { Check } from 'lucide-react';
import { formatNaira, MEMBERSHIP_PLANS, MembershipPlan } from '../data/studioData';

export type BillingCycle = 'monthly' | 'quarterly';

interface MembershipsSectionProps {
  onSelectPlan: (plan: MembershipPlan, cycle: BillingCycle) => void;
}

export function MembershipsSection({ onSelectPlan }: MembershipsSectionProps) {
  const [billing, setBilling] = useState<BillingCycle>('monthly');

  return (
    <section id="memberships" className="bg-[#0C0C0C] py-20 lg:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        {/* Header + Billing Toggle */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 lg:mb-14">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#E84F1A] mb-3">
              Memberships
            </p>
            <h2 className="font-display font-black uppercase text-white text-[clamp(2rem,3.5vw,3rem)] leading-[1.03] tracking-[-0.02em] max-w-[15ch] [text-wrap:balance]">
              Transparent Rates. No Joining Fees.
            </h2>
          </div>

          <div
            role="group"
            aria-label="Select billing frequency"
            className="inline-flex self-start lg:self-auto bg-[#141414] border border-white/[0.1] p-1 rounded-[2px]"
          >
            <button
              type="button"
              aria-pressed={billing === 'monthly'}
              onClick={() => setBilling('monthly')}
              className={`whitespace-nowrap px-4 py-2 font-display text-[12px] font-bold uppercase tracking-[0.06em] rounded-[2px] transition-colors cursor-pointer ${
                billing === 'monthly'
                  ? 'bg-white text-[#0C0C0C]'
                  : 'text-[#A8A8A8] hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              aria-pressed={billing === 'quarterly'}
              onClick={() => setBilling('quarterly')}
              className={`whitespace-nowrap px-4 py-2 font-display text-[12px] font-bold uppercase tracking-[0.06em] rounded-[2px] transition-colors cursor-pointer ${
                billing === 'quarterly'
                  ? 'bg-[#E84F1A] text-white'
                  : 'text-[#A8A8A8] hover:text-white'
              }`}
            >
              Quarterly · Save 12%
            </button>
          </div>
        </div>

        {/* 3-Column Comparison */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
          {MEMBERSHIP_PLANS.map((plan) => {
            const displayPrice =
              billing === 'monthly' ? plan.monthlyPrice : plan.quarterlyPricePerMonth;

            return (
              <article
                key={plan.id}
                className={`flex flex-col p-7 sm:p-8 rounded-[2px] border ${
                  plan.featured
                    ? 'bg-[#171717] border-[#E84F1A]/70'
                    : 'bg-[#141414] border-white/[0.08]'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display font-black uppercase text-[21px] text-white tracking-[-0.01em]">
                      {plan.name}
                    </h3>
                    <p className="mt-1 text-[13.5px] text-[#A0A0A0]">{plan.audience}</p>
                  </div>
                  {plan.featured && (
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#E84F1A] shrink-0 mt-1">
                      Most Chosen
                    </span>
                  )}
                </div>

                {/* Price Block */}
                <div className="mt-7 pb-6 border-b border-white/[0.08]">
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-[32px] sm:text-[36px] font-semibold text-white tracking-tight tabular-nums">
                      {formatNaira(displayPrice)}
                    </span>
                    <span className="text-[13px] text-[#9A9A9A]">/ month</span>
                  </div>
                  <p className="mt-1.5 font-mono text-[12px] text-[#8F8F8F] tabular-nums">
                    {billing === 'quarterly'
                      ? `${formatNaira(plan.quarterlyTotal)} billed every 3 months`
                      : 'Billed month-to-month · Cancel anytime'}
                  </p>
                  <p className="mt-3 text-[13px] text-[#C8C8C8]">{plan.accessWindow}</p>
                </div>

                {/* Included items */}
                <ul className="mt-6 space-y-3 mb-7">
                  {plan.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-[14px] text-[#D4D4D4] leading-snug"
                    >
                      <Check
                        className="w-4 h-4 text-[#E84F1A] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {/* Policy Note */}
                <p className="mt-auto mb-6 pt-4 border-t border-white/[0.07] text-[12.5px] leading-[1.55] text-[#969696]">
                  Policy: {plan.policyNote}
                </p>

                <button
                  type="button"
                  onClick={() => onSelectPlan(plan, billing)}
                  className={`w-full py-3.5 font-display text-[12px] font-bold uppercase tracking-[0.08em] rounded-[2px] transition-colors cursor-pointer ${
                    plan.featured
                      ? 'bg-[#E84F1A] hover:bg-[#CF4212] text-white'
                      : 'bg-white hover:bg-[#E5E5E5] text-[#0C0C0C]'
                  }`}
                >
                  Select {plan.name}
                </button>
              </article>
            );
          })}
        </div>

        {/* Single-line day pass & corporate note */}
        <div className="mt-8 pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[13.5px] text-[#A0A0A0]">
          <p>
            Single visit day pass:{' '}
            <span className="font-mono text-white tabular-nums">₦18,000</span> (credited in full
            if you join within 7 days).
          </p>
          <p>
            All plans include towels, filtered water, private showers, and uninterrupted backup
            power.
          </p>
        </div>
      </div>
    </section>
  );
}
