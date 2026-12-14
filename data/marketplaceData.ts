export interface NavLinkItem {
  label: string;
  href: string;
}

export interface CategoryItem {
  id: string;
  name: string;
  shortDescription: string;
  filterGroup: 'livestock' | 'produce' | 'feeds-vet' | 'supplies-services';
  image?: string;
  accentTone: string;
  sampleFocus: string;
}

export interface SampleListing {
  id: string;
  title: string;
  categoryLabel: string;
  filterGroup: 'livestock' | 'produce' | 'feeds-vet' | 'supplies-services';
  price: string;
  unit: string;
  location: string;
  image: string;
  imageAlt: string;
  kicker: 'Featured Sample' | 'Trending Sample' | 'Illustrative Listing';
  seller: {
    name: string;
    business: string;
    initials: string;
    rating: string;
    reviewCount: number;
    followers: number;
    memberSince: string;
  };
  description: string;
  highlights: string[];
}

export interface PlatformFeature {
  id: string;
  number: string;
  title: string;
  description: string;
  outcome: string;
  iconName: 'Search' | 'PlusCircle' | 'MessageSquare' | 'UserCheck' | 'Wallet' | 'TrendingUp';
}

export interface TimelineStep {
  step: string;
  title: string;
  description: string;
  detail: string;
}

export interface ImpactMetric {
  id: string;
  numericValue?: number;
  suffix?: string;
  displayLabel: string;
  label: string;
  detail: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  organization: string;
  location: string;
  rating: number;
  quote: string;
  outcome: string;
  avatarImage?: string;
  initials: string;
}

export interface AppScreenSlide {
  id: 'home' | 'categories' | 'listing' | 'chat-wallet';
  label: string;
  title: string;
  caption: string;
  notificationTitle: string;
  notificationMeta: string;
}

export const GENERATED_IMAGES = {
  heroFarm: '/assets/images/hero_agros_farm_1796641741412.jpg',
  livestockCattle: '/assets/images/listing_livestock_cattle_1796641742533.jpg',
  freshProduce: '/assets/images/listing_fresh_produce_1796641741540.jpg',
  poultryFeed: '/assets/images/listing_poultry_feed_1796641742576.jpg',
  farmSupplies: '/assets/images/category_farm_supplies_1796641743344.jpg',
  farmerPortrait: '/assets/images/testimonial_farmer_portrait_1796641742690.jpg',
} as const;

export const HERO_MEDIA_CONFIG = {
  /** Drop in an MP4/WebM farmland video URL (e.g. '/media/farmland.mp4') */
  videoUrl: '/assets/Drone_animating_vineyard_landscape_2e09cb0d.mp4',
  /** Or drop in an animated farmland GIF URL (e.g. '/media/farmland.gif') */
  gifUrl: '/assets/Drone_animating_vineyard_landscape_2e09cb0d.gif',
  /** High-resolution farmland poster/fallback image */
  fallbackImage: GENERATED_IMAGES.heroFarm,
  desktopVideoUrl:
    '/assets/Floating_agricultural_island_ani…_84e8b790.mp4',
  mobileVideoUrl:
    '/assets/Floating_agricultural_island_ani…_7f387c1e.mp4',
  alt: 'Sunlit green farmland rows, pastures, and grazing livestock',
  alt0: 'Floating agricultural island ecosystem illustrating connected farms, crops, and livestock markets across Nigeria',

} as const;



export const STORE_CONFIG = {
  googlePlayUrl: 'https://play.google.com/store',
  appStoreUrl: 'https://www.apple.com/app-store/',
  isPlaceholderUrl: true,
} as const;

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Contact', href: '#contact' },
];

