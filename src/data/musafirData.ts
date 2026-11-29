export const IMAGES = {
  logo: 'https://lh3.googleusercontent.com/aida/ALJJyrAK1I2-qqHkeTcCL4WrKAhOfVKTTXgJtqIfnf4kLuqPGiskMRPR86P70EEMnVUZhjaKi1QDQwlL9CCF9v1C-js11hAWHq6fqdO4GHmVXToHWCte7jwVErlI4_-PInLpzVqjuA6SeF9Ik5ovPQgyyTB7Pns-CnexMHRe-GO6CWvdsKvuEz_dE7VLs37IczrfeJDpAsha4nsS49xO7GPhwpClNK0G2s_3S8HeaD1hfc6H',
  heroBg:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDFSCVBQgyqx25MXT-u7qaLiAAt7bvnoxJurjT8FC5o7UQMqBiRzIsUkMheiDK59HBWvn67suasjA6_8OpK6tHqG_fVKU1hxzYD5ewo4IWDTlaJy5m23guibrXwhV2TiVqYMskR26JKLKLHzAfSnf2Ub6yo6-D0Ce9wI3_WLoYDriqDDhdFMDQireJMhcxDcitoy64wlSh8Xt16XQi7aeKb9GpzwHuk5c6LawOt1cE',
  bikes:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuC0tKxqIjZAyAxApzyqskVH0DjpfND1g5Qxl6h2YvXpBhuGbce24X8dBW5sG_1CTO7rcwpFYshkMX3il9WBNNM4duwDShqoDvFquWdC9m9mRXwFxYmNgH6Z1aLegJWJE70BFPvq3QNcvkCEQ_u6R67ZbZHAxrVJBpRiwnJe2AgXqNpEsFhfcxiUfEx2OydXy9MvE3QI7JDNx7pqSI95HbzD7F46ryLB5p2FE02e_ek',
  rafting:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAdF_ewZu6_9fuwLScP4aSqsmdBxTE9BN6ZZve-6RZwHMbhd_16y8hA1qoal0GfARMQiX_ib7a8G4ux7LLePUJej9mGQT1dtzNEU5WNSaBG1A2u5QJz0fUYJqvvXYgPlkpOgEea1H3tPnYQdBb-mRqlM3OlGWjg37ykk6eU7SSeEbUxPu8W54-n-cA07KTBjeOFoYAizf23d4weCEnvOwem2xX04QY4kdxNEHoY3tg',
  bungee:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCrp_zBqt4JRgNS9CFwIHw-JjKpLCkZnx5F_Czpc6hmGQKqTweg1_CcOKBL_4Ge6_cMsdPRDBUum_C9zAgIMdM0FV1lWvRBpE1aiW2mC9vlUlAXR9RtrSflud8SRLhq0fOk9MJ8nAGc_GwRVMYMBFcQTq1InSafff6AtagiImz2sm4PouXJ1QAl_GWkfZm0vkzmGyEYlR_ppCHGcwVKuousVJ8F11J5AWTbqr3nDdE',
  bus:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCjk-OxPHdsqq7MQW3dP4ehhpdRhMQjx-B9-abEEspxyzssTV-V-HIwdT2puTeX7PQZzlyopNMWKauTFajmL3tokzEYYWu4A3F5aA5iHaoLFpnxJLsnGoiRqAEuhth5gmAHeLNuHtrGNvQFLWnVE7wDif5RFl7e03e5j-1XuUAqsfjI7BoV3hlF2WLMD7MYkfNKBlUP3YeKOAQZniubPpZzMzkVKdzaR8tglICfx70',
  map:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBkebeYQptRn6uOsuKaC_UQ8Xcs1mm8iJ_Rc5ezikZRMNGtJiMgggR5DDQtUYG1snEqwMfyjs_b5rQx9VMAz0g6e3KlHRcHFwPIS1nDk8HJ__NfMjgAW4KzSL2kOTdNjpb21_EJink1Tdr6e_3bPvd5iWtAyVN6YqyQa2TXnJ7wU4mMOj7eodclOIhzMIEcoJON4F9H07IuUD6yMLo9HoJFibXqRnM4FDJW_JViHbo',
};

