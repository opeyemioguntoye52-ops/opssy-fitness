import { useEffect, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { TOUR_SLIDES } from '../data/studioData';

interface StudioTourModalProps {
  open: boolean;
  initialIndex: number;
  onClose: () => void;
  onBookTour: () => void;
}

export function StudioTourModal({
  open,
  initialIndex,
  onClose,
  onBookTour,
}: StudioTourModalProps) {
  const [index, setIndex] = useState(initialIndex);

  useEffect(() => {
    setIndex(initialIndex);
  }, [initialIndex, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setIndex((prev) => (prev + 1) % TOUR_SLIDES.length);
      if (e.key === 'ArrowLeft')
        setIndex((prev) => (prev - 1 + TOUR_SLIDES.length) % TOUR_SLIDES.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const slide = TOUR_SLIDES[index];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Inside Iron & Form Club walkthrough"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close floor walkthrough"
        className="absolute inset-0 bg-black/85 cursor-pointer"
      />

      <div className="relative z-10 w-full max-w-[920px] bg-[#141414] border border-white/[0.12] rounded-[2px] overflow-hidden grid grid-cols-1 md:grid-cols-12">
        <div className="relative md:col-span-7 aspect-[4/3] md:aspect-auto md:min-h-[440px] bg-[#0C0C0C]">
          <img
            src={slide.image}
            alt={slide.alt}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] bg-[#0C0C0C]/85 text-white px-2.5 py-1 rounded-[2px] tabular-nums">
              0{index + 1} / 0{TOUR_SLIDES.length}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() =>
                  setIndex((prev) => (prev - 1 + TOUR_SLIDES.length) % TOUR_SLIDES.length)
                }
                aria-label="Previous floor photo"
                className="w-9 h-9 bg-[#0C0C0C]/85 hover:bg-[#E84F1A] text-white inline-flex items-center justify-center rounded-[2px] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setIndex((prev) => (prev + 1) % TOUR_SLIDES.length)}
                aria-label="Next floor photo"
                className="w-9 h-9 bg-[#0C0C0C]/85 hover:bg-[#E84F1A] text-white inline-flex items-center justify-center rounded-[2px] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="md:col-span-5 p-6 sm:p-8 flex flex-col">
          <div className="flex items-start justify-between gap-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#E84F1A]">
              Floor Walkthrough
            </p>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="w-9 h-9 -mt-1 -mr-1 inline-flex items-center justify-center border border-white/15 hover:border-white text-white rounded-[2px] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <h3 className="mt-4 font-display font-black uppercase text-[24px] text-white leading-tight">
            {slide.title}
          </h3>
          <p className="mt-3 text-[14.5px] leading-[1.6] text-[#B0B0B0]">{slide.caption}</p>

          <ul className="mt-6 pt-5 border-t border-white/[0.08] space-y-2.5">
            {slide.specs.map((spec) => (
              <li key={spec} className="flex items-start gap-2.5 text-[13.5px] text-[#D4D4D4]">
                <Check className="w-4 h-4 text-[#E84F1A] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{spec}</span>
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-8 space-y-2.5">
            <button
              type="button"
              onClick={() => {
                onClose();
                onBookTour();
              }}
              className="w-full bg-[#E84F1A] hover:bg-[#CF4212] text-white font-display text-[12px] font-bold uppercase tracking-[0.08em] py-3.5 rounded-[2px] transition-colors cursor-pointer"
            >
              Book an In-Person Tour
            </button>
            <div className="flex items-center justify-center gap-2 pt-1">
              {TOUR_SLIDES.map((s, i) => (
                <button
                  key={s.title}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`View ${s.title}`}
                  className={`h-1 transition-all rounded-[1px] cursor-pointer ${
                    i === index ? 'w-8 bg-[#E84F1A]' : 'w-4 bg-white/25 hover:bg-white/50'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
