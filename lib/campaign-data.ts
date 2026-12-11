import type { StaticImageData } from 'next/image';
import festiveCarolersImg from '@/src/assets/images/Festive Mall Christmas Carolers.png';
import festiveElvesImg from '@/src/assets/images/Festive Elves at the Christmas Tree.png';
import festiveParadeFloatImg from '@/src/assets/images/Festive Christmas Parade Float.png';
import santasFestiveDogImg from '@/src/assets/images/Santa’s Festive Dog Holiday Portrait.png';
import festiveSantaFamilyImg from '@/src/assets/images/Festive Mall Santa Family Portrait.png';
import childSantaLetterImg from '@/src/assets/images/Child Writing a Dear Santa Letter.png';
import mallMagicImg from '@/src/assets/images/Mall Magic_ A Festive Christmas Performance.png';
import digitalPhotoBoothImg from '@/src/assets/images/digital_photo_booth_1796967685747.jpg';
import instrumentalTrioImg from '@/src/assets/images/instrumental_trio_1796967685664.jpg';
import emceeHostImg from '@/src/assets/images/indian_festive_emcee_host_1796969171714.jpg';
import photoGiveawaysImg from '@/src/assets/images/indian_photo_print_giveaways_1796969173231.jpg';
import treeLightingImg from '@/src/assets/images/tree_lighting_ceremony_1796967685607.jpg';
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

export interface ExperienceSession {
  date: string;
  timing: string;
}

export interface ChristmasExperience {
  id: string;
  title: string;
  shortLines: [string, string];
  image: string | StaticImageData;
  alt: string;
  /** ISO date strings (YYYY-MM-DD, Asia/Kolkata) used for date filtering */
  dates: string[];
  dateLabel: string;
  timingLabel: string;
  durationLabel?: string;
  quantityLabel?: string;
  sessions?: ExperienceSession[];
  location: string;
  description: string;
  status: 'confirmed' | 'unconfirmed';
}

