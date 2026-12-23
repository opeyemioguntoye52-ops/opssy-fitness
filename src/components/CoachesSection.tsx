import { COACHES } from '../data/studioData';

export function CoachesSection() {
  return (
    <section
      id="coaches"
      className="bg-[#0F0F0F] border-t border-white/[0.08] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12 lg:mb-14">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#E84F1A] mb-3">
              Coaching Roster
            </p>
            <h2 className="font-display font-black uppercase text-white text-[clamp(2rem,3.5vw,3rem)] leading-[1.03] tracking-[-0.02em] max-w-[16ch] [text-wrap:balance]">
              Coaches Who Watch Every Set
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] leading-[1.6] text-[#A6A6A6] max-w-[46ch]">
              Small-group sessions only work when the floor is led by people who coach technique,
              track progression, and know when to hold you back or load the bar.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {COACHES.map((coach) => (
            <article
              key={coach.id}
              className="group flex flex-col bg-[#141414] border border-white/[0.08] rounded-[2px] overflow-hidden"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#1B1B1B]">
                <img
                  src={coach.image}
                  alt={coach.imageAlt}
                  referrerPolicy="no-referrer"
                  style={{ objectPosition: coach.objectPosition }}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#141414] to-transparent"
                />
              </div>

              <div className="p-5 pt-4 flex flex-col flex-1">
                <h3 className="font-display font-extrabold uppercase text-[18px] text-white tracking-[-0.01em]">
                  {coach.name}
                </h3>
                <p className="mt-1 text-[13px] font-medium text-[#E84F1A]">
                  {coach.role}
                </p>

                <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.06em] text-[#9A9A9A]">
                  {coach.certifications}
                </p>

                <p className="mt-3 pt-3 border-t border-white/[0.07] text-[13.5px] leading-[1.55] text-[#B0B0B0]">
                  {coach.style}
                </p>

                <p className="mt-auto pt-4 text-[12px] text-[#8F8F8F]">
                  Focus: <span className="text-[#D4D4D4]">{coach.specialty}</span>
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