export type AppPage =
  | 'home'
  | 'adventures-and-rentals'
  | 'river-expeditions'
  | 'packages'
  | 'live-availability';

export type ExpeditionCategory = 'bikes' | 'rafting' | 'bungee' | 'bus' | 'camping';

export interface VariantOption {
  name: string;
  price: number;
  badge: string;
  detail: string;
}

export interface CategoryConfig {
  id: ExpeditionCategory;
  label: string;
  icon: string;
  suffix: string;
  perTraveler: boolean;
  inclusions: string;
  variants: VariantOption[];
}

export const EXPEDITION_CATEGORIES: Record<ExpeditionCategory, CategoryConfig> = {
  bikes: {
    id: 'bikes',
    label: 'Bikes & Scooters',
    icon: 'two_wheeler',
    suffix: '/ day base',
    perTraveler: false,
    inclusions: 'ISI Helmet · 24/7 Roadside Aid · Fuel Support',
    variants: [
      {
        name: 'Royal Enfield Himalayan 411',
        price: 1350,
        badge: 'High-Altitude Ready',
        detail: '411cc · Dual-Channel ABS · Luggage Rack',
      },
      {
        name: 'Classic 350 Stealth Black',
        price: 990,
        badge: 'Most Booked',
        detail: '349cc J-Series · Dual ABS · Highway Cruiser',
      },
      {
        name: 'Honda Activa 6G Premium',
        price: 499,
        badge: 'City & Waterfall Hop',
        detail: '110cc · Fuel Efficient · Under-seat Storage',
      },
      {
        name: 'Hunter 350 Urban Explorer',
        price: 950,
        badge: 'Nimble Cornering',
        detail: '349cc · Lightweight Chassis · Dual Discs',
      },
    ],
  },
  rafting: {
    id: 'rafting',
    label: 'River Rafting',
    icon: 'kayaking',
    suffix: '/ person',
    perTraveler: true,
    inclusions: 'UTDB Life Jacket · Rescue Kayaker · Dry Bag',
    variants: [
      {
        name: 'Shivpuri to NIM Beach (16KM)',
        price: 799,
        badge: 'Grade III–IV Rapids',
        detail: '9 Rapids · Roller Coaster & Golf Course · Cliff Jump',
      },
      {
        name: 'Marine Drive to NIM Beach (24KM)',
        price: 1199,
        badge: 'Full Thrill Run',
        detail: '13 Rapids · Three Blind Mice · Body Surfing',
      },
      {
        name: 'Brahmpuri Family Float (12KM)',
        price: 599,
        badge: 'Beginner Friendly',
        detail: '5 Gentle Rapids · Ideal for First-Timers & Families',
      },
      {
        name: 'Kaudiyala Extreme (36KM)',
        price: 1899,
        badge: 'Grade IV+ Pro',
        detail: 'The Wall Rapid · Half-Day Expedition · Lunch Incl.',
      },
    ],
  },
  bungee: {
    id: 'bungee',
    label: '83m Bungee Jump',
    icon: 'paragliding',
    suffix: '/ jump',
    perTraveler: true,
    inclusions: 'Ex-Army Jump Master · Dare to Jump Certificate · Harness',
    variants: [
      {
        name: '83m Mohan Chatti Bungee Jump',
        price: 3550,
        badge: "India's Highest",
        detail: 'Cantilever Platform · NZ Safety Standard · 83m Drop',
      },
      {
        name: 'Flying Fox Giant Swing Combo',
        price: 4490,
        badge: 'Dual Adrenaline',
        detail: '160 km/h Zip Valley Flight + Giant Swing',
      },
      {
        name: 'Reverse Bungee Ejection',
        price: 1850,
        badge: 'Zero-G Launch',
        detail: 'Human Slingshot · 60m Vertical Rocket Launch',
      },
      {
        name: 'Extreme Trio Pass',
        price: 6250,
        badge: 'Save ₹1,100',
        detail: 'Bungee + Giant Swing + Flying Fox Full Day',
      },
    ],
  },
  bus: {
    id: 'bus',
    label: 'Luxury Bus Connect',
    icon: 'directions_bus',
    suffix: '/ seat',
    perTraveler: true,
    inclusions: 'Nepali Farm Direct Drop · USB Charging · AC Recliner',
    variants: [
      {
        name: 'Delhi to Nepali Farm AC Volvo',
        price: 650,
        badge: 'Overnight Express',
        detail: 'Kashmere Gate ISBT 10:30 PM -> Rishikesh 05:15 AM',
      },
      {
        name: 'Chandigarh Sleeper Express',
        price: 750,
        badge: 'Semi-Sleeper',
        detail: 'Sector 43 Departure · Direct Highway Bypass Drop',
      },
      {
        name: 'Dehradun Fast Shuttle',
        price: 350,
        badge: 'Hourly Departures',
        detail: 'ISBT / Jolly Grant -> Nepali Farm in 25 mins',
      },
      {
        name: 'Jaipur Weekend Connector',
        price: 1150,
        badge: 'Multi-Axle Volvo',
        detail: 'Sindhi Camp Overnight -> Morning Basecamp Arrival',
      },
    ],
  },
  camping: {
    id: 'camping',
    label: 'Riverside Camp Combo',
    icon: 'cabin',
    suffix: '/ night combo',
    perTraveler: true,
    inclusions: '3 Meals + Bonfire · 16km Rafting · Beach Volleyball',
    variants: [
      {
        name: 'Shivpuri Riverside Dome Camp',
        price: 1450,
        badge: 'Best Value Combo',
        detail: 'Private River Access · 16km Rafting + Evening Snacks',
      },
      {
        name: 'Luxury Swiss Tent + Rafting Combo',
        price: 2150,
        badge: 'Attached Washroom',
        detail: 'Cooler Swiss Cottage · All Meals · 16km Whitewater',
      },
      {
        name: 'Mohan Chatti Stargaze Camp',
        price: 1750,
        badge: 'Near Bungee Zone',
        detail: 'Pine Forest Ridge · Acoustic Bonfire · Breakfast',
      },
      {
        name: 'Forest Bonfire Retreat',
        price: 1650,
        badge: 'Quiet Valley',
        detail: 'Hevel River Stream · Waterfall Trek + Dinner',
      },
    ],
  },
};