export const AGRICULTURAL_CATEGORIES: CategoryItem[] = [
  {
    id: 'livestock',
    name: 'Livestock & Animals',
    shortDescription: 'Dairy cattle, goats, sheep, poultry, and breeding stock listed directly by herd owners.',
    filterGroup: 'livestock',
    image: GENERATED_IMAGES.livestockCattle,
    accentTone: 'bg-primary/10 text-primary',
    sampleFocus: 'Cattle · Goats · Poultry',
  },
  {
    id: 'feeds',
    name: 'Animal Feeds',
    shortDescription: 'Balanced dairy meals, poultry mash, hay bales, silage, and mineral supplements.',
    filterGroup: 'feeds-vet',
    image: GENERATED_IMAGES.poultryFeed,
    accentTone: 'bg-secondary/15 text-secondary',
    sampleFocus: 'Grains · Pellets · Silage',
  },
  {
    id: 'veterinary',
    name: 'Veterinary Medicines',
    shortDescription: 'Licensed animal health care, dewormers, vitamins, and livestock hygiene essentials.',
    filterGroup: 'feeds-vet',
    accentTone: 'bg-primary/10 text-primary',
    sampleFocus: 'Care Kits · Supplements',
  },
  {
    id: 'fruits-veg',
    name: 'Fruits & Vegetables',
    shortDescription: 'Fresh seasonal tomatoes, leafy greens, avocados, and orchard harvests straight from growers.',
    filterGroup: 'produce',
    image: GENERATED_IMAGES.freshProduce,
    accentTone: 'bg-secondary/15 text-secondary',
    sampleFocus: 'Tomatoes · Greens · Fruit',
  },
  {
    id: 'farm-produce',
    name: 'Farm Produce',
    shortDescription: 'Bulk maize, dry beans, rice, root tubers, and cured grains for regional buyers.',
    filterGroup: 'produce',
    image: GENERATED_IMAGES.heroFarm,
    accentTone: 'bg-primary/10 text-primary',
    sampleFocus: 'Maize · Grains · Tubers',
  },
  {
    id: 'mating-services',
    name: 'Mating Services',
    shortDescription: 'Pedigree sire availability, artificial insemination scheduling, and herd genetics.',
    filterGroup: 'livestock',
    accentTone: 'bg-secondary/15 text-secondary',
    sampleFocus: 'Pedigree Sires · Breeding',
  },
  {
    id: 'agri-supplies',
    name: 'Agricultural Supplies',
    shortDescription: 'Drip irrigation lines, certified seeds, nursery trays, fencing, and field tools.',
    filterGroup: 'supplies-services',
    image: GENERATED_IMAGES.farmSupplies,
    accentTone: 'bg-primary/10 text-primary',
    sampleFocus: 'Irrigation · Seeds · Tools',
  },
  {
    id: 'other-farming',
    name: 'Other Farming Products',
    shortDescription: 'Organic compost, packaging crates, greenhouse sheeting, and farm equipment.',
    filterGroup: 'supplies-services',
    accentTone: 'bg-secondary/15 text-secondary',
    sampleFocus: 'Compost · Crates · Gear',
  },
];

