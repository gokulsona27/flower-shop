export type CategoryId = 'all' | 'bouquets' | 'centerpieces' | 'dried';

export interface ProductVariant {
  id: string;
  label: string;
  stemNote: string;
  priceDelta: number;
}

export interface FloralProduct {
  id: string;
  name: string;
  category: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  basePrice: number;
  stemCount: number;
  availability: string;
  image: string;
  imageAlt: string;
  shortDescription: string;
  longDescription: string;
  stems: string[];
  care: string[];
  dimensions: string;
  variants: ProductVariant[];
}

export interface StudioService {
  index: string;
  title: string;
  cadence: string;
  description: string;
  ctaLabel: string;
  inquiryTopic: string;
}

export interface CartItem {
  key: string;
  productId: string;
  variantId: string;
  name: string;
  variantLabel: string;
  unitPrice: number;
  quantity: number;
  image: string;
  giftNote: string;
}

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_floral_studio_1798727546216.jpg',
  alt: 'Sculptural arrangement of white ranunculus, garden roses, eucalyptus, and dark hellebores in a matte stoneware vessel on a weathered oak studio table',
};

export const STORY_IMAGE = {
  src: '/src/assets/images/studio_worktable_1798727549948.jpg',
  alt: 'Florist timber worktable with blackened steel shears, linen ribbon spools, glass vases, and galvanized buckets of fresh white seasonal blooms',
};

export const FREE_DELIVERY_THRESHOLD = 120;
export const LOCAL_DELIVERY_FEE = 14;

export const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: 'all', label: 'All Arrangements' },
  { id: 'bouquets', label: 'Hand-Tied Bouquets' },
  { id: 'centerpieces', label: 'Table Centerpieces' },
  { id: 'dried', label: 'Dried Botanicals' },
];

export const PRODUCTS: FloralProduct[] = [
  {
    id: 'morning-linen-ranunculus',
    name: 'Morning Linen Ranunculus',
    category: 'bouquets',
    categoryLabel: 'Hand-Tied Bouquet',
    basePrice: 78,
    stemCount: 18,
    availability: 'Available today',
    image: '/src/assets/images/product_white_ranunculus_1798727548389.jpg',
    imageAlt: 'Hand-tied bouquet of white ranunculus, ivory sweet peas, narcissus, and olive branches wrapped in natural linen paper',
    shortDescription: 'Crisp white ranunculus, fragrant narcissus, sweet peas, and olive branches wrapped in raw linen.',
    longDescription: 'Cut at first light and gathered loosely in our signature unbleached linen wrap. Delicate layers of papery white ranunculus sit beside lightly scented paperwhite narcissus and trailing silver-green olive.',
    stems: ['White ranunculus', 'Ivory sweet peas', 'Paperwhite narcissus', 'Slender olive branches'],
    care: [
      'Trim 1 inch from stems at a sharp angle before placing in water.',
      'Use cool, fresh water and refresh every two days.',
      'Display away from direct afternoon sun, radiators, and ripening fruit.',
    ],
    dimensions: 'Approx. 16 in tall × 12 in wide',
    variants: [
      { id: 'standard', label: 'Standard Wrap', stemNote: '18 stems · linen wrap', priceDelta: 0 },
      { id: 'generous', label: 'Generous Wrap', stemNote: '26 stems · linen wrap', priceDelta: 34 },
      { id: 'vessel', label: 'With Stoneware Vase', stemNote: '18 stems · matte cylinder', priceDelta: 48 },
    ],
  },
  {
    id: 'alabaster-garden-rose',
    name: 'Alabaster Garden Rose',
    category: 'bouquets',
    categoryLabel: 'Hand-Tied Bouquet',
    basePrice: 96,
    stemCount: 22,
    availability: 'Available today',
    image: '/src/assets/images/product_garden_roses_1798727548546.jpg',
    imageAlt: 'Blush-ivory English garden roses, pale lisianthus, jasmine vine, and dusty miller in a matte alabaster ceramic pitcher',
    shortDescription: 'Fragrant blush-ivory English garden roses, lisianthus, jasmine vine, and soft dusty miller.',
    longDescription: 'Composed for scent and quiet movement. Fully opening garden roses form the heart of this arrangement, surrounded by velvety dusty miller leaves, airy lisianthus, and wild jasmine tendrils.',
    stems: ['Blush-ivory garden roses', 'Cream lisianthus', 'Trailing jasmine vine', 'Dusty miller foliage', 'Silver dollar eucalyptus'],
    care: [
      'Remove any foliage resting below the ceramic waterline.',
      'Top up water daily, as garden roses drink heavily in the first 48 hours.',
      'Expect 6 to 8 days of vase life in a cool room.',
    ],
    dimensions: 'Approx. 15 in tall × 16 in wide',
    variants: [
      { id: 'standard', label: 'Linen Wrap', stemNote: '22 stems · unbleached wrap', priceDelta: 0 },
      { id: 'pitcher', label: 'Ceramic Pitcher', stemNote: '22 stems · alabaster pitcher', priceDelta: 42 },
      { id: 'abundant', label: 'Abundant Pitcher', stemNote: '32 stems · alabaster pitcher', priceDelta: 78 },
    ],
  },
  {
    id: 'dusk-hellebore-compote',
    name: 'Dusk Hellebore Compote',
    category: 'centerpieces',
    categoryLabel: 'Table Centerpiece',
    basePrice: 138,
    stemCount: 24,
    availability: 'Limited daily batch',
    image: '/src/assets/images/product_plum_centerpiece_1798727548721.jpg',
    imageAlt: 'Low architectural dining centerpiece of deep burgundy scabiosa, plum hellebores, cream astrantia, and fern fronds in a matte charcoal stoneware bowl',
    shortDescription: 'Burgundy scabiosa, dusky plum hellebores, cream astrantia, and woodland fern in a charcoal bowl.',
    longDescription: 'Designed low enough for uninterrupted conversation across the dining table. Conditioned inside a reusable pin-frog stoneware compote without floral foam, allowing stems to arch gracefully on every side.',
    stems: ['Deep burgundy scabiosa', 'Dusky plum hellebores', 'Cream astrantia', 'Woodland fern fronds', 'Arching jasmine foliage'],
    care: [
      'Pour cool water gently into the center of the bowl every other day.',
      'Keep in a cool evening space to preserve the velvet tone of hellebores.',
      'The wheel-thrown charcoal compote is yours to keep and reuse.',
    ],
    dimensions: 'Approx. 11 in tall × 20 in wide',
    variants: [
      { id: 'intimate', label: 'Intimate Table', stemNote: '24 stems · 8 in compote', priceDelta: 0 },
      { id: 'dinner', label: 'Dinner Gathering', stemNote: '34 stems · 10 in compote', priceDelta: 55 },
      { id: 'mantel', label: 'Paired Compotes', stemNote: 'Set of 2 matched bowls', priceDelta: 120 },
    ],
  },
  {
    id: 'silver-lunaria-vessel',
    name: 'Silver Lunaria Vessel',
    category: 'dried',
    categoryLabel: 'Dried Botanical',
    basePrice: 88,
    stemCount: 16,
    availability: 'Ships nationwide',
    image: '/src/assets/images/product_dried_lunaria_1798727548442.jpg',
    imageAlt: 'Sculptural dried arrangement of translucent lunaria honesty discs, bleached amaranthus, preserved eucalyptus, and dried poppy pods in a gray stoneware cylinder',
    shortDescription: 'Translucent lunaria honesty pods, bleached amaranthus, preserved eucalyptus, and ivory poppy heads.',
    longDescription: 'Air-dried over three weeks in our mezzanine rafters to hold their papery sheen and quiet silhouette for years. A lasting centerpiece for shelves, entry consoles, or sunlit corners without watering.',
    stems: ['Translucent lunaria discs', 'Bleached hanging amaranthus', 'Preserved silver eucalyptus', 'Dried ivory poppy pods'],
    care: [
      'No water required; keep completely dry.',
      'Place out of harsh direct sunlight to preserve the pale silver tones.',
      'Dust lightly once a season with a cool, low-speed air stream.',
    ],
    dimensions: 'Approx. 18 in tall × 14 in wide',
    variants: [
      { id: 'vessel', label: 'With Stoneware Vessel', stemNote: '16 stems · speckled cylinder', priceDelta: 0 },
      { id: 'stems-only', label: 'Dried Stems Only', stemNote: '16 stems · kraft sleeve', priceDelta: -24 },
      { id: 'tall', label: 'Tall Console Edition', stemNote: '24 stems · tall stoneware', priceDelta: 46 },
    ],
  },
];