export const HANDOFF_LOCATIONS = [
  'Nepali Farm Hub (Express 0m)',
  'Doorstep: Tapovan / Laxman Jhula',
  'Rishikesh Railway Stn Drop',
  'Dehradun Airport Handoff',
];

export interface PopularExpedition {
  id: string;
  category: ExpeditionCategory;
  variantName: string;
  topBadge: string;
  topBadgeIcon: string;
  topBadgeClass: string;
  bottomBadge: string;
  bottomBadgeClass: string;
  kicker: string;
  rating: string;
  title: string;
  description: string;
  rateLabel: string;
  price: number;
  unit: string;
  highlightTag: string;
  highlightTagClass: string;
  ctaLabel: string;
  whatsappText: string;
  image: string;
  imageAlt: string;
}

export const POPULAR_EXPEDITIONS: PopularExpedition[] = [
  {
    id: 'enfield-fleet',
    category: 'bikes',
    variantName: 'Classic 350 Stealth Black',
    topBadge: 'Only 3 Left for Tomorrow',
    topBadgeIcon: 'alarm',
    topBadgeClass: 'bg-orange-500 text-white',
    bottomBadge: 'Nepali Farm Fleet Hub',
    bottomBadgeClass: 'text-slate-800',
    kicker: 'TWO WHEELER FLEET',
    rating: '★ 4.96 (640+)',
    title: 'Royal Enfield Classic 350 & Himalayan 411',
    description:
      'Fully serviced adventure bikes with dual ABS. Free sanitised ISI helmet, toolkit, and mountain route cheat-sheet.',
    rateLabel: 'DAILY DISPATCH RATE',
    price: 990,
    unit: '/day',
    highlightTag: 'Zero Dep On Spot',
    highlightTagClass: 'text-sky-700 bg-sky-50 border-sky-200',
    ctaLabel: 'One-Click Reserve',
    whatsappText: 'Reserve Royal Enfield at Nepali Farm',
    image: IMAGES.bikes,
    imageAlt:
      'Royal Enfield Himalayan 411 adventure motorcycle parked beside the turquoise Ganga river gravel bank near Rishikesh',
  },
  {
    id: 'shivpuri-rafting',
    category: 'rafting',
    variantName: 'Shivpuri to NIM Beach (16KM)',
    topBadge: 'Most Thrilling 2026',
    topBadgeIcon: 'verified',
    topBadgeClass: 'bg-sky-600 text-white',
    bottomBadge: 'Limited River Permits Today',
    bottomBadgeClass: 'text-orange-600',
    kicker: 'GRADE III-IV RAPIDS',
    rating: '★ 4.98 (920+)',
    title: 'Shivpuri to NIM Beach Whitewater (16KM / 24KM)',
    description:
      'Features Roller Coaster, Golf Course rapids, 25-ft cliff jumping, and body surfing with IRF-licensed rescue kayakers.',
    rateLabel: 'ALL-INCLUSIVE PASS',
    price: 799,
    unit: '/person',
    highlightTag: 'Govt Gear Incl.',
    highlightTagClass: 'text-sky-700 bg-sky-50 border-sky-200',
    ctaLabel: 'Lock Rafting Slots',
    whatsappText: 'Reserve Shivpuri Rafting 16km',
    image: IMAGES.rafting,
    imageAlt:
      'White water rafting boat surging through turbulent Class IV rapids on the Ganga river near Shivpuri Rishikesh',
  },
  {
    id: 'mohan-chatti-bungee',
    category: 'bungee',
    variantName: '83m Mohan Chatti Bungee Jump',
    topBadge: 'Adrenaline Bucket List',
    topBadgeIcon: 'military_tech',
    topBadgeClass: 'bg-slate-900 text-sky-300',
    bottomBadge: 'Mohan Chatti Zone',
    bottomBadgeClass: 'text-slate-800',
    kicker: "INDIA'S HIGHEST 83M",
    rating: '★ 4.99 (480+)',
    title: "India's Highest 83m Mohan Chatti Bungee Jump",
    description:
      'Engineered to New Zealand safety standards. Operated by ex-army jump masters. Includes official Dare to Jump certificate.',
    rateLabel: 'CONFIRMED SLOT RATE',
    price: 3550,
    unit: '/jump',
    highlightTag: 'Shuttle Avail',
    highlightTagClass: 'text-orange-700 bg-orange-50 border-orange-200',
    ctaLabel: 'Reserve Jump Slot',
    whatsappText: 'Book 83m Bungee Jump Mohan Chatti',
    image: IMAGES.bungee,
    imageAlt:
      'Adventurer bungee jumping off an 83-meter cantilever platform over a green valley gorge in Mohan Chatti Rishikesh',
  },
  {
    id: 'luxury-bus-connect',
    category: 'bus',
    variantName: 'Delhi to Nepali Farm AC Volvo',
    topBadge: 'Express Overnight',
    topBadgeIcon: 'airline_seat_recline_extra',
    topBadgeClass: 'bg-sky-900 text-sky-200',
    bottomBadge: 'Direct Nepali Farm Drop',
    bottomBadgeClass: 'text-primary',
    kicker: 'INTERCITY TRANSIT',
    rating: '★ 4.89 (310+)',
    title: 'Overnight Volvo & Luxury Sleeper Connect',
    description:
      'From Delhi (Kashmere Gate/ISBT), Chandigarh, and Dehradun. Get dropped directly at our Nepali Farm Basecamp to ride instantly.',
    rateLabel: 'STARTING FARE',
    price: 650,
    unit: '/seat',
    highlightTag: 'AC Recliner',
    highlightTagClass: 'text-sky-700 bg-sky-50 border-sky-200',
    ctaLabel: 'Check Bus Timings',
    whatsappText: 'Book Volvo Bus Seat to Rishikesh',
    image: IMAGES.bus,
    imageAlt:
      'Modern luxury multi-axle Volvo bus driving on mountain highway approach to Rishikesh at twilight',
  },
];