export const SAMPLE_LISTINGS: SampleListing[] = [
  {
    id: 'sample-friesian-heifer',
    title: 'In-Calf Friesian Dairy Heifer & Herd Lot',
    categoryLabel: 'Livestock & Animals',
    filterGroup: 'livestock',
    price: '$1,150',
    unit: 'per head (sample)',
    location: 'Nakuru Highlands',
    image: GENERATED_IMAGES.livestockCattle,
    imageAlt: 'Healthy Friesian dairy cows and Boer goats grazing on a sunlit green pasture',
    kicker: 'Featured Sample',
    seller: {
      name: 'Samuel Kiprop',
      business: 'Rift Valley Dairy & Herd',
      initials: 'SK',
      rating: '4.9',
      reviewCount: 38,
      followers: 240,
      memberSince: '2024',
    },
    description:
      'Illustrative sample listing showcasing how dairy farmers present pedigree details, vaccination logs, and direct pasture pickup arrangements inside EmilyAgros.',
    highlights: [
      'Pasture-raised herd with documented feeding schedule',
      'Direct seller chat for farm inspection scheduling',
      'Flexible single-head or multi-herd buyer enquiries',
    ],
  },
  {
    id: 'sample-vine-tomatoes-maize',
    title: 'Fresh Vine Tomatoes & Sweet Maize Harvest',
    categoryLabel: 'Fruits & Vegetables',
    filterGroup: 'produce',
    price: '$42',
    unit: 'per 40kg crate (sample)',
    location: 'Eldoret Market Belt',
    image: GENERATED_IMAGES.freshProduce,
    imageAlt: 'Fresh ripe red tomatoes, sweet maize cobs, and crisp leafy vegetables in wooden crates',
    kicker: 'Trending Sample',
    seller: {
      name: 'Grace Wanjiku',
      business: 'Greenridge Fresh Growers',
      initials: 'GW',
      rating: '4.8',
      reviewCount: 54,
      followers: 315,
      memberSince: '2024',
    },
    description:
      'Illustrative sample listing demonstrating farm-gate produce crates priced for wholesale grocers, hospitality kitchens, and regional produce aggregators.',
    highlights: [
      'Sorted grade-A crates packed morning of dispatch',
      'Bulk order negotiation via in-app messaging',
      'Clear harvest location and pickup window details',
    ],
  },
  {
    id: 'sample-poultry-feed-pack',
    title: 'Rhode Island Red Layers & Fortified Grain Feed',
    categoryLabel: 'Animal Feeds',
    filterGroup: 'feeds-vet',
    price: '$34',
    unit: 'per 50kg sack (sample)',
    location: 'Thika Agri-Hub',
    image: GENERATED_IMAGES.poultryFeed,
    imageAlt: 'Free-range Rhode Island Red chickens alongside burlap sacks of crushed grain and feed pellets',
    kicker: 'Featured Sample',
    seller: {
      name: 'David Omondi',
      business: 'Sunbelt Feeds & Poultry',
      initials: 'DO',
      rating: '4.9',
      reviewCount: 29,
      followers: 190,
      memberSince: '2025',
    },
    description:
      'Illustrative sample listing showing how feed millers and poultry breeders publish nutrient breakdowns, sack quantities, and recurring farm supply terms.',
    highlights: [
      'Balanced protein pellets and crushed golden maize',
      'Compatible with smallholder and commercial flocks',
      'Direct bulk pricing enquiries with seller profile access',
    ],
  },
  {
    id: 'sample-irrigation-vet-kit',
    title: 'Drip Irrigation Coil & Herd Care Supply Bundle',
    categoryLabel: 'Agricultural Supplies',
    filterGroup: 'supplies-services',
    price: '$185',
    unit: 'per complete kit (sample)',
    location: 'Naivasha Corridor',
    image: GENERATED_IMAGES.farmSupplies,
    imageAlt: 'Drip irrigation coils, soil amendments, veterinary care kits, and seed packets on timber shelves',
    kicker: 'Illustrative Listing',
    seller: {
      name: 'Miriam Achieng',
      business: 'Acreline Agro-Supplies',
      initials: 'MA',
      rating: '4.7',
      reviewCount: 21,
      followers: 165,
      memberSince: '2025',
    },
    description:
      'Illustrative sample listing illustrating how agricultural supply stores present irrigation tubing, organic soil inputs, and livestock care kits in one storefront.',
    highlights: [
      'Quarter-acre drip tubing with fittings included',
      'Bundled seed packets and basic herd care supplies',
      'Storefront follow & wallet settlement support',
    ],
  },
];

