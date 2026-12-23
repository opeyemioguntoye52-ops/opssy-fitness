import { FormEvent, useEffect, useState } from 'react';
import { Check, MessageCircle, X } from 'lucide-react';
import {
  buildWhatsAppUrl,
  formatNaira,
  MembershipPlan,
  ScheduleClass,
  STUDIO_CONTACT,
} from '../data/studioData';
import { BillingCycle } from './MembershipsSection';

export type BookingIntent =
  | { kind: 'day-pass' }
  | { kind: 'class'; cls: ScheduleClass }
  | { kind: 'membership'; plan: MembershipPlan; cycle: BillingCycle };

interface BookingDrawerProps {
  intent: BookingIntent | null;
  onClose: () => void;
  onConfirmClass: (classId: string) => void;
}

export function BookingDrawer({ intent, onClose, onConfirmClass }: BookingDrawerProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    setError('');
    setConfirmed(false);
    setNote('');
  }, [intent]);

  useEffect(() => {
    if (!intent) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [intent, onClose]);

  if (!intent) return null;

  let heading = 'Book a Day Pass';
  let subline = '₦18,000 single visit · Credited in full if you join within 7 days.';
  let detailRows: { label: string; value: string }[] = [
    { label: 'Access', value: 'Open floor + 1 small-group class' },
    { label: 'Included', value: 'Locker, towel service & shower suite' },
  ];
  let whatsappSummary = `Day Pass request (₦18,000)`;

  if (intent.kind === 'class') {
    const isWaitlist = intent.cls.spotsLeft === 0;
    heading = isWaitlist ? 'Join Class Waitlist' : 'Reserve Class Spot';
    subline = `${intent.cls.name} · ${intent.cls.day} at ${intent.cls.time}`;
    detailRows = [
      { label: 'Coach', value: intent.cls.coach },
      { label: 'Zone', value: intent.cls.zone },
      { label: 'Duration', value: intent.cls.duration },
      {
        label: 'Availability',
        value: isWaitlist ? 'Full — standby list' : `${intent.cls.spotsLeft} spots left`,
      },
    ];
    whatsappSummary = `${isWaitlist ? 'Waitlist' : 'Class reservation'}: ${intent.cls.name} (${intent.cls.day} ${intent.cls.time})`;
  } else if (intent.kind === 'membership') {
    const monthlyEquivalent =
      intent.cycle === 'monthly'
        ? intent.plan.monthlyPrice
        : intent.plan.quarterlyPricePerMonth;
    heading = `Join ${intent.plan.name}`;
    subline =
      intent.cycle === 'quarterly'
        ? `${formatNaira(intent.plan.quarterlyTotal)} billed every 3 months (${formatNaira(monthlyEquivalent)}/mo)`
        : `${formatNaira(monthlyEquivalent)} / month · Cancel anytime`;
    detailRows = [
      { label: 'Plan', value: intent.plan.name },
      { label: 'Access Window', value: intent.plan.accessWindow },
      { label: 'Billing', value: intent.cycle === 'quarterly' ? 'Quarterly (-12%)' : 'Monthly' },
    ];
    whatsappSummary = `Membership inquiry: ${intent.plan.name} (${intent.cycle})`;
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const digits = phone.replace(/\D/g, '');
    if (trimmedName.length < 2) {
      setError('Enter your name to hold this booking.');
      return;
    }
    if (digits.length < 9) {
      setError('Enter a valid phone or WhatsApp number.');
      return;
    }
    setError('');
    setConfirmed(true);
    if (intent.kind === 'class' && intent.cls.spotsLeft > 0) {
      onConfirmClass(intent.cls.id);
    }
  };

  const whatsappUrl = buildWhatsAppUrl(
    `Hello ${STUDIO_CONTACT.name},\n${whatsappSummary}\nName: ${name.trim() || 'Guest'}\nPhone: ${phone.trim() || ''}${note.trim() ? `\nNote: ${note.trim()}` : ''}`
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={heading}
      className="fixed inset-0 z-50 flex justify-end"
    >
      {/* Backdrop */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close booking panel"
        className="absolute inset-0 bg-black/75 cursor-pointer"
      />

      {/* Drawer Panel */}
      <div className="relative z-10 w-full max-w-[460px] h-full overflow-y-auto bg-[#121212] border-l border-white/[0.1] p-6 sm:p-8 flex flex-col">
        <div className="flex items-start justify-between gap-4 pb-6 border-b border-white/[0.08]">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#E84F1A] mb-2">
              Iron &amp; Form Desk
            </p>
            <h2 className="font-display font-black uppercase text-[24px] text-white leading-tight">
              {heading}
            </h2>
            <p className="mt-1.5 text-[13.5px] text-[#A8A8A8]">{subline}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="w-10 h-10 shrink-0 inline-flex items-center justify-center border border-white/15 hover:border-white text-white rounded-[2px] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Summary Rows */}
        <dl className="py-5 border-b border-white/[0.08] space-y-2.5 text-[13.5px]">
          {detailRows.map((row) => (
            <div key={row.label} className="flex items-baseline justify-between gap-4">
              <dt className="text-[#8F8F8F]">{row.label}</dt>
              <dd className="text-right text-white font-medium">{row.value}</dd>
            </div>
          ))}
        </dl>

        {confirmed ? (
          <div className="pt-8 flex-1 flex flex-col">
            <div className="w-11 h-11 rounded-[2px] bg-[#E84F1A] text-white flex items-center justify-center mb-4">
              <Check className="w-6 h-6" aria-hidden="true" />
            </div>
            <h3 className="font-display font-extrabold uppercase text-[20px] text-white">
              {intent.kind === 'class' && intent.cls.spotsLeft === 0
                ? 'Added to Waitlist'
                : 'Spot Held'}
            </h3>
            <p className="mt-2 text-[14.5px] leading-[1.6] text-[#B0B0B0]">
              We’ve noted your booking for <span className="text-white">{name.trim()}</span>.
              Send the pre-filled message below to our WhatsApp desk for final confirmation and gate
              access details.
            </p>

            <div className="mt-7 space-y-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#E84F1A] hover:bg-[#CF4212] text-white font-display text-[13px] font-bold uppercase tracking-[0.08em] py-4 rounded-[2px] transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                Confirm via WhatsApp
              </a>
              <button
                type="button"
                onClick={onClose}
                className="w-full border border-white/20 hover:border-white text-white font-display text-[12px] font-bold uppercase tracking-[0.08em] py-3.5 rounded-[2px] transition-colors cursor-pointer"
              >
                Back to Studio Page
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="pt-6 space-y-5 flex-1 flex flex-col">
            <div>
              <label
                htmlFor="drawer-name"
                className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[#B8B8B8] mb-2"
              >
                Full Name
              </label>
              <input
                id="drawer-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="w-full bg-[#0C0C0C] border border-white/[0.15] focus:border-[#E84F1A] rounded-[2px] px-4 py-3 text-[14.5px] text-white placeholder:text-[#666666] outline-none transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="drawer-phone"
                className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[#B8B8B8] mb-2"
              >
                Phone / WhatsApp
              </label>
              <input
                id="drawer-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="0813 000 0000"
                className="w-full bg-[#0C0C0C] border border-white/[0.15] focus:border-[#E84F1A] rounded-[2px] px-4 py-3 text-[14.5px] font-mono text-white placeholder:text-[#666666] outline-none transition-colors tabular-nums"
              />
            </div>

            <div>
              <label
                htmlFor="drawer-note"
                className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[#B8B8B8] mb-2"
              >
                Training Note (Optional)
              </label>
              <textarea
                id="drawer-note"
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Injuries, preferred start date, or questions for a coach"
                className="w-full bg-[#0C0C0C] border border-white/[0.15] focus:border-[#E84F1A] rounded-[2px] px-4 py-3 text-[14px] text-white placeholder:text-[#666666] outline-none transition-colors resize-none"
              />
            </div>

            {error && (
              <p role="alert" className="text-[13px] text-[#E84F1A] font-medium">
                {error}
              </p>
            )}

            <div className="mt-auto pt-4 space-y-3">
              <button
                type="submit"
                className="w-full bg-[#E84F1A] hover:bg-[#CF4212] text-white font-display text-[13px] font-bold uppercase tracking-[0.08em] py-4 rounded-[2px] transition-colors cursor-pointer"
              >
                {intent.kind === 'class' && intent.cls.spotsLeft === 0
                  ? 'Join Waitlist'
                  : intent.kind === 'class'
                    ? 'Hold My Spot'
                    : 'Submit Request'}
              </button>
              <p className="text-center text-[12px] text-[#8F8F8F]">
                Questions? Call{' '}
                <a
                  href={`tel:${STUDIO_CONTACT.phoneRaw}`}
                  className="font-mono text-[#D4D4D4] hover:text-white tabular-nums"
                >
                  {STUDIO_CONTACT.phoneDisplay}
                </a>
              </p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
