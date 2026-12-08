import type { StaticImageData } from 'next/image';
import festiveCarolersImg from '@/src/assets/images/Festive Mall Christmas Carolers.png';
import festiveElvesImg from '@/src/assets/images/Festive Elves at the Christmas Tree.png';
import festiveParadeFloatImg from '@/src/assets/images/Festive Christmas Parade Float.png';
import santasFestiveDogImg from '@/src/assets/images/Santa’s Festive Dog Holiday Portrait.png';
import festiveSantaFamilyImg from '@/src/assets/images/Festive Mall Santa Family Portrait.png';
import childSantaLetterImg from '@/src/assets/images/Child Writing a Dear Santa Letter.png';
import mallMagicImg from '@/src/assets/images/Mall Magic_ A Festive Christmas Performance.png';

export interface FestiveHighlight {
  id: string;
  title: string;
  description: string;
  icon: 'santa-hat' | 'paw' | 'music' | 'magic-star';
}

export interface ChristmasExperience {
  id: string;
  title: string;
  shortLines: [string, string];
  image: string | StaticImageData;
  alt: string;
  timing: string;
  zone: string;
  description: string;
}

export const EVENT_CONFIG = {
  brandName: 'Felix Plaza',
  eventTitle: 'Paris Lights & Christmas Nights',
  eventSubtitle: 'A Magical Christmas Experience',
  dateLabel: '12th – 31st Dec 2026',
  locationShort: 'SECTOR 82A, GURUGRAM',
  venueFull: 'Felix Plaza, NH-48, Gurugram, Haryana',
  timings: '11:00 AM – 10:00 PM Daily',
  privacyContactEmail:
    process.env.NEXT_PUBLIC_PRIVACY_CONTACT_EMAIL || 'events@felixplaza.in',
  privacyNotice:
    'Your contact details are used solely to issue and coordinate your complimentary Felix Plaza Christmas entry pass and event schedule reminders. We never sell your personal information to third parties.',
} as const;

export const FESTIVE_HIGHLIGHTS: FestiveHighlight[] = [
  {
    id: 'santas-merry-march',
    title: "Santa's Merry March",
    description:
      'A joyful parade full of music, characters, and Christmas cheer.',
    icon: 'santa-hat',
  },
  {
    id: 'christmas-pet-show',
    title: 'Christmas Pet Show',
    description: 'A fun and heartwarming show for your furry friends.',
    icon: 'paw',
  },
  {
    id: 'christmas-carol-singing',
    title: 'Christmas Carol Singing',
    description: 'Melodic carols to fill the season with warmth.',
    icon: 'music',
  },
  {
    id: 'roaming-magician',
    title: 'Roaming Magician',
    description: 'Surprise, wonder, and festive magic all around.',
    icon: 'magic-star',
  },
];

export const CHRISTMAS_EXPERIENCES: ChristmasExperience[] = [
  {
    id: 'elf-flash-mob',
    title: 'Elf Flash Mob',
    shortLines: ['Elf', 'Flash Mob'],
    image: festiveElvesImg,
    alt: 'Cheerful elves gathered beside a sparkling Christmas tree at Felix Plaza',
    timing: 'Weekends, 5:30 PM & 7:30 PM',
    zone: 'Central Atrium Tree Court',
    description:
      'High-energy surprise performances by Santa’s mischievous elves bringing upbeat Christmas choreography to the central atrium.',
  },
  {
    id: 'christmas-carol-singing',
    title: 'Christmas Carol Singing',
    shortLines: ['Christmas', 'Carol Singing'],
    image: festiveCarolersImg,
    alt: 'Festive mall Christmas carolers singing holiday harmonies beneath warm Christmas lights',
    timing: '19th – 25th Dec, 6:00 PM',
    zone: 'Parisian Grand Staircase',
    description:
      'Live choir harmonies and classic holiday carols performed beneath sparkling Parisian garlands and warm fairy lights.',
  },
  {
    id: 'santa-santarina-meet-greet',
    title: 'Santa & Santarina Meet & Greet',
    shortLines: ['Santa & Santarina', 'Meet & Greet'],
    image: festiveSantaFamilyImg,
    alt: 'Festive Santa Claus greeting a joyful family for a Christmas portrait at Felix Plaza',
    timing: 'Daily, 3:00 PM – 9:00 PM',
    zone: 'Golden Eiffel Tree Lounge',
    description:
      'Capture timeless holiday photographs with Santa & Santarina on their plush velvet lounge beneath our soaring golden Eiffel Christmas tree.',
  },
  {
    id: 'christmas-pet-show',
    title: 'Christmas Pet Show',
    shortLines: ['Christmas', 'Pet Show'],
    image: santasFestiveDogImg,
    alt: 'Adorable dog dressed in festive Santa holiday attire at the Felix Plaza Christmas Pet Show',
    timing: '20th & 27th Dec, 4:00 PM',
    zone: 'Festive Promenade Lawn',
    description:
      'Dress your furry companions in holiday sweaters and Santa hats for a cheerful ramp walk, treats, and festive keepsake portraits.',
  },
  {
    id: 'santas-merry-march-parade',
    title: "Santa's Merry March Parade",
    shortLines: ["Santa's Merry", 'March Parade'],
    image: festiveParadeFloatImg,
    alt: 'Festive Christmas parade float with Santa Claus and holiday performers marching through the plaza',
    timing: '24th & 25th Dec, 6:30 PM',
    zone: 'Main Plaza Boulevard',
    description:
      'A festive marching troupe of elves, holiday drummers, and Santa Claus spreading cheer, music, and sweet treats through the plaza.',
  },
  {
    id: 'letter-to-santa',
    title: 'A Letter to Santa',
    shortLines: ['A Letter', 'to Santa'],
    image: childSantaLetterImg,
    alt: 'Child writing a Dear Santa Christmas wish letter surrounded by festive holiday stationery and warm lights',
    timing: 'Daily, 12:00 PM – 8:30 PM',
    zone: 'North Pole Post Desk',
    description:
      'Children can craft illustrated holiday wish letters with festive stationery and drop them straight into Santa’s crimson postbox.',
  },
  {
    id: 'roaming-magician',
    title: 'Roaming Magician',
    shortLines: ['Roaming', 'Magician'],
    image: mallMagicImg,
    alt: 'Festive magician performing close-up Christmas magic for delighted guests at Felix Plaza',
    timing: 'Daily, 4:00 PM – 8:00 PM',
    zone: 'All Plaza Walkways',
    description:
      'Close-up sleight of hand, disappearing ornaments, and lighthearted illusions delighting families across every level of Felix Plaza.',
  },
];

