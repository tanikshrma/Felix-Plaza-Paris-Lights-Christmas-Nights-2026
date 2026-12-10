import type { StaticImageData } from 'next/image';
import festiveCarolersImg from '@/src/assets/images/Festive Mall Christmas Carolers.png';
import festiveElvesImg from '@/src/assets/images/Festive Elves at the Christmas Tree.png';
import festiveParadeFloatImg from '@/src/assets/images/Festive Christmas Parade Float.png';
import santasFestiveDogImg from '@/src/assets/images/Santa’s Festive Dog Holiday Portrait.png';
import festiveSantaFamilyImg from '@/src/assets/images/Festive Mall Santa Family Portrait.png';
import childSantaLetterImg from '@/src/assets/images/Child Writing a Dear Santa Letter.png';
import mallMagicImg from '@/src/assets/images/Mall Magic_ A Festive Christmas Performance.png';
import christmasCarnivalImg from '@/src/assets/images/christmas_carnival_plaza_1796813810122.jpg';
import carnivalApparelImg from '@/src/assets/images/indian_carnival_apparel_1796815754439.jpg';
import carnivalFootwearImg from '@/src/assets/images/indian_carnival_footwear_1796815755988.jpg';
import carnivalHomeDecorImg from '@/src/assets/images/indian_carnival_decor_1796815754845.jpg';
import carnivalFoodImg from '@/src/assets/images/indian_carnival_food_1796815755687.jpg';

export interface FestiveHighlight {
  id: string;
  title: string;
  description: string;
  icon: 'santa-hat' | 'paw' | 'music' | 'magic-star';
}

export interface ExperiencePerformance {
  date: string;
  performer: string;
}