export const PLATFORM_FEATURES: PlatformFeature[] = [
  {
    id: 'browse-listings',
    number: '01',
    title: 'Browse Agricultural Listings',
    description:
      'Filter across livestock, animal feeds, veterinary medicines, fresh produce, mating services, and supplies with clear locations and pricing.',
    outcome: 'Find exact farm inputs faster',
    iconName: 'Search',
  },
  {
    id: 'sell-products',
    number: '02',
    title: 'Sell Your Products',
    description:
      'Publish rich product listings in minutes with photography, unit pricing, descriptions, stock notes, and regional pickup locations.',
    outcome: 'Reach buyers beyond local markets',
    iconName: 'PlusCircle',
  },
  {
    id: 'direct-messaging',
    number: '03',
    title: 'Direct Messaging',
    description:
      'Message buyers and sellers inside the app to verify product availability, ask herd or crop questions, and negotiate fair deal terms.',
    outcome: 'Faster farm-to-buyer negotiations',
    iconName: 'MessageSquare',
  },
  {
    id: 'seller-profiles',
    number: '04',
    title: 'Seller Profiles',
    description:
      'Explore dedicated seller storefronts displaying active listings, buyer reviews, follower counts, and recent marketplace activity.',
    outcome: 'Build repeat agricultural trade',
    iconName: 'UserCheck',
  },
  {
    id: 'wallet-management',
    number: '05',
    title: 'Wallet Management',
    description:
      'Track wallet balances, review account activity, and keep agricultural marketplace transactions organized from one mobile dashboard.',
    outcome: 'Clear visibility over account funds',
    iconName: 'Wallet',
  },
  {
    id: 'featured-listings',
    number: '06',
    title: 'Featured Listings',
    description:
      'Discover trending seasonal harvests and promoted agricultural stock highlighted at the top of category feeds.',
    outcome: 'Spot high-demand regional supply',
    iconName: 'TrendingUp',
  },
];

export const HOW_IT_WORKS_STEPS: TimelineStep[] = [
  {
    step: '01',
    title: 'Create Your Account',
    description: 'Register and set up your EmilyAgros profile as an individual farmer, agricultural supplier, or regional buyer.',
    detail: 'Add your farm location, contact preferences, and storefront bio.',
  },
  {
    step: '02',
    title: 'Explore the Marketplace',
    description: 'Browse all eight agricultural categories or inspect trending and featured listings near your agricultural zone.',
    detail: 'Compare unit prices, product photos, and seller profiles side by side.',
  },
  {
    step: '03',
    title: 'Connect With Sellers',
    description: 'Open any listing to review full details and message the seller directly to ask questions and negotiate terms.',
    detail: 'Confirm quantity, inspection timing, and pickup or delivery plans.',
  },
  {
    step: '04',
    title: 'Grow Your Business',
    description: 'Post your own agricultural products, earn buyer reviews, build followers, and manage your marketplace wallet.',
    detail: 'Turn seasonal harvests and regular supplies into lasting buyer relationships.',
  },
];

export const IMPACT_HIGHLIGHTS: ImpactMetric[] = [
  {
    id: 'categories',
    numericValue: 8,
    displayLabel: '8',
    label: 'Agricultural Categories',
    detail: 'Dedicated sections from livestock and animal feed to mating services and supplies.',
  },
  {
    id: 'direct-trade',
    displayLabel: 'Direct',
    label: 'Buyer-Seller Connections',
    detail: 'Built-in messaging connects farm producers and buyers without unnecessary intermediaries.',
  },
  {
    id: 'mobile-first',
    displayLabel: 'iOS & Android',
    label: 'Mobile Accessibility',
    detail: 'Designed for quick listing, browsing, and wallet checks straight from the field.',
  },
  {
    id: 'ecosystem',
    displayLabel: 'All-in-One',
    label: 'Marketplace Ecosystem',
    detail: 'Combines product discovery, seller profiles, customer reviews, and wallet activity.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'testimonial-1',
    name: 'Beatrice Muthoni',
    role: 'Greenhouse Horticulture Grower',
    organization: 'Highland Crest Produce (Sample Feedback)',
    location: 'Nyeri',
    rating: 5,
    quote:
      'Having one focused mobile marketplace where produce buyers can inspect crate photos and message us directly before harvest day keeps our morning dispatches predictable.',
    outcome: 'Direct wholesale enquiries before harvest',
    avatarImage: GENERATED_IMAGES.farmerPortrait,
    initials: 'BM',
  },
  {
    id: 'testimonial-2',
    name: 'Josephat Kiplagat',
    role: 'Dairy & Breeding Stock Manager',
    organization: 'Cedar Pasture Farms (Sample Feedback)',
    location: 'Eldoret',
    rating: 5,
    quote:
      'Listing heifers alongside our pedigree mating services lets neighbouring farms review our seller profile and followers before visiting the paddock.',
    outcome: 'Clearer herd visibility across neighbouring counties',
    initials: 'JK',
  },
  {
    id: 'testimonial-3',
    name: 'Amina Hassan',
    role: 'Agro-Vet & Feed Distributor',
    organization: 'Oasis Feeds & Supplies (Sample Feedback)',
    location: 'Machakos',
    rating: 5,
    quote:
      'Poultry farmers often ask about feed ratios and supplement pairing before ordering. Direct in-app chat helps us answer quickly and confirm sack quantities.',
    outcome: 'Faster feed & veterinary supply coordination',
    initials: 'AH',
  },
];