export const STUDIO_PILLARS = [
  { label: 'Same-Day Delivery', detail: 'Orders placed before 1 PM' },
  { label: 'Regional Growers', detail: 'Sourced within 45 miles' },
  { label: 'Foam-Free Mechanics', detail: 'Pin frogs and chicken wire' },
  { label: 'Reusable Vessels', detail: 'Wheel-thrown local stoneware' },
];

export const PROCESS_STEPS = [
  {
    number: '01.',
    title: 'Harvested at dawn',
    body: 'We buy directly from four family-run farms across the Willamette Valley each Tuesday and Friday morning, choosing stems at the tightest stage of bloom.',
  },
  {
    number: '02.',
    title: 'Conditioned in cool water',
    body: 'Every stem is stripped, recut underwater, and rested overnight in our cellar room so your arrangement arrives poised to open gradually over a full week.',
  },
  {
    number: '03.',
    title: 'Hand-tied without foam',
    body: 'Bouquets leave the studio wrapped in compostable unbleached linen and cotton twine. Table pieces are anchored with reusable brass pin frogs in stoneware.',
  },
];

export const STUDIO_SERVICES: StudioService[] = [
  {
    index: '01.',
    title: 'Weekly Subscriptions',
    cadence: 'From $68 per delivery',
    description: 'Rotating seasonal bouquets delivered to homes, restaurants, and architectural offices every Wednesday or Friday morning.',
    ctaLabel: 'Inquire',
    inquiryTopic: 'Weekly Subscriptions',
  },
  {
    index: '02.',
    title: 'Weddings & Intimate Events',
    cadence: 'Custom proposals',
    description: 'Garden-style ceremony installations, low dining centerpieces, and personal florals tailored around what is naturally in field.',
    ctaLabel: 'Request Dates',
    inquiryTopic: 'Weddings & Intimate Events',
  },
  {
    index: '03.',
    title: 'Private Studio Workshops',
    cadence: 'First Sunday monthly',
    description: 'Two-hour hands-on sessions for up to eight guests covering seasonal mechanics, color balance, and conditioning basics.',
    ctaLabel: 'Join Waitlist',
    inquiryTopic: 'Private Studio Workshops',
  },
];

export const STUDIO_INFO = {
  name: 'Vervain',
  address: '418 NW 11th Ave, Portland, OR 97209',
  phone: '(503) 555-0148',
  email: 'studio@vervainfloral.example',
  hours: [
    { days: 'Tuesday – Friday', time: '9:00 AM – 6:00 PM' },
    { days: 'Saturday', time: '10:00 AM – 5:00 PM' },
    { days: 'Sunday – Monday', time: 'By appointment' },
  ],
};