export interface ChristmasExperience {
  id: string;
  title: string;
  shortLines: [string, string];
  image: string | StaticImageData;
  alt: string;
  dateLabel?: string;
  performances?: ExperiencePerformance[];
  location?: string;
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
    process.env.NEXT_PUBLIC_PRIVACY_CONTACT_EMAIL || 'info.desk@felixrealty.com',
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
    dateLabel: 'Sunday, 20 December 2026',
    location: 'Felix Plaza',
    description:
      'Enjoy an energetic Christmas flash mob featuring festive performances, cheerful music and holiday excitement.',
  },
  {
    id: 'christmas-carol-singing',
    title: 'Christmas Carol Singing',
    shortLines: ['Christmas', 'Carol Singing'],
    image: festiveCarolersImg,
    alt: 'Festive mall Christmas carolers singing holiday harmonies beneath warm Christmas lights',
    performances: [
      {
        date: 'Monday, 21 December 2026',
        performer: 'Excelsior American School',
      },
      {
        date: 'Thursday, 24 December 2026',
        performer: 'KIDZEE School',
      },
    ],
    location: 'Felix Plaza',
    description:
      'Celebrate the spirit of Christmas with beautiful festive carol performances by school choirs.',
  },
  {
    id: 'santa-santarina-meet-greet',
    title: 'Santa & Santarina Meet & Greet',
    shortLines: ['Santa & Santarina', 'Meet & Greet'],
    image: festiveSantaFamilyImg,
    alt: 'Festive Santa Claus greeting a joyful family for a Christmas portrait at Felix Plaza',
    dateLabel: 'Friday, 25 December 2026',
    location: 'Felix Plaza',
    description:
      'Meet Santa and Santarina, share festive smiles and capture memorable Christmas moments with your loved ones.',
  },
  {
    id: 'christmas-pet-show',
    title: 'Christmas Pet Show',
    shortLines: ['Christmas', 'Pet Show'],
    image: santasFestiveDogImg,
    alt: 'Adorable dog dressed in festive Santa holiday attire at the Felix Plaza Christmas Pet Show',
    dateLabel: 'Sunday, 27 December 2026',
    location: 'Felix Plaza',
    description:
      'Celebrate the festive season with adorable furry companions and enjoy a joyful Christmas dog show at Felix Plaza.',
  },
  {
    id: 'santas-merry-march-parade',
    title: "Santa's Merry March Parade",
    shortLines: ["Santa's Merry", 'March Parade'],
    image: festiveParadeFloatImg,
    alt: 'Festive Christmas parade float with Santa Claus and holiday performers marching through the plaza',
    dateLabel: 'Thursday, 24 December 2026',
    location: 'Felix Plaza',
    description:
      'Experience a joyful Christmas parade filled with festive characters, cheerful music and magical holiday moments.',
  },
  {
    id: 'letter-to-santa',
    title: 'A Letter to Santa',
    shortLines: ['A Letter', 'to Santa'],
    image: childSantaLetterImg,
    alt: 'Child writing a Dear Santa Christmas wish letter surrounded by festive holiday stationery and warm lights',
    dateLabel: '15th – 27th December 2026',
    location: 'Inside Felix Plaza',
    description:
      'Let little ones pen their Christmas wishes and share their festive dreams through a special letter-writing activity for Santa.',
  },
  {
    id: 'roaming-magician',
    title: 'Roaming Magician',
    shortLines: ['Roaming', 'Magician'],
    image: mallMagicImg,
    alt: 'Festive magician performing close-up Christmas magic for delighted guests at Felix Plaza',
    dateLabel: 'Schedule to be announced',
    description:
      'Discover delightful surprises, entertaining magic tricks and moments of wonder during the festive celebrations.',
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

export interface CarnivalCategorySlide {
  id: string;
  category: string;
  image: StaticImageData;
  alt: string;
}

export const CARNIVAL_CATEGORY_SLIDES: CarnivalCategorySlide[] = [
  {
    id: 'apparel',
    category: 'Apparel',
    image: carnivalApparelImg,
    alt: 'Smiling Indian shoppers browsing winter sweaters, knitted cardigans, and festive shawls at a wooden Christmas carnival apparel stall under warm golden fairy lights',
  },
  {
    id: 'footwear',
    category: 'Footwear',
    image: carnivalFootwearImg,
    alt: 'Young Indian shoppers exploring leather boots and embroidered juttis with a smiling Indian vendor at a festive Christmas carnival footwear stall',
  },
  {
    id: 'home-decor',
    category: 'Home Decor',
    image: carnivalHomeDecorImg,
    alt: 'Happy Indian family admiring brass lanterns, hand-painted Christmas ornaments, candles, and wreaths at a Christmas carnival home decor stall',
  },
  {
    id: 'food',
    category: 'Food',
    image: carnivalFoodImg,
    alt: 'Indian families and friends enjoying hot chocolate, churros, and festive winter treats served by an Indian chef at an outdoor Christmas carnival food stall',
  },
];

export const FLEA_MARKET_CONFIG = {
  eyebrow: 'Enjoy Fun Rides & Activities',
  heading: 'THE CHRISTMAS CARNIVAL',
  headingLine1: 'THE CHRISTMAS',
  headingLine2: 'CARNIVAL',
  subtitle:
    'Discover festive shopping, delicious food, exciting rides and joyful Christmas activities at Felix Plaza.',
  categories: ['Apparel', 'Footwear', 'Home Decor', 'Food'],
  supportingText: 'Enjoy Fun Rides & Activities',
  secondaryHeading: 'TWO FESTIVE WEEKENDS',
  location: 'Outdoor Area, Felix Plaza, Sector 82A, Gurugram.',
  ctaLabel: 'EXPLORE THE CHRISTMAS CARNIVAL',
  image: christmasCarnivalImg,
  imageAlt:
    'Outdoor Christmas carnival at twilight featuring festive shopping and food stalls, a glowing decorated Christmas tree with warm golden fairy lights, carnival rides, festive gifts, and families enjoying holiday entertainment',
} as const;

export const FLEA_MARKET_WEEKENDS: FleaMarketWeekend[] = [
  {
    id: 'weekend-03',
    weekendNumber: 'Weekend 03',
    startDay: '19',
    startOrdinal: 'th',
    endDay: '20',
    endOrdinal: 'th',
    dateRangeLabel: '19th – 20th',
    monthYear: 'December 2026',
    days: 'Saturday – Sunday',
    startDate: '2026-12-19',
    endDate: '2026-12-20',
  },
  {
    id: 'weekend-04',
    weekendNumber: 'Weekend 04',
    startDay: '24',
    startOrdinal: 'th',
    endDay: '27',
    endOrdinal: 'th',
    dateRangeLabel: '24th – 27th',
    monthYear: 'December 2026',
    days: 'Thursday – Sunday',
    startDate: '2026-12-24',
    endDate: '2026-12-27',
  },
];

