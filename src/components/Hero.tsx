import { ArrowUpRight, MessageCircle, Play } from 'lucide-react';
import { buildWhatsAppUrl, STUDIO_CONTACT } from '../data/studioData';

interface HeroProps {
  onClaimTrial: () => void;
  onOpenTour: () => void;
}

export function Hero({ onClaimTrial, onOpenTour }: HeroProps) {
  const whatsappHref = buildWhatsAppUrl(
    `Hello ${STUDIO_CONTACT.name}, I'd like to ask about training hours, memberships, and booking a trial session in Lekki Phase 1.`
  );

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#0C0C0C] border-b border-white/[0.08]"
    >
      {/* Subtle architectural dark-to-light right stage backdrop matching reference */}
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <div className="relative grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[600px] lg:min-h-[700px] pt-12 pb-12 lg:pt-16 lg:pb-14 gap-10 lg:gap-6">
          {/* Left Editorial Headline & Action Stack */}
          <div className="relative z-10 lg:col-span-7 flex flex-col justify-center">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#B5B5B5] mb-5">
              Strength &amp; Conditioning Club · {STUDIO_CONTACT.area}
            </p>

            <h1 className="font-display font-black uppercase text-white text-[clamp(2.5rem,5.2vw,4.35rem)] leading-[0.98] tracking-[-0.025em] max-w-[14ch] [text-wrap:balance]">
              Lift Heavy. Move Well. Train Every Week.
            </h1>

            <p className="mt-6 text-[16px] sm:text-[17px] leading-[1.6] text-[#B8B8B8] max-w-[52ch]">
              Structured barbell blocks, capped twelve-person conditioning classes, and experienced
              coaching on Admiralty Way—built for members who value real progression over crowded
              floor noise.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onClaimTrial}
                className="inline-flex items-center justify-center whitespace-nowrap shrink-0 bg-[#E84F1A] hover:bg-[#CF4212] text-white font-display text-[13px] font-bold uppercase tracking-[0.08em] px-7 py-4 rounded-[2px] transition-colors cursor-pointer"
              >
                Claim Trial Pass
              </button>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 border border-white/25 hover:border-white text-white font-display text-[13px] font-bold uppercase tracking-[0.08em] px-6 py-4 rounded-[2px] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#E84F1A]" aria-hidden="true" />
                <span>WhatsApp Desk</span>
              </a>
            </div>

            {/* Quiet factual proof line — unboxed, tabular numbers */}
            <div className="mt-12 pt-6 border-t border-white/[0.1] grid grid-cols-3 gap-4 max-w-[520px]">
              <div>
                <p className="font-mono text-[18px] font-semibold text-white tabular-nums">
                  05:30
                </p>
                <p className="mt-1 text-[12px] text-[#9A9A9A]">Weekday opening</p>
              </div>
              <div>
                <p className="font-mono text-[18px] font-semibold text-white tabular-nums">
                  12 Max
                </p>
                <p className="mt-1 text-[12px] text-[#9A9A9A]">Members per class</p>
              </div>
              <div>
                <p className="font-mono text-[18px] font-semibold text-white tabular-nums">
                  4.9 / 5
                </p>
                <p className="mt-1 text-[12px] text-[#9A9A9A]">Member rating</p>
              </div>
            </div>
          </div>

          {/* Right Framed Athlete Portrait + Studio Floor Preview Inset */}
          <div className="relative lg:col-span-5 flex items-end justify-center lg:justify-end">
            <div className="relative w-full max-w-[440px] lg:max-w-none aspect-[4/5] lg:aspect-auto lg:h-full lg:min-h-[580px] overflow-hidden bg-[#141414] rounded-[2px]">
              <img
                src="/assets/aistudio/1098948746581716137_8db94732.jpeg"
                alt="Focused athlete holding heavy 32kg dumbbells on the strength floor"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
              {/* Measured dark edge scrims blending athlete smoothly into canvas */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0C0C0C]/75 via-transparent to-transparent lg:from-[#0C0C0C]/55"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0C0C0C] via-[#0C0C0C]/45 to-transparent"
              />
            </div>

            {/* Interactive studio floor walkthrough thumbnail matching reference */}
            <button
              type="button"
              onClick={onOpenTour}
              aria-label="Open studio floor walkthrough"
              className="group absolute bottom-4 left-4 lg:-left-14 z-20 flex items-stretch w-[230px] sm:w-[258px] bg-[#141414] border border-white/15 hover:border-[#E84F1A] rounded-[2px] overflow-hidden transition-colors cursor-pointer text-left"
            >
              <div className="relative w-[108px] shrink-0 overflow-hidden bg-[#1B1B1B]">
                <img
                  src="/assets/aistudio/360_Under_Construction_586c8c53.jpeg"
                  alt="Preview of the Iron & Form sunlit main floor"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/35 flex items-center justify-center">
                  <span className="w-8 h-8 rounded-full bg-white text-[#0C0C0C] flex items-center justify-center group-hover:bg-[#E84F1A] group-hover:text-white transition-colors">
                    <Play className="w-3.5 h-3.5 fill-current ml-0.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
              <div className="p-3 flex flex-col justify-between min-w-0">
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#A8A8A8]">
                  Inside the Club
                </span>
                <span className="font-display text-[12px] font-bold uppercase tracking-[0.04em] text-white leading-tight flex items-center gap-1">
                  Tour the Floor
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#E84F1A] shrink-0" aria-hidden="true" />
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