export const APP_SCREENS: AppScreenSlide[] = [
  {
    id: 'home',
    label: 'Marketplace Feed',
    title: 'Discover Trending Farm Listings',
    caption: 'Browse featured livestock, produce crates, and agricultural supplies curated by category.',
    notificationTitle: 'Featured Listing Match',
    notificationMeta: 'In-Calf Friesian Heifer · Nakuru',
  },
  {
    id: 'categories',
    label: 'Categories',
    title: 'Eight Dedicated Agri Categories',
    caption: 'Jump directly into Livestock, Animal Feeds, Veterinary Medicines, Produce, or Mating Services.',
    notificationTitle: 'Category Filter Active',
    notificationMeta: 'Livestock · Feeds · Supplies',
  },
  {
    id: 'listing',
    label: 'Listing & Seller',
    title: 'Detailed Profiles & Reviews',
    caption: 'Inspect pricing, pickup locations, seller ratings, and follower counts before reaching out.',
    notificationTitle: 'Seller Profile Viewed',
    notificationMeta: '4.9 rating · 240 followers',
  },
  {
    id: 'chat-wallet',
    label: 'Chat & Wallet',
    title: 'Direct Negotiation & Wallet',
    caption: 'Discuss quantities and terms directly with sellers while monitoring your marketplace wallet balance.',
    notificationTitle: 'New Buyer Message',
    notificationMeta: 'Can we confirm 20 sacks for Friday?',
  },
];

export interface SampleChatMessage {
  id: string;
  sender: 'buyer' | 'seller';
  text: string;
  time: string;
}

export interface SampleChatThread {
  id: string;
  sellerName: string;
  sellerLocation: string;
  listingTitle: string;
  listingPrice: string;
  messages: SampleChatMessage[];
}

export const SAMPLE_CHAT_THREADS: SampleChatThread[] = [
  {
    id: 'thread-feed',
    sellerName: 'David Omondi',
    sellerLocation: 'Thika Agri-Hub',
    listingTitle: 'Fortified Grain Feed (50kg)',
    listingPrice: '$34 / sack',
    messages: [
      {
        id: 'msg-1',
        sender: 'buyer',
        text: 'Hello! Are 20 sacks of fortified poultry grain feed ready for pickup this Friday?',
        time: '09:14',
      },
      {
        id: 'msg-2',
        sender: 'seller',
        text: 'Yes, we milled a fresh batch this morning. For 20 sacks we can do $32 per 50kg sack.',
        time: '09:16',
      },
      {
        id: 'msg-3',
        sender: 'buyer',
        text: 'Sounds good. Can we confirm loading at 8:30 AM at your Thika warehouse?',
        time: '09:19',
      },
    ],
  },
];

export const CONTACT_INFO = {
  emails: ['info@emilyagros.com', 'emilyagros@gmail.com'],
  phones: ['+234 816 881 7063', '+234 915 936 8743'],
  address: 'Kwang 930103, Plateau, Nigeria',
  hours: 'Mon - Fri: 9AM - 6PM',
} as const;
