import { useState } from 'react';
import { BookingDrawer, BookingIntent } from './components/BookingDrawer';
import { CoachesSection } from './components/CoachesSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { BillingCycle, MembershipsSection } from './components/MembershipsSection';
import { Navbar } from './components/Navbar';
import { ScheduleSection } from './components/ScheduleSection';
import { StudioTourModal } from './components/StudioTourModal';
import { TrialSection } from './components/TrialSection';
import { ZonesSection } from './components/ZonesSection';
import {
  ClassCategory,
  DayKey,
  INITIAL_SCHEDULE,
  MembershipPlan,
  ScheduleClass,
} from './data/studioData';

export default function App() {
  const [selectedDay, setSelectedDay] = useState<DayKey>('Mon');
  const [selectedCategory, setSelectedCategory] = useState<ClassCategory>('All');
  const [schedule, setSchedule] = useState<ScheduleClass[]>(INITIAL_SCHEDULE);
  const [reservedIds, setReservedIds] = useState<string[]>([]);
  const [bookingIntent, setBookingIntent] = useState<BookingIntent | null>(null);
  const [tourOpen, setTourOpen] = useState(false);
  const [tourSlideIndex, setTourSlideIndex] = useState(0);

  const scrollToTrial = () => {
    const el = document.getElementById('trial');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenTour = (slideIndex = 0) => {
    setTourSlideIndex(slideIndex);
    setTourOpen(true);
  };

  const handleReserveClass = (cls: ScheduleClass) => {
    setBookingIntent({ kind: 'class', cls });
  };

  const handleConfirmClass = (classId: string) => {
    setReservedIds((prev) => (prev.includes(classId) ? prev : [...prev, classId]));
    setSchedule((prev) =>
      prev.map((item) =>
        item.id === classId && item.spotsLeft > 0
          ? { ...item, spotsLeft: item.spotsLeft - 1 }
          : item
      )
    );
  };

  const handleSelectPlan = (plan: MembershipPlan, cycle: BillingCycle) => {
    setBookingIntent({ kind: 'membership', plan, cycle });
  };

  return (
    <div className="min-h-screen bg-[#0C0C0C] text-white">
      <Navbar onBookDayPass={() => setBookingIntent({ kind: 'day-pass' })} />

      <main>
        <Hero onClaimTrial={scrollToTrial} onOpenTour={() => handleOpenTour(0)} />

        <ZonesSection
          onSelectCategory={(cat) => setSelectedCategory(cat)}
          onOpenTour={handleOpenTour}
        />

        <ScheduleSection
          selectedDay={selectedDay}
          selectedCategory={selectedCategory}
          onChangeDay={setSelectedDay}
          onChangeCategory={setSelectedCategory}
          schedule={schedule}
          reservedIds={reservedIds}
          onReserveClass={handleReserveClass}
        />

        <MembershipsSection onSelectPlan={handleSelectPlan} />

        <CoachesSection />

        <TrialSection />
      </main>

      <Footer />

      <BookingDrawer
        intent={bookingIntent}
        onClose={() => setBookingIntent(null)}
        onConfirmClass={handleConfirmClass}
      />

      <StudioTourModal
        open={tourOpen}
        initialIndex={tourSlideIndex}
        onClose={() => setTourOpen(false)}
        onBookTour={scrollToTrial}
      />
    </div>
  );
}