export interface RiverRun {
  id: string;
  stretch: string;
  distance: string;
  grade: string;
  duration: string;
  rapidsCount: number;
  highlightRapids: string[];
  price: number;
  slotsLeft: number;
  idealFor: string;
}

export const RIVER_RUNS: RiverRun[] = [
  {
    id: 'brahmpuri-12',
    stretch: 'Brahmpuri to NIM Beach',
    distance: '12 KM',
    grade: 'Grade I–II',
    duration: '1.5 Hours',
    rapidsCount: 5,
    highlightRapids: ['Sweet Sixteen', 'Body Surfing Zone', 'Double Trouble'],
    price: 599,
    slotsLeft: 14,
    idealFor: 'First-timers, families, & non-swimmers',
  },
  {
    id: 'shivpuri-16',
    stretch: 'Shivpuri to NIM Beach',
    distance: '16 KM',
    grade: 'Grade III–IV',
    duration: '2.5 Hours',
    rapidsCount: 9,
    highlightRapids: ['Roller Coaster', 'Golf Course', 'Club House', '25ft Cliff Jump'],
    price: 799,
    slotsLeft: 6,
    idealFor: 'Most popular thrill run with big waves',
  },
  {
    id: 'marine-24',
    stretch: 'Marine Drive to NIM Beach',
    distance: '24 KM',
    grade: 'Grade III+–IV',
    duration: '3.5 Hours',
    rapidsCount: 13,
    highlightRapids: ['Three Blind Mice', 'Crossfire', 'Roller Coaster', 'Golf Course'],
    price: 1199,
    slotsLeft: 5,
    idealFor: 'Groups seeking maximum river time',
  },
  {
    id: 'kaudiyala-36',
    stretch: 'Kaudiyala to NIM Beach',
    distance: '36 KM',
    grade: 'Grade IV+',
    duration: '5 Hours',
    rapidsCount: 17,
    highlightRapids: ['The Wall (Class IV+)', 'Daniels Dip', 'Three Blind Mice'],
    price: 1899,
    slotsLeft: 4,
    idealFor: 'Experienced rafters & hardcore adrenaline',
  },
];

