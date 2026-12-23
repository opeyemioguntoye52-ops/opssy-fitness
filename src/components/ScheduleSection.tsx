import { Check } from 'lucide-react';
import {
  CATEGORIES,
  ClassCategory,
  DayKey,
  DAYS,
  ScheduleClass,
} from '../data/studioData';

interface ScheduleSectionProps {
  selectedDay: DayKey;
  selectedCategory: ClassCategory;
  onChangeDay: (day: DayKey) => void;
  onChangeCategory: (category: ClassCategory) => void;
  schedule: ScheduleClass[];
  reservedIds: string[];
  onReserveClass: (cls: ScheduleClass) => void;
}

export function ScheduleSection({
  selectedDay,
  selectedCategory,
  onChangeDay,
  onChangeCategory,
  schedule,
  reservedIds,
  onReserveClass,
}: ScheduleSectionProps) {
  const filteredClasses = schedule.filter(
    (cls) =>
      cls.day === selectedDay &&
      (selectedCategory === 'All' || cls.category === selectedCategory)
  );

  return (
    <section
      id="schedule"
      className="bg-[#0F0F0F] border-y border-white/[0.08] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-10">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#E84F1A] mb-3">
              Class Timetable
            </p>
            <h2 className="font-display font-black uppercase text-white text-[clamp(2rem,3.5vw,3rem)] leading-[1.03] tracking-[-0.02em] [text-wrap:balance]">
              Weekly Sessions, Capped at Twelve
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] leading-[1.6] text-[#A6A6A6] max-w-[46ch]">
              Filter by day and training focus. Reserve a spot to hold your rack, sled lane, or
              heavy bag—or join the standby list if a block is full.
            </p>
          </div>
        </div>

        {/* Filter Controls Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/[0.1]">
          {/* Day selector */}
          <div
            role="tablist"
            aria-label="Filter timetable by day"
            className="flex flex-wrap items-center gap-1.5"
          >
            {DAYS.map((day) => {
              const active = selectedDay === day;
              return (
                <button
                  key={day}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onChangeDay(day)}
                  className={`whitespace-nowrap shrink-0 px-4 py-2 font-mono text-[12px] font-medium uppercase tracking-[0.06em] rounded-[2px] border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#E84F1A] border-[#E84F1A] text-white'
                      : 'bg-[#141414] border-white/[0.1] text-[#C0C0C0] hover:border-white/30 hover:text-white'
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>

          {/* Category filter */}
          <div
            role="group"
            aria-label="Filter timetable by category"
            className="flex flex-wrap items-center gap-1.5"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onChangeCategory(category)}
                  className={`whitespace-nowrap shrink-0 px-3.5 py-2 text-[12px] font-medium uppercase tracking-[0.06em] rounded-[2px] border transition-colors cursor-pointer ${
                    active
                      ? 'bg-white border-white text-[#0C0C0C] font-bold'
                      : 'bg-transparent border-white/[0.12] text-[#B0B0B0] hover:border-white/35 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Column Headings (Desktop) */}
        <div
          aria-hidden="true"
          className="hidden lg:grid grid-cols-12 gap-4 py-3.5 px-4 border-b border-white/[0.08] font-mono text-[11px] uppercase tracking-[0.1em] text-[#8F8F8F]"
        >
          <div className="col-span-2">Time</div>
          <div className="col-span-4">Session &amp; Zone</div>
          <div className="col-span-2">Coach</div>
          <div className="col-span-2">Availability</div>
          <div className="col-span-2 text-right">Booking</div>
        </div>

        {/* Schedule Rows */}
        {filteredClasses.length === 0 ? (
          <div className="py-14 text-center border-b border-white/[0.08]">
            <p className="text-[15px] text-[#B5B5B5]">
              No {selectedCategory.toLowerCase()} classes scheduled on {selectedDay}.
            </p>
            <button
              type="button"
              onClick={() => onChangeCategory('All')}
              className="mt-4 inline-flex items-center whitespace-nowrap bg-white hover:bg-[#E5E5E5] text-[#0C0C0C] font-display text-[12px] font-bold uppercase tracking-[0.08em] px-5 py-2.5 rounded-[2px] transition-colors cursor-pointer"
            >
              Show All {selectedDay} Sessions
            </button>
          </div>
        ) : (
          <ul className="divide-y divide-white/[0.08] border-b border-white/[0.08]">
            {filteredClasses.map((cls) => {
              const isReserved = reservedIds.includes(cls.id);
              const isFull = cls.spotsLeft === 0 && !isReserved;
              const isLow = cls.spotsLeft > 0 && cls.spotsLeft <= 2 && !isReserved;

              return (
                <li
                  key={cls.id}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:items-center py-5 px-2 sm:px-4 hover:bg-[#141414]/80 transition-colors"
                >
                  {/* Time */}
                  <div className="lg:col-span-2 flex items-baseline lg:block gap-3">
                    <span className="font-mono text-[18px] font-semibold text-white tabular-nums">
                      {cls.time}
                    </span>
                    <span className="font-mono text-[12px] text-[#8F8F8F] lg:block lg:mt-0.5 tabular-nums">
                      {cls.duration}
                    </span>
                  </div>

                  {/* Session Name & Unboxed Metadata */}
                  <div className="lg:col-span-4">
                    <h3 className="font-display font-bold uppercase text-[17px] text-white tracking-[-0.01em] leading-snug">
                      {cls.name}
                    </h3>
                    <p className="mt-1 text-[13px] text-[#9A9A9A]">
                      <span>{cls.category}</span>
                      <span aria-hidden="true" className="mx-2 text-[#555555]">
                        ·
                      </span>
                      <span>{cls.zone}</span>
                    </p>
                  </div>

                  {/* Coach */}
                  <div className="lg:col-span-2 text-[14px] text-[#D0D0D0]">
                    <span className="lg:hidden font-mono text-[11px] uppercase tracking-[0.08em] text-[#8F8F8F] mr-2">
                      Coach:
                    </span>
                    {cls.coach}
                  </div>

                  {/* Spot Status (unboxed text, never color-only) */}
                  <div className="lg:col-span-2 font-mono text-[12px] tabular-nums">
                    {isReserved ? (
                      <span className="inline-flex items-center gap-1.5 text-white font-medium">
                        <Check className="w-3.5 h-3.5 text-[#E84F1A]" aria-hidden="true" />
                        Spot Reserved
                      </span>
                    ) : isFull ? (
                      <span className="text-[#E84F1A] font-medium">
                        Full · Waitlist open
                      </span>
                    ) : isLow ? (
                      <span className="text-[#E84F1A] font-medium">
                        {cls.spotsLeft} {cls.spotsLeft === 1 ? 'spot' : 'spots'} left
                      </span>
                    ) : (
                      <span className="text-[#A8A8A8]">
                        {cls.spotsLeft} / {cls.capacity} open
                      </span>
                    )}
                  </div>

                  {/* Action */}
                  <div className="lg:col-span-2 flex lg:justify-end">
                    <button
                      type="button"
                      disabled={isReserved}
                      onClick={() => onReserveClass(cls)}
                      className={`whitespace-nowrap shrink-0 px-4 py-2.5 font-display text-[12px] font-bold uppercase tracking-[0.08em] rounded-[2px] transition-colors ${
                        isReserved
                          ? 'bg-[#1D1D1D] text-[#A0A0A0] border border-white/10 cursor-default'
                          : isFull
                            ? 'bg-transparent border border-white/25 hover:border-[#E84F1A] hover:text-[#E84F1A] text-white cursor-pointer'
                            : 'bg-white hover:bg-[#E5E5E5] text-[#0C0C0C] cursor-pointer'
                      }`}
                    >
                      {isReserved ? 'Reserved' : isFull ? 'Join Waitlist' : 'Reserve Spot'}
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