export interface FleaMarketWeekend {
  id: string;
  weekendNumber: string;
  startDay: string;
  startOrdinal: string;
  endDay: string;
  endOrdinal: string;
  dateRangeLabel: string;
  monthYear: string;
  days: string;
  /** Inclusive ISO date in YYYY-MM-DD interpreted in Asia/Kolkata timezone */
  startDate: string;
  /** Inclusive ISO date in YYYY-MM-DD interpreted in Asia/Kolkata timezone */
  endDate: string;
}

export const FLEA_MARKET_CONFIG = {
  eyebrow: 'SHOP • EXPLORE • CELEBRATE',
  heading: 'THE CHRISTMAS FLEA MARKET',
  subtitle:
    'Discover festive finds, unique gifts and a little Christmas magic.',
  secondaryHeading: 'FOUR FESTIVE WEEKENDS',
  location: 'Outdoor Area, Felix Plaza, Sector 82A, Gurugram.',
  ctaLabel: 'EXPLORE THE FESTIVE MARKET',
  image: '/assets/campaign/christmas-flea-market.webp',
  imageAlt:
    'Outdoor Christmas flea market at twilight with rustic wooden festive stalls, evergreen garlands, warm golden fairy lights, artisan holiday gifts, and families strolling beneath a glowing Christmas tree',
} as const;

export const FLEA_MARKET_WEEKENDS: FleaMarketWeekend[] = [
  {
    id: 'weekend-01',
    weekendNumber: 'Weekend 01',
    startDay: '4',
    startOrdinal: 'th',
    endDay: '6',
    endOrdinal: 'th',
    dateRangeLabel: '4th – 6th',
    monthYear: 'December 2026',
    days: 'Friday – Sunday',
    startDate: '2026-12-04',
    endDate: '2026-12-06',
  },
  {
    id: 'weekend-02',
    weekendNumber: 'Weekend 02',
    startDay: '11',
    startOrdinal: 'th',
    endDay: '13',
    endOrdinal: 'th',
    dateRangeLabel: '11th – 13th',
    monthYear: 'December 2026',
    days: 'Friday – Sunday',
    startDate: '2026-12-11',
    endDate: '2026-12-13',
  },
  {
    id: 'weekend-03',
    weekendNumber: 'Weekend 03',
    startDay: '18',
    startOrdinal: 'th',
    endDay: '20',
    endOrdinal: 'th',
    dateRangeLabel: '18th – 20th',
    monthYear: 'December 2026',
    days: 'Friday – Sunday',
    startDate: '2026-12-18',
    endDate: '2026-12-20',
  },
  {
    id: 'weekend-04',
    weekendNumber: 'Weekend 04',
    startDay: '25',
    startOrdinal: 'th',
    endDay: '27',
    endOrdinal: 'th',
    dateRangeLabel: '25th – 27th',
    monthYear: 'December 2026',
    days: 'Friday – Sunday',
    startDate: '2026-12-25',
    endDate: '2026-12-27',
  },
];