export interface TravelPackage {
  id: string;
  name: string;
  duration: string;
  tagline: string;
  price: number;
  originalPrice: number;
  inclusions: string[];
  category: ExpeditionCategory;
  variantName: string;
  badge: string;
}

export const PACKAGES_DATA: TravelPackage[] = [
  {
    id: 'weekend-ganga-thrill',
    name: 'Rishikesh Weekend Thrill Combo',
    duration: '2 Days / 1 Night',
    tagline: '16km Shivpuri Rafting + Riverside Camp + Activa 6G / Classic 350 Dispatch',
    price: 2390,
    originalPrice: 2950,
    inclusions: [
      '16KM Shivpuri Rafting with rescue kayaker',
      '1 Night Riverside Dome Camp (3 meals + bonfire)',
      '24-Hour Scooty or Bike add-on at Nepali Farm',
      'Free Ganga Aarti sunset route map',
    ],
    category: 'camping',
    variantName: 'Shivpuri Riverside Dome Camp',
    badge: 'Best Seller',
  },
  {
    id: 'chopta-tungnath-rider',
    name: 'Chopta–Tungnath Himalayan Rider Pack',
    duration: '3 Days / 2 Nights',
    tagline: 'Himalayan 411 + Dual ISI Helmets + Bungee Cord + Saddle Bag Prep',
    price: 3890,
    originalPrice: 4450,
    inclusions: [
      'Royal Enfield Himalayan 411 (3 Days)',
      'Pre-ride clutch & brake altitude calibration',
      'Puncture repair kit & bungee luggage cords',
      'Offline Garhwal fuel & homestay map',
    ],
    category: 'bikes',
    variantName: 'Royal Enfield Himalayan 411',
    badge: 'Rider Favorite',
  },
  {
    id: 'adrenaline-bungee-raft',
    name: '83m Bungee + 24KM Rapids Extreme Pass',
    duration: '1 Full Action Day',
    tagline: 'Conquer India’s Highest Cantilever Jump & Marine Drive Whitewater in one day',
    price: 4590,
    originalPrice: 5150,
    inclusions: [
      '83m Mohan Chatti Bungee Jump confirmed slot',
      '24KM Marine Drive Rafting with cliff jump',
      'Nepali Farm to Mohan Chatti shuttle coordination',
      'Dare to Jump official certificate',
    ],
    category: 'bungee',
    variantName: '83m Mohan Chatti Bungee Jump',
    badge: 'Save ₹560',
  },
];

