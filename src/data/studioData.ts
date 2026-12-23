export const STUDIO_CONTACT = {
  name: 'Iron & Form Club',
  shortName: 'IRON & FORM',
  area: 'Lekki Phase 1, Lagos',
  address: '14 Admiralty Way, Lekki Phase 1, Lagos',
  landmark: 'Three minutes from the Lekki-Ikoyi Link Bridge roundabout.',
  phoneDisplay: '0813 949 6263',
  phoneRaw: '08139496263',
  whatsappNumber: '2348139496263',
  email: 'superfitstudious@gmail.com',
  hours: [
    { days: 'Mon – Fri', time: '05:30 – 21:30' },
    { days: 'Saturday', time: '07:00 – 18:00' },
    { days: 'Sunday', time: '09:00 – 16:00' },
  ],
  facilitiesNote:
    'On-site parking for 18 vehicles. Dual diesel generator and inverter backup power run full AC, lighting, and cardio lines uninterrupted.',
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${STUDIO_CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export type ClassCategory = 'All' | 'Strength' | 'Conditioning' | 'Mobility' | 'Boxing';
export type DayKey = 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat';

export interface TrainingZone {
  id: string;
  number: string;
  name: string;
  summary: string;
  categoryFilter: ClassCategory;
  image: string;
  imageAlt: string;
  objectPosition: string;
  highlights: string[];
  equipment: string[];
  capacity: string;
}

export const TRAINING_ZONES: TrainingZone[] = [
  {
    id: 'free-weights',
    number: '01',
    name: 'Free Weights & Racks',
    summary:
      'Six competition half-racks, calibrated plates, and heavy dumbbells spaced so two lifters never share a platform.',
    categoryFilter: 'Strength',
    image: '/assets/aistudio/__________________efe595ec.jpeg',
    imageAlt: 'Hex rubber dumbbells resting on matte black lifting floor at Iron & Form Club',
    objectPosition: '50% 55%',
    highlights: ['6 power racks & platforms', 'Dumbbells 2 kg to 50 kg', 'Open floor access all day'],
    equipment: [
      '6 competition steel half-racks with safety arms',
      'Calibrated kilogram bumper and iron plate sets',
      'Full knurled hex dumbbell run from 2 kg to 50 kg',
      'Competition flat benches and adjustable incline units',
    ],
    capacity: '14 lifters comfortably spaced',
  },
  {
    id: 'conditioning-turf',
    number: '02',
    name: 'Conditioning & Turf',
    summary:
      'Twenty-metre sled lane paired with air bikes, Concept2 rowers, and SkiErgs for structured interval work.',
    categoryFilter: 'Conditioning',
    image: '/assets/aistudio/Gym_Workout_for_Women___Strong_Body__Confident_Mind_2f13be4a.jpeg',
    imageAlt: 'Members training on treadmills and rowing machines in the bright conditioning bay',
    objectPosition: '50% 35%',
    highlights: ['20 m weighted sled lane', 'Rowers, SkiErgs & bikes', '45-minute paced blocks'],
    equipment: [
      '20 m shock-absorbing sprint and sled turf track',
      '6 Concept2 RowErgs, 4 SkiErgs, 6 Assault AirBikes',
      'Heavy prowler sleds, sandbags, and battle ropes',
      'Curved slat-belt treadmills for sprint intervals',
    ],
    capacity: '12 athletes per coached block',
  },
  {
    id: 'small-group',
    number: '03',
    name: 'Small-Group Strength',
    summary:
      'Capped at twelve members per coach. Progressive four-week lifting blocks logged session by session.',
    categoryFilter: 'Strength',
    image: '/assets/aistudio/press_banca_5b7fb7f1.jpeg',
    imageAlt: 'Coach in burnt orange shirt spotting a barbell bench press session',
    objectPosition: '50% 25%',
    highlights: ['Capped at 12 members', '4-week logged blocks', 'Hands-on form coaching'],
    equipment: [
      'Dedicated coaching pod with whiteboard pacing',
      '20 kg men’s & 15 kg women’s bearing barbells',
      'Dip belts, resistance bands, and plyometric boxes',
      'Shared lifting logs tracked across every cycle',
    ],
    capacity: 'Strictly 12 members max',
  },
  {
    id: 'recovery-mobility',
    number: '04',
    name: 'Recovery & Mobility',
    summary:
      'Dedicated mat bay for joint prep, loaded stretching, and post-session decompression before you step back into Lagos traffic.',
    categoryFilter: 'Mobility',
    image: '/assets/aistudio/I_Put_Lululemon_s_Strength-Training_Shoes_to_the_Test_6d81203f.jpeg',
    imageAlt: 'Athlete performing a controlled single-leg lunge with dumbbell in natural light',
    objectPosition: '50% 25%',
    highlights: ['Guided hip & shoulder prep', 'Cold towels & filtered water', 'Included in all plans'],
    equipment: [
      'High-density foam mats and yoga cork blocks',
      'Heavy dowel rods, lacrosse balls, and stretch bands',
      'Percussion recovery tools available at the desk',
      'Private shower suites with towels provided daily',
    ],
    capacity: '10 members per mobility class',
  },
];

export const STUDIO_STANDARDS = [
  'Calibrated Kilogram Iron',
  'Capped 12-Person Classes',
  '24/7 Backup Power & AC',
  '18-Bay On-Site Parking',
  'Lekki Phase 1, Lagos',
];

export interface ScheduleClass {
  id: string;
  day: DayKey;
  time: string;
  duration: string;
  name: string;
  category: Exclude<ClassCategory, 'All'>;
  coach: string;
  zone: string;
  spotsLeft: number;
  capacity: number;
}

export const DAYS: DayKey[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
export const CATEGORIES: ClassCategory[] = ['All', 'Strength', 'Conditioning', 'Mobility', 'Boxing'];

export const INITIAL_SCHEDULE: ScheduleClass[] = [
  // Monday
  { id: 'mon-1', day: 'Mon', time: '06:00', duration: '60 min', name: 'Lower Body Strength', category: 'Strength', coach: 'Tunde Adebayo', zone: 'Small-Group Pod', spotsLeft: 3, capacity: 12 },
  { id: 'mon-2', day: 'Mon', time: '07:15', duration: '45 min', name: 'Engine & Sled Intervals', category: 'Conditioning', coach: 'Amaka Eze', zone: 'Turf Lane', spotsLeft: 5, capacity: 12 },
  { id: 'mon-3', day: 'Mon', time: '12:30', duration: '45 min', name: 'Midday Upper Push/Pull', category: 'Strength', coach: 'Ngozi Okonkwo', zone: 'Free Weights', spotsLeft: 6, capacity: 12 },
  { id: 'mon-4', day: 'Mon', time: '17:45', duration: '50 min', name: 'Heavy Bag Foundations', category: 'Boxing', coach: 'Chidi Nwosu', zone: 'Conditioning Bay', spotsLeft: 2, capacity: 10 },
  { id: 'mon-5', day: 'Mon', time: '19:00', duration: '45 min', name: 'Hip & Spine Mobility', category: 'Mobility', coach: 'Ngozi Okonkwo', zone: 'Recovery Bay', spotsLeft: 4, capacity: 10 },

  // Tuesday
  { id: 'tue-1', day: 'Tue', time: '06:00', duration: '45 min', name: 'Row & AirBike Threshold', category: 'Conditioning', coach: 'Amaka Eze', zone: 'Turf Lane', spotsLeft: 4, capacity: 12 },
  { id: 'tue-2', day: 'Tue', time: '07:15', duration: '60 min', name: 'Upper Body Strength', category: 'Strength', coach: 'Tunde Adebayo', zone: 'Small-Group Pod', spotsLeft: 2, capacity: 12 },
  { id: 'tue-3', day: 'Tue', time: '17:30', duration: '50 min', name: 'Footwork & Pad Work', category: 'Boxing', coach: 'Chidi Nwosu', zone: 'Conditioning Bay', spotsLeft: 0, capacity: 10 },
  { id: 'tue-4', day: 'Tue', time: '18:45', duration: '60 min', name: 'Women’s Barbell Club', category: 'Strength', coach: 'Ngozi Okonkwo', zone: 'Free Weights', spotsLeft: 3, capacity: 10 },

  // Wednesday
  { id: 'wed-1', day: 'Wed', time: '06:00', duration: '60 min', name: 'Full-Body Foundation', category: 'Strength', coach: 'Tunde Adebayo', zone: 'Small-Group Pod', spotsLeft: 4, capacity: 12 },
  { id: 'wed-2', day: 'Wed', time: '07:15', duration: '45 min', name: 'Desk Recovery & Mobility', category: 'Mobility', coach: 'Ngozi Okonkwo', zone: 'Recovery Bay', spotsLeft: 7, capacity: 10 },
  { id: 'wed-3', day: 'Wed', time: '12:30', duration: '45 min', name: 'Conditioning Circuit', category: 'Conditioning', coach: 'Amaka Eze', zone: 'Turf Lane', spotsLeft: 5, capacity: 12 },
  { id: 'wed-4', day: 'Wed', time: '18:00', duration: '60 min', name: 'Olympic Lift Prep', category: 'Strength', coach: 'Tunde Adebayo', zone: 'Free Weights', spotsLeft: 2, capacity: 10 },
  { id: 'wed-5', day: 'Wed', time: '19:15', duration: '45 min', name: 'Bag Work & Core', category: 'Boxing', coach: 'Chidi Nwosu', zone: 'Conditioning Bay', spotsLeft: 3, capacity: 10 },

  // Thursday
  { id: 'thu-1', day: 'Thu', time: '06:00', duration: '45 min', name: 'Metabolic Output', category: 'Conditioning', coach: 'Amaka Eze', zone: 'Turf Lane', spotsLeft: 3, capacity: 12 },
  { id: 'thu-2', day: 'Thu', time: '07:15', duration: '60 min', name: 'Deadlift & Posterior Chain', category: 'Strength', coach: 'Tunde Adebayo', zone: 'Free Weights', spotsLeft: 1, capacity: 12 },
  { id: 'thu-3', day: 'Thu', time: '17:30', duration: '45 min', name: 'Shoulders & Thoracic Flow', category: 'Mobility', coach: 'Ngozi Okonkwo', zone: 'Recovery Bay', spotsLeft: 6, capacity: 10 },
  { id: 'thu-4', day: 'Thu', time: '18:45', duration: '50 min', name: 'Technical Boxing', category: 'Boxing', coach: 'Chidi Nwosu', zone: 'Conditioning Bay', spotsLeft: 4, capacity: 10 },

  // Friday
  { id: 'fri-1', day: 'Fri', time: '06:00', duration: '60 min', name: 'Bench & Accessories', category: 'Strength', coach: 'Tunde Adebayo', zone: 'Small-Group Pod', spotsLeft: 4, capacity: 12 },
  { id: 'fri-2', day: 'Fri', time: '07:15', duration: '45 min', name: 'Friday Team Conditioning', category: 'Conditioning', coach: 'Amaka Eze', zone: 'Turf Lane', spotsLeft: 2, capacity: 12 },
  { id: 'fri-3', day: 'Fri', time: '12:30', duration: '45 min', name: 'Joint Health & Breathing', category: 'Mobility', coach: 'Ngozi Okonkwo', zone: 'Recovery Bay', spotsLeft: 5, capacity: 10 },
  { id: 'fri-4', day: 'Fri', time: '17:30', duration: '50 min', name: 'Fight Fit Conditioning', category: 'Boxing', coach: 'Chidi Nwosu', zone: 'Conditioning Bay', spotsLeft: 3, capacity: 10 },

  // Saturday
  { id: 'sat-1', day: 'Sat', time: '08:00', duration: '60 min', name: 'Saturday Barbell Lab', category: 'Strength', coach: 'Tunde Adebayo', zone: 'Free Weights', spotsLeft: 3, capacity: 12 },
  { id: 'sat-2', day: 'Sat', time: '09:30', duration: '50 min', name: 'Turf Partner Engine', category: 'Conditioning', coach: 'Amaka Eze', zone: 'Turf Lane', spotsLeft: 6, capacity: 12 },
  { id: 'sat-3', day: 'Sat', time: '11:00', duration: '50 min', name: 'Sparring Drills & Pads', category: 'Boxing', coach: 'Chidi Nwosu', zone: 'Conditioning Bay', spotsLeft: 2, capacity: 10 },
  { id: 'sat-4', day: 'Sat', time: '12:15', duration: '45 min', name: 'Weekend Reset Mobility', category: 'Mobility', coach: 'Ngozi Okonkwo', zone: 'Recovery Bay', spotsLeft: 8, capacity: 10 },
];

export interface MembershipPlan {
  id: string;
  name: string;
  audience: string;
  monthlyPrice: number;
  quarterlyPricePerMonth: number;
  quarterlyTotal: number;
  featured?: boolean;
  accessWindow: string;
  features: string[];
  policyNote: string;
}

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'off-peak',
    name: 'Off-Peak Weekday',
    audience: 'Midday lifters & flexible founders',
    monthlyPrice: 85000,
    quarterlyPricePerMonth: 76000,
    quarterlyTotal: 228000,
    accessWindow: 'Mon – Fri · 09:30 – 16:00',
    features: [
      'Full open-floor strength & turf access',
      '2 small-group classes per week',
      'Locker, towel service & shower suites',
      'Body composition check every 8 weeks',
    ],
    policyNote: '1 freeze up to 14 days per quarter. No guest passes included.',
  },
  {
    id: 'full-access',
    name: 'Full Access',
    audience: 'Consistent 3–5× weekly training',
    monthlyPrice: 125000,
    quarterlyPricePerMonth: 110000,
    quarterlyTotal: 330000,
    featured: true,
    accessWindow: 'All hours · Mon – Sun',
    features: [
      'Unlimited open-floor access all week',
      'Unlimited small-group strength & conditioning',
      'Boxing & mobility classes included',
      'Initial movement screen & lifting log',
    ],
    policyNote: 'Freeze up to 30 days/year. 1 guest pass every calendar month.',
  },
  {
    id: 'coaching-plus',
    name: 'Full Access + PT',
    audience: 'Targeted strength or body recomp',
    monthlyPrice: 245000,
    quarterlyPricePerMonth: 215000,
    quarterlyTotal: 645000,
    accessWindow: 'All hours + 4 private sessions/mo',
    features: [
      'Everything in Full Access membership',
      '4 one-on-one 60-min coaching sessions/mo',
      'Custom 4-week progressive program sheet',
      'Direct coach WhatsApp form check-ins',
    ],
    policyNote: '24-hour reschedule notice on PT. 2 guest passes per month.',
  },
];

export interface Coach {
  id: string;
  name: string;
  role: string;
  specialty: string;
  certifications: string;
  style: string;
  image: string;
  imageAlt: string;
  objectPosition: string;
}

export const COACHES: Coach[] = [
  {
    id: 'tunde',
    name: 'Tunde Adebayo',
    role: 'Head Strength Coach',
    specialty: 'Barbell mechanics & hypertrophy',
    certifications: 'CSCS · IPF Level 1',
    style: 'Direct, unhurried coaching built around logged numbers, strict bar path, and long-term joint durability.',
    image: '/assets/aistudio/Gym_outfit_a3a0d0fd.jpeg',
    imageAlt: 'Coach Tunde Adebayo seated beside a loaded barbell in monochrome portrait',
    objectPosition: '50% 15%',
  },
  {
    id: 'ngozi',
    name: 'Ngozi Okonkwo',
    role: 'Strength & Mobility Coach',
    specialty: 'Women’s strength & thoracic control',
    certifications: 'NASM-CPT · FRCms',
    style: 'Pairs honest strength progressions with joint prep so busy professionals stay strong without nagging pain.',
    image: '/assets/aistudio/1139832986990095241_cd8cd845.jpeg',
    imageAlt: 'Coach Ngozi Okonkwo demonstrating strict seated dumbbell rows',
    objectPosition: '50% 20%',
  },
  {
    id: 'amaka',
    name: 'Amaka Eze',
    role: 'Conditioning Lead',
    specialty: 'Energy systems & sled work',
    certifications: 'EXOS-XPS · Precision Nutrition L1',
    style: 'Structured pacing over random exhaustion. Every interval block has a clear work-to-rest target.',
    image: '/assets/aistudio/438256607506190634_78402d20.jpeg',
    imageAlt: 'Coach Amaka Eze performing heavy dumbbell work in front of the rack',
    objectPosition: '50% 15%',
  },
  {
    id: 'chidi',
    name: 'Chidi Nwosu',
    role: 'Boxing & Output Coach',
    specialty: 'Footwork, pads & core endurance',
    certifications: 'England Boxing L2 · Kettlebell L1',
    style: 'Sharp technical cues on stance, distance, and breathing—leaving every session disciplined, not sloppy.',
    image: '/assets/aistudio/1144688430298354254_cc7d63c0.jpeg',
    imageAlt: 'Coach Chidi Nwosu leading a focused group dumbbell strength session',
    objectPosition: '50% 25%',
  },
];

export const TOUR_SLIDES = [
  {
    title: 'Main Lifting Floor',
    caption: 'Natural daylight paired with low-glare overhead lighting, six power racks, and calibrated kilogram iron.',
    image: '/assets/aistudio/360_Under_Construction_586c8c53.jpeg',
    alt: 'Members bench pressing, squatting with kettlebells, and coaching on the sunlit Iron & Form main floor',
    specs: ['Six competition half-racks', 'Dedicated shock-absorbent rubber tile', 'Full ventilation and backup AC'],
  },
  {
    title: 'Coached Small-Group Pod',
    caption: 'Every group block is strictly capped at twelve members so coaches spot every working set and adjust loads in real time.',
    image: '/assets/aistudio/press_banca_5b7fb7f1.jpeg',
    alt: 'Coach spotting a heavy barbell bench press in the small-group strength pod',
    specs: ['12-member class cap', 'Four-week logged strength cycles', 'Hands-on form correction'],
  },
  {
    title: 'Conditioning & Engine Bay',
    caption: 'Twenty-metre sled turf, Concept2 ergometers, and curved treadmills lined up for clean interval transitions.',
    image: '/assets/aistudio/Gym_Workout_for_Women___Strong_Body__Confident_Mind_2f13be4a.jpeg',
    alt: 'Rowers and treadmills lined along the bright conditioning bay',
    specs: ['20 m weighted sled track', 'Concept2 rowers & SkiErgs', 'Timed work-to-rest boards'],
  },
];

export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString('en-NG')}`;
}
