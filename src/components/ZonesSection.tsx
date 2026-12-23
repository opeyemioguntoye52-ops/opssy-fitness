import { ArrowUpRight, Check, Play } from 'lucide-react';
import {
  ClassCategory,
  STUDIO_STANDARDS,
  TRAINING_ZONES,
  TrainingZone,
} from '../data/studioData';

interface ZonesSectionProps {
  onSelectCategory: (category: ClassCategory) => void;
  onOpenTour: (slideIndex?: number) => void;
}

export function ZonesSection({ onSelectCategory, onOpenTour }: ZonesSectionProps) {
  const handleZoneAction = (zone: TrainingZone) => {
    onSelectCategory(zone.categoryFilter);
    const scheduleEl = document.getElementById('schedule');
    if (scheduleEl) {
      scheduleEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Studio Standards Band — mirrors KINETIX centered strip cleanly */}
      <div className="bg-[#0F0F0F] border-b border-white/[0.08]">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 py-10">
          <p className="text-center font-display text-[12px] font-bold uppercase tracking-[0.2em] text-[#B8B8B8] mb-5">
            Built for Serious Daily Training
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {STUDIO_STANDARDS.map((item, idx) => (
              <div key={item} className="flex items-center gap-8">
                <span className="font-mono text-[12px] uppercase tracking-[0.08em] text-[#8F8F8F] whitespace-nowrap">
                  {item}
                </span>
                {idx < STUDIO_STANDARDS.length - 1 && (
                  <span aria-hidden="true" className="hidden md:inline-block w-1 h-1 bg-[#E84F1A]" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Training Zones Grid — directly mirroring reference editorial cards */}
      <section id="zones" className="bg-[#0C0C0C] py-20 lg:py-28">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
          {/* Split section header matching reference */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-12 lg:mb-14">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#E84F1A] mb-3">
                Training Zones
              </p>
              <h2 className="font-display font-black uppercase text-white text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.03] tracking-[-0.02em] max-w-[16ch] [text-wrap:balance]">
                Four Dedicated Spaces on One Floor
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pb-1">
              <p className="text-[15px] leading-[1.65] text-[#A8A8A8] max-w-[46ch]">
                Every square metre is zoned by training goal—heavy iron, metabolic turf, coached
                small-group pods, and quiet joint prep—so sessions stay on schedule even at 6:00 PM.
              </p>
            </div>
          </div>

          {/* 4-column card grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TRAINING_ZONES.map((zone) => (
              <article
                key={zone.id}
                className="group flex flex-col bg-[#141414] border border-white/[0.08] rounded-[2px] overflow-hidden hover:border-white/20 transition-colors"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#1B1B1B]">
                  <img
                    src={zone.image}
                    alt={zone.imageAlt}
                    referrerPolicy="no-referrer"
                    style={{ objectPosition: zone.objectPosition }}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#141414] to-transparent"
                  />
                </div>

                <div className="flex flex-1 flex-col p-5 pt-4">
                  <p className="font-mono text-[11px] text-[#8F8F8F] tabular-nums mb-1.5">
                    {zone.number} · {zone.capacity}
                  </p>
                  <h3 className="font-display font-extrabold uppercase text-[18px] tracking-[-0.01em] text-white leading-tight">
                    {zone.name}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.55] text-[#A6A6A6]">
                    {zone.summary}
                  </p>

                  <ul className="mt-5 pt-4 border-t border-white/[0.07] space-y-2 mb-6">
                    {zone.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[12px] text-[#C8C8C8] leading-snug"
                      >
                        <Check
                          className="w-3.5 h-3.5 text-[#E84F1A] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Stark white rectangular button matching KINETIX card CTAs */}
                  <button
                    type="button"
                    onClick={() => handleZoneAction(zone)}
                    className="mt-auto w-full bg-white hover:bg-[#E5E5E5] text-[#0C0C0C] font-display text-[12px] font-bold uppercase tracking-[0.08em] py-3 rounded-[2px] transition-colors cursor-pointer"
                  >
                    See {zone.categoryFilter} Classes
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Inside the Floor Walkthrough Band — mirrors KINETIX lower feature showcase */}
          <div className="mt-16 lg:mt-24 grid grid-cols-1 lg:grid-cols-12 bg-[#141414] border border-white/[0.08] rounded-[2px] overflow-hidden items-stretch">
            <div className="relative lg:col-span-7 min-h-[300px] lg:min-h-[420px] bg-[#1A1A1A] overflow-hidden">
              <img
                src="/assets/aistudio/360_Under_Construction_586c8c53.jpeg"
                alt="Members training together on the Iron & Form Club main lifting floor"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0C0C0C]/75 via-[#0C0C0C]/20 to-transparent"
              />
              <button
                type="button"
                onClick={() => onOpenTour(0)}
                aria-label="Inspect studio zones and equipment"
                className="group absolute inset-0 flex items-center justify-center cursor-pointer"
              >
                <span className="w-16 h-16 rounded-full bg-white text-[#0C0C0C] flex items-center justify-center group-hover:bg-[#E84F1A] group-hover:text-white transition-colors">
                  <Play className="w-6 h-6 fill-current ml-0.5" aria-hidden="true" />
                </span>
              </button>
            </div>

            <div className="lg:col-span-5 p-8 sm:p-10 lg:p-12 flex flex-col justify-center">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#E84F1A] mb-3">
                Facility Standard
              </p>
              <h3 className="font-display font-black uppercase text-white text-[clamp(1.6rem,2.4vw,2.2rem)] leading-[1.06] tracking-[-0.02em] [text-wrap:balance]">
                Zero Crowded Racks. Zero Power Cuts.
              </h3>
              <p className="mt-4 text-[14.5px] leading-[1.65] text-[#A8A8A8]">
                Two dedicated diesel generators and an industrial inverter keep full cooling, music,
                lighting, and curved treadmills running through every outage. Book an unhurried walk-in
                tour to check the iron and locker suites yourself.
              </p>

              <dl className="mt-6 pt-6 border-t border-white/[0.08] grid grid-cols-2 gap-4">
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.08em] text-[#8F8F8F]">Parking</dt>
                  <dd className="mt-1 font-mono text-[14px] text-white tabular-nums">18 private bays</dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.08em] text-[#8F8F8F]">Class Cap</dt>
                  <dd className="mt-1 font-mono text-[14px] text-white tabular-nums">12 members max</dd>
                </div>
              </dl>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onOpenTour(0)}
                  className="inline-flex items-center gap-2 bg-white hover:bg-[#E5E5E5] text-[#0C0C0C] font-display text-[12px] font-bold uppercase tracking-[0.08em] px-5 py-3.5 rounded-[2px] transition-colors cursor-pointer"
                >
                  Open Floor Walkthrough
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