export interface LiveSlotItem {
  id: string;
  category: ExpeditionCategory;
  title: string;
  hub: string;
  window: string;
  remaining: number;
  capacity: number;
  price: number;
  unit: string;
  status: 'Fast Filling' | 'Ready Now' | 'Limited Permits';
  variantName: string;
}

export const INITIAL_LIVE_SLOTS: LiveSlotItem[] = [
  {
    id: 'slot-himalayan',
    category: 'bikes',
    title: 'Royal Enfield Himalayan 411 (BS6)',
    hub: 'Nepali Farm Bay #2',
    window: 'Ready in 10 mins',
    remaining: 2,
    capacity: 8,
    price: 1350,
    unit: '/day',
    status: 'Fast Filling',
    variantName: 'Royal Enfield Himalayan 411',
  },
  {
    id: 'slot-classic',
    category: 'bikes',
    title: 'Classic 350 Stealth Black',
    hub: 'Nepali Farm Bay #1',
    window: 'Ready in 10 mins',
    remaining: 4,
    capacity: 12,
    price: 990,
    unit: '/day',
    status: 'Ready Now',
    variantName: 'Classic 350 Stealth Black',
  },
  {
    id: 'slot-activa',
    category: 'bikes',
    title: 'Honda Activa 6G Premium',
    hub: 'Nepali Farm / Tapovan',
    window: 'Immediate Dispatch',
    remaining: 6,
    capacity: 18,
    price: 499,
    unit: '/day',
    status: 'Ready Now',
    variantName: 'Honda Activa 6G Premium',
  },
  {
    id: 'slot-raft-morning',
    category: 'rafting',
    title: 'Shivpuri 16KM — Morning Batch (09:30 AM)',
    hub: 'Shivpuri Launch Point',
    window: '09:30 AM – 12:00 PM',
    remaining: 5,
    capacity: 16,
    price: 799,
    unit: '/person',
    status: 'Limited Permits',
    variantName: 'Shivpuri to NIM Beach (16KM)',
  },
  {
    id: 'slot-raft-afternoon',
    category: 'rafting',
    title: 'Marine Drive 24KM — Midday Run (12:30 PM)',
    hub: 'Marine Drive Checkpost',
    window: '12:30 PM – 04:00 PM',
    remaining: 7,
    capacity: 16,
    price: 1199,
    unit: '/person',
    status: 'Fast Filling',
    variantName: 'Marine Drive to NIM Beach (24KM)',
  },
  {
    id: 'slot-bungee-11',
    category: 'bungee',
    title: '83m Bungee Jump — 11:00 AM Window',
    hub: 'Mohan Chatti Platform',
    window: '11:00 AM – 01:00 PM',
    remaining: 3,
    capacity: 10,
    price: 3550,
    unit: '/jump',
    status: 'Fast Filling',
    variantName: '83m Mohan Chatti Bungee Jump',
  },
  {
    id: 'slot-volvo-night',
    category: 'bus',
    title: 'Delhi ISBT -> Nepali Farm AC Volvo',
    hub: 'Kashmere Gate Bay 4',
    window: '10:30 PM Departure',
    remaining: 8,
    capacity: 40,
    price: 650,
    unit: '/seat',
    status: 'Ready Now',
    variantName: 'Delhi to Nepali Farm AC Volvo',
  },
];

