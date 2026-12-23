import { FormEvent, useState } from 'react';
import { Check, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppUrl, STUDIO_CONTACT } from '../data/studioData';

const TIME_SLOTS = ['Morning (06:00 – 10:00)', 'Evening (17:00 – 20:30)', 'Weekend'] as const;
const GOALS = ['Strength', 'Fat Loss', 'Mobility', 'General Fitness'] as const;

type TimeSlot = (typeof TIME_SLOTS)[number];
type Goal = (typeof GOALS)[number];

interface SubmittedTrial {
  name: string;
  phone: string;
  timeSlot: TimeSlot;
  goal: Goal;
}

export function TrialSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [timeSlot, setTimeSlot] = useState<TimeSlot>('Morning (06:00 – 10:00)');
  const [goal, setGoal] = useState<Goal>('Strength');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<SubmittedTrial | null>(null);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();

    if (trimmedName.length < 2) {
      setError('Enter your full name so the front desk can check you in.');
      return;
    }

    const digitsOnly = trimmedPhone.replace(/\D/g, '');
    if (digitsOnly.length < 9) {
      setError('Enter a valid phone or WhatsApp number (at least 9 digits).');
      return;
    }

    setError('');
    setSubmitted({ name: trimmedName, phone: trimmedPhone, timeSlot, goal });
  };

  const whatsappMessage = submitted
    ? `Hello ${STUDIO_CONTACT.name}, I just requested a Trial Pass & Studio Tour.\n\nName: ${submitted.name}\nPhone: ${submitted.phone}\nPreferred Slot: ${submitted.timeSlot}\nGoal: ${submitted.goal}`
    : '';

  return (
    <section
      id="trial"
      className="bg-[#0C0C0C] border-t border-white/[0.08] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Info Column */}
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#E84F1A] mb-3">
              Trial Pass &amp; Studio Tour
            </p>
            <h2 className="font-display font-black uppercase text-white text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.03] tracking-[-0.02em] [text-wrap:balance]">
              Walk In. Train Once. Decide After.
            </h2>
            <p className="mt-5 text-[15px] leading-[1.65] text-[#A8A8A8] max-w-[44ch]">
              Try one coached small-group session or an open-floor lift with a quick facility walk-through.
              We confirm your exact arrival slot over WhatsApp within 30 minutes during desk hours.
            </p>

            {/* Location & Direct Desk Links */}
            <div className="mt-9 pt-8 border-t border-white/[0.09] space-y-5">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#E84F1A] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="text-[14.5px] font-medium text-white">{STUDIO_CONTACT.address}</p>
                  <p className="mt-0.5 text-[13px] text-[#9A9A9A]">{STUDIO_CONTACT.landmark}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-x-6 gap-y-3 pt-1">
                <a
                  href={`tel:${STUDIO_CONTACT.phoneRaw}`}
                  className="inline-flex items-center gap-2 text-[14px] font-mono text-[#D4D4D4] hover:text-white transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#E84F1A]" aria-hidden="true" />
                  {STUDIO_CONTACT.phoneDisplay}
                </a>
                <a
                  href={`mailto:${STUDIO_CONTACT.email}`}
                  className="inline-flex items-center gap-2 text-[14px] text-[#D4D4D4] hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#E84F1A]" aria-hidden="true" />
                  {STUDIO_CONTACT.email}
                </a>
              </div>
            </div>

            {/* Hours Table */}
            <div className="mt-8 pt-6 border-t border-white/[0.09]">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8F8F8F] mb-3">
                Opening Hours
              </p>
              <dl className="space-y-2 max-w-[340px]">
                {STUDIO_CONTACT.hours.map((row) => (
                  <div key={row.days} className="flex items-center justify-between text-[14px]">
                    <dt className="text-[#B5B5B5]">{row.days}</dt>
                    <dd className="font-mono text-white tabular-nums">{row.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7">
            <div className="bg-[#141414] border border-white/[0.09] rounded-[2px] p-6 sm:p-9 lg:p-10">
              {submitted ? (
                <div className="py-4">
                  <div className="w-11 h-11 rounded-[2px] bg-[#E84F1A] text-white flex items-center justify-center mb-5">
                    <Check className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-display font-black uppercase text-[24px] text-white tracking-[-0.01em]">
                    Trial Request Logged
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.6] text-[#B0B0B0] max-w-[48ch]">
                    Thanks, <span className="text-white font-medium">{submitted.name}</span>. Our
                    front desk has your request for{' '}
                    <span className="text-white font-medium">{submitted.timeSlot}</span> focusing on{' '}
                    <span className="text-white font-medium">{submitted.goal}</span>. Tap below to
                    send it straight to our WhatsApp desk for instant time confirmation.
                  </p>

                  <dl className="mt-6 py-5 border-y border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13.5px]">
                    <div>
                      <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#8F8F8F]">
                        Phone / WhatsApp
                      </dt>
                      <dd className="mt-1 font-mono text-white tabular-nums">{submitted.phone}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#8F8F8F]">
                        Preferred Window
                      </dt>
                      <dd className="mt-1 text-white">{submitted.timeSlot}</dd>
                    </div>
                  </dl>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <a
                      href={buildWhatsAppUrl(whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#E84F1A] hover:bg-[#CF4212] text-white font-display text-[13px] font-bold uppercase tracking-[0.08em] px-6 py-3.5 rounded-[2px] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      Confirm on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(null);
                        setName('');
                        setPhone('');
                      }}
                      className="inline-flex items-center border border-white/20 hover:border-white text-white font-display text-[12px] font-bold uppercase tracking-[0.08em] px-5 py-3.5 rounded-[2px] transition-colors cursor-pointer"
                    >
                      Submit Another Request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="pb-4 border-b border-white/[0.08]">
                    <h3 className="font-display font-extrabold uppercase text-[20px] text-white tracking-[-0.01em]">
                      Request a Trial Session
                    </h3>
                    <p className="mt-1 text-[13.5px] text-[#9A9A9A]">
                      No payment collected online. Pay only if you stay after your visit.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="trial-name"
                        className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[#B8B8B8] mb-2"
                      >
                        Full Name
                      </label>
                      <input
                        id="trial-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Damilola Okafor"
                        required
                        className="w-full bg-[#0C0C0C] border border-white/[0.15] focus:border-[#E84F1A] rounded-[2px] px-4 py-3 text-[14.5px] text-white placeholder:text-[#666666] outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="trial-phone"
                        className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[#B8B8B8] mb-2"
                      >
                        Phone / WhatsApp
                      </label>
                      <input
                        id="trial-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. 0813 000 0000"
                        required
                        className="w-full bg-[#0C0C0C] border border-white/[0.15] focus:border-[#E84F1A] rounded-[2px] px-4 py-3 text-[14.5px] font-mono text-white placeholder:text-[#666666] outline-none transition-colors tabular-nums"
                      />
                    </div>
                  </div>

                  {/* Preferred Time Slot */}
                  <fieldset>
                    <legend className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#B8B8B8] mb-2.5">
                      Preferred Time Slot
                    </legend>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {TIME_SLOTS.map((slot) => {
                        const active = timeSlot === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setTimeSlot(slot)}
                            className={`px-3 py-3 text-[12.5px] font-medium rounded-[2px] border transition-colors cursor-pointer ${
                              active
                                ? 'bg-white border-white text-[#0C0C0C] font-bold'
                                : 'bg-[#0C0C0C] border-white/[0.14] text-[#C8C8C8] hover:border-white/35'
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  {/* Primary Goal */}
                  <fieldset>
                    <legend className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#B8B8B8] mb-2.5">
                      Training Goal
                    </legend>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {GOALS.map((item) => {
                        const active = goal === item;
                        return (
                          <button
                            key={item}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setGoal(item)}
                            className={`px-3 py-3 text-[12.5px] font-medium rounded-[2px] border transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#E84F1A] border-[#E84F1A] text-white font-bold'
                                : 'bg-[#0C0C0C] border-white/[0.14] text-[#C8C8C8] hover:border-white/35'
                            }`}
                          >
                            {item}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  {error && (
                    <p role="alert" className="text-[13px] text-[#E84F1A] font-medium">
                      {error}
                    </p>
                  )}

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center bg-[#E84F1A] hover:bg-[#CF4212] text-white font-display text-[13px] font-bold uppercase tracking-[0.08em] px-8 py-4 rounded-[2px] transition-colors cursor-pointer"
                    >
                      Book Trial &amp; Tour
                    </button>
                    <p className="text-[12.5px] text-[#8F8F8F]">
                      Direct response via{' '}
                      <span className="font-mono text-[#D0D0D0] tabular-nums">
                        {STUDIO_CONTACT.phoneDisplay}
                      </span>
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