export interface EventDateFilter {
  id: string;
  label: string;
  subMonth?: string;
  subDate?: string;
  subWeekday?: string;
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

export const EVENT_DATE_FILTERS: EventDateFilter[] = [
  { id: 'all', label: 'All Events' },
  { id: '2026-12-18', label: '18 DEC FRI', subMonth: 'DEC', subDate: '18', subWeekday: 'FRI' },
  { id: '2026-12-19', label: '19 DEC SAT', subMonth: 'DEC', subDate: '19', subWeekday: 'SAT' },
  { id: '2026-12-20', label: '20 DEC SUN', subMonth: 'DEC', subDate: '20', subWeekday: 'SUN' },
  { id: '2026-12-24', label: '24 DEC THU', subMonth: 'DEC', subDate: '24', subWeekday: 'THU' },
  { id: '2026-12-25', label: '25 DEC FRI', subMonth: 'DEC', subDate: '25', subWeekday: 'FRI' },
];

/**
 * All 12 scheduled event entries ordered in 6 slide pairs for All Events:
 * Slide 01: Santa & Santarina Meet & Greet (18 Dec) + Emcee
 * Slide 02: Digital Photo Booth + Photo Print Giveaways
 * Slide 03: Sound & Light + International Instrumental Trio
 * Slide 04: Christmas Carol Singing (19 Dec) + A Letter to Santa (19-20 Dec)
 * Slide 05: Elf Flash Mob (20 Dec) + Roaming Magician (24 Dec)
 * Slide 06: Santa's Merry March Parade (24 Dec) + Santa & Santarina Meet & Greet (25 Dec)
 */
export const CHRISTMAS_EXPERIENCES: ChristmasExperience[] = [
  // Slide 01
  {
    id: 'santa-santarina-meet-greet-18',
    title: 'Santa & Santarina Meet & Greet',
    shortLines: ['Santa & Santarina', 'Meet & Greet'],
    image: festiveSantaFamilyImg,
    alt: 'Festive Santa Claus greeting a joyful family for a Christmas portrait at Felix Plaza',
    dates: ['2026-12-18'],
    dateLabel: 'Friday, 18 December 2026',
    timingLabel: '5:00 PM – 7:00 PM',
    durationLabel: '2 hours duration',
    location: 'Felix Plaza, Sector 82A, Gurugram.',
    description:
      'Meet Santa and Santarina, share festive smiles and capture memorable Christmas moments with your loved ones.',
    status: 'confirmed',
  },
  {
    id: 'emcee',
    title: 'Emcee',
    shortLines: ['Emcee', 'Live Host'],
    image: emceeHostImg,
    alt: 'Professional event host speaking on stage with wireless microphone during Christmas celebrations at Felix Plaza',
    dates: ['2026-12-18'],
    dateLabel: 'Friday, 18 December 2026',
    timingLabel: '4:00 PM – 8:00 PM',
    durationLabel: '4 hours duration',
    location: 'Felix Plaza, Sector 82A, Gurugram.',
    description:
      'Enjoy festive entertainment and audience engagement with a live event host.',
    status: 'confirmed',
  },

  // Slide 02
  {
    id: 'digital-photo-booth',
    title: 'Digital Photo Booth',
    shortLines: ['Digital', 'Photo Booth'],
    image: digitalPhotoBoothImg,
    alt: 'Happy Indian family posing with festive Christmas props inside a warmly lit digital photo booth at Felix Plaza',
    dates: ['2026-12-18'],
    dateLabel: 'Friday, 18 December 2026',
    timingLabel: '4:00 PM – 8:00 PM',
    durationLabel: '4 hours duration',
    location: 'Felix Plaza, Sector 82A, Gurugram.',
    description:
      'Capture special festive memories at the Christmas digital photo booth.',
    status: 'confirmed',
  },
  {
    id: 'photo-print-giveaways',
    title: 'Photo Print Giveaways',
    shortLines: ['Photo Print', 'Giveaways'],
    image: photoGiveawaysImg,
    alt: 'Stack of glossy printed Christmas photo keepsakes and polaroid festive family portraits on decorated holiday table',
    dates: ['2026-12-18'],
    dateLabel: 'Friday, 18 December 2026',
    timingLabel: 'Available during event hours',
    quantityLabel: '100 photo prints available',
    location: 'Felix Plaza, Sector 82A, Gurugram.',
    description:
      'Take home a printed photograph of your Christmas celebration. (100 photo prints available). Exact timing is not specified.',
    status: 'confirmed',
  },

  // Slide 03
  {
    id: 'tree-lighting-ceremony',
    title: 'Tree Lighting Ceremony',
    shortLines: ['Tree Lighting', 'Ceremony'],
    image: treeLightingImg,
    alt: 'Grand Christmas Tree Lighting Ceremony glowing with warm golden fairy lights and holiday decorations at Felix Plaza',
    dates: ['2026-12-18'],
    dateLabel: 'Friday, 18 December 2026',
    timingLabel: 'Evening celebration',
    durationLabel: '5 hours duration',
    location: 'Felix Plaza, Sector 82A, Gurugram.',
    description:
      'Experience the grand Christmas Tree Lighting Ceremony with spectacular festive illuminations, Santa & Santarina, and joyful celebrations.',
    status: 'confirmed',
  },
  {
    id: 'international-instrumental-trio',
    title: 'International Instrumental Trio',
    shortLines: ['International', 'Instrumental Trio'],
    image: instrumentalTrioImg,
    alt: 'Three musicians in elegant festive attire performing acoustic Christmas melodies beneath warm golden fairy lights at Felix Plaza',
    dates: ['2026-12-18'],
    dateLabel: 'Friday, 18 December 2026',
    timingLabel: '4:00 PM – 6:00 PM',
    durationLabel: '2 hours duration',
    location: 'Felix Plaza, Sector 82A, Gurugram.',
    description:
      'Enjoy a live instrumental performance by international musicians.',
    status: 'confirmed',
  },

  // Slide 04
  {
    id: 'christmas-carol-singing',
    title: 'Christmas Carol Singing',
    shortLines: ['Christmas', 'Carol Singing'],
    image: festiveCarolersImg,
    alt: 'Festive mall Christmas carolers singing holiday harmonies beneath warm Christmas lights',
    dates: ['2026-12-19'],
    dateLabel: 'Saturday, 19 December 2026',
    timingLabel: '5:00 PM – 7:00 PM',
    durationLabel: '2 hours duration',
    location: 'Felix Plaza, Sector 82A, Gurugram.',
    description:
      'Enjoy live Christmas carols performed by a group of 4–5 performers in front of the festive installations.',
    status: 'confirmed',
  },
  {
    id: 'letter-to-santa',
    title: 'A Letter to Santa',
    shortLines: ['A Letter', 'to Santa'],
    image: childSantaLetterImg,
    alt: 'Child writing a Dear Santa Christmas wish letter surrounded by festive holiday stationery and warm lights',
    dates: ['2026-12-19', '2026-12-20'],
    dateLabel: '19–20 December 2026',
    timingLabel: '2:00 PM – 8:00 PM',
    durationLabel: '6 hours daily duration',
    sessions: [
      {
        date: 'Saturday, 19 December 2026',
        timing: '2:00 PM – 8:00 PM',
      },
      {
        date: 'Sunday, 20 December 2026',
        timing: '2:00 PM – 8:00 PM',
      },
    ],
    location: 'Felix Plaza, Sector 82A, Gurugram.',
    description:
      'Let children write their special Christmas wishes in a letter to Santa.',
    status: 'confirmed',
  },

  // Slide 05
  {
    id: 'elf-flash-mob',
    title: 'Elf Flash Mob',
    shortLines: ['Elf', 'Flash Mob'],
    image: festiveElvesImg,
    alt: 'Cheerful elves gathered beside a sparkling Christmas tree at Felix Plaza',
    dates: ['2026-12-20'],
    dateLabel: 'Sunday, 20 December 2026',
    timingLabel: '4:00 PM – 6:00 PM',
    durationLabel: '2 hours duration',
    location: 'Felix Plaza, Sector 82A, Gurugram.',
    description:
      'Enjoy an energetic festive flash mob featuring 10 artists.',
    status: 'confirmed',
  },
  {
    id: 'roaming-magician',
    title: 'Roaming Magician',
    shortLines: ['Roaming', 'Magician'],
    image: mallMagicImg,
    alt: 'Festive magician performing close-up Christmas magic for delighted guests at Felix Plaza',
    dates: ['2026-12-24'],
    dateLabel: 'Thursday, 24 December 2026',
    timingLabel: '4:00 PM – 6:00 PM',
    durationLabel: '2 hours duration',
    location: 'Felix Plaza, Sector 82A, Gurugram.',
    description:
      'Enjoy entertaining magic performances and festive surprises.',
    status: 'confirmed',
  },

  // Slide 06
  {
    id: 'santas-merry-march-parade',
    title: "Santa's Merry March Parade",
    shortLines: ["Santa's Merry", 'March Parade'],
    image: festiveParadeFloatImg,
    alt: 'Festive Christmas parade float with Santa Claus and holiday performers marching through the plaza',
    dates: ['2026-12-24'],
    dateLabel: 'Thursday, 24 December 2026',
    timingLabel: '5:00 PM – 7:00 PM',
    durationLabel: '2 hours duration',
    location: 'Felix Plaza, Sector 82A, Gurugram.',
    description:
      'Experience a festive parade featuring 10 international artists, including Santa, Santarina, elves and soldiers.',
    status: 'confirmed',
  },
  {
    id: 'santa-santarina-meet-greet-25',
    title: 'Santa & Santarina Meet & Greet',
    shortLines: ['Santa & Santarina', 'Meet & Greet'],
    image: festiveSantaFamilyImg,
    alt: 'Festive Santa Claus greeting a joyful family for a Christmas portrait at Felix Plaza',
    dates: ['2026-12-25'],
    dateLabel: 'Friday, 25 December 2026',
    timingLabel: '5:00 PM – 7:00 PM',
    durationLabel: '2 hours duration',
    location: 'Felix Plaza, Sector 82A, Gurugram.',
    description:
      'Celebrate Christmas Day with Santa and Santarina.',
    status: 'confirmed',
  },
];

/**
 * Retained in structured project data but excluded from the public carousel
 * until an official schedule and timing are confirmed.
 */
export const UNCONFIRMED_EXPERIENCES: ChristmasExperience[] = [
  {
    id: 'christmas-pet-show',
    title: 'Christmas Pet Show',
    shortLines: ['Christmas', 'Pet Show'],
    image: santasFestiveDogImg,
    alt: 'Adorable dog dressed in festive Santa holiday attire at the Felix Plaza Christmas Pet Show',
    dates: [],
    dateLabel: 'Schedule to be confirmed',
    timingLabel: 'To be confirmed',
    location: 'Felix Plaza, Sector 82A, Gurugram.',
    description:
      'Celebrate the festive season with adorable furry companions and enjoy a delightful Christmas dog show at Felix Plaza.',
    status: 'unconfirmed',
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