export interface ReviewItem {
  id: string;
  tripTag: string;
  quote: string;
  initials: string;
  avatarBg: string;
  name: string;
  subtitle: string;
}

export const INITIAL_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    tripTag: 'Chopta Circuit',
    quote:
      '“Rented the Himalayan 411 for 3 days to Chopta and Tungnath. Smooth as butter. The Nepali Farm team even gave us bungee tips and adjusted the clutch for high-altitude climbing before handoff!”',
    initials: 'RM',
    avatarBg: 'bg-sky-100 text-sky-700',
    name: 'Rohan M.',
    subtitle: 'Bangalore • Verified Himalayan Rider',
  },
  {
    id: 'rev-2',
    tripTag: '24KM Marine Drive',
    quote:
      '“Did the 24km rafting from Marine Drive down to Rishikesh. The guides were unbelievable professionals—they let us cliff jump twice and kept our group in high spirits through the biggest rapids!”',
    initials: 'SF',
    avatarBg: 'bg-orange-100 text-secondary',
    name: 'Simran & Friends',
    subtitle: 'Delhi • Class IV Rapids Expedition',
  },
  {
    id: 'rev-3',
    tripTag: 'Solo Bike Rental',
    quote:
      '“Spontaneous solo trip. Sent a WhatsApp at 8:00 AM, arrived at Nepali Farm, and was riding along the Ganga by 8:30 AM. Zero hassles, brand new helmet, cleanest process ever.”',
    initials: 'AK',
    avatarBg: 'bg-slate-100 text-slate-800',
    name: 'Arjun K.',
    subtitle: 'Mumbai • Solo Classic 350 Rental',
  },
];

export const FAQS = [
  {
    id: 'faq-1',
    question: 'What documents are required to rent a motorcycle or scooty?',
    answer:
      'You only need an original valid Driving License (Motorcycle with Gear for bikes, or non-gear for scooties) and one government photo ID proof (Aadhaar or Voter ID). We take zero security deposit on Indian ID verified rentals.',
  },
  {
    id: 'faq-2',
    question: 'Can beginners and non-swimmers do the Shivpuri 16km rafting?',
    answer:
      'Yes, absolutely. Over 75% of our rafters are non-swimmers. You will be equipped with high-buoyancy life jackets (US Coast Guard approved equivalent) and an international rescue-certified river guide commands each raft.',
  },
  {
    id: 'faq-3',
    question: 'Why should I pick up my bike at Nepali Farm instead of Tapovan?',
    answer:
      'Nepali Farm sits right at the Rishikesh-Haridwar-Dehradun bypass junction. By collecting your vehicle here, you skip 60-90 minutes of chaotic Rishikesh city market traffic and immediately hit the wide mountain highway towards Badrinath/Kedarnath routes or Shivpuri rafting spots.',
  },
  {
    id: 'faq-4',
    question: 'What is your cancellation and weather refund policy?',
    answer:
      'We offer 100% free date rescheduling. In case the river authority halts rafting due to water discharge, or weather prevents jumps, you receive an immediate 100% refund with zero cancellation deductions.',
  },
];

export interface BookingDraft {
  category: ExpeditionCategory;
  variantName: string;
  date: string;
  travelers: number;
  handoffLocation: string;
  promoCode: string;
}

export interface SavedPass extends BookingDraft {
  passId: string;
  customerName: string;
  phone: string;
  totalPrice: number;
  createdAt: string;
  status: 'Confirmed Slot' | 'Enquiry Locked';
}
