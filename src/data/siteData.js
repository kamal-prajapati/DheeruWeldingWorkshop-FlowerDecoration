// =========================================================================
// DHEERU WELDING WORKSHOP & FLOWER DECORATION — CENTRAL CONFIG
// Update your real phone number, WhatsApp number, email, city, and
// pricing below in one place!
// =========================================================================

export const BRAND = {
  shortName: 'Dheeru',
  name: 'Dheeru Welding Workshop & Flower Decoration',
  subtitle: 'Welding Fabrication • Wedding & Flower Decor',
  tagline: 'Strong Iron Fabrication & Royal Flower Decoration Under One Roof',
  heroImage: '/images/entry-walkway.jpg',
  phoneDisplay: '+91 9792151594', // <-- Apna real phone number dalein
  whatsappNumber: '+91 9792151594',  // <-- Country code ke saath bina '+' ya space ke
  email: 'prajapativirendra4706@gmail.com', // <-- Apna real email dalein
  city: 'Prayagraj, India',        // <-- Apna shehar / service area
  instagramUrl: 'https://instagram.com/', // <-- Apna Instagram link dalein
  address: 'Saray bhart urf holagarh Sorav prayagraj-212503',
};

export const STATS = [
  { value: '100%', label: 'Custom Designs' },
  { value: '2-in-1', label: 'Fabrication + Decor' },
  { value: 'Fresh', label: 'Flowers & Varmala' },
  { value: 'On-Time', label: 'Event Setup' },
];

export const SERVICES = [
  {
    id: 'stage-reception',
    title: 'Wedding Stage & Reception Decor',
    description:
      'Royal couple sofas, fairy-light curtains, diagonal satin drapes, chandelier styling, and full floral arch stages.',
    icon: 'Crown',
    accent: 'from-[#4A0E17] to-[#6D1D28]',
  },
  {
    id: 'haldi-mehndi',
    title: 'Haldi & Mehndi Setups',
    description:
      'Vibrant yellow, green & pink drape backdrops with custom signage, golden umbrellas, marigold garlands, and seating tubs.',
    icon: 'Sun',
    accent: 'from-[#9E782B] to-[#C69C46]',
  },
  {
    id: 'entry-home',
    title: 'House Decoration & Entry Walkways',
    description:
      'Complete multi-story home wedding draping, rooftop umbrellas, red carpet entry tunnels, and warm entrance diya lighting.',
    icon: 'Home',
    accent: 'from-[#6D1D28] to-[#9E782B]',
  },
  {
    id: 'varmala-florals',
    title: 'Fresh Varmala / Jaimala & Florals',
    description:
      'Handcrafted pink rose, red rose, baby’s breath, chrysanthemum, and pearl garlands made fresh for your wedding day.',
    icon: 'Flower2',
    accent: 'from-[#7C2D12] to-[#B45309]',
  },
  {
    id: 'car-birthday',
    title: 'Car, Welcome Baby & Birthday Decor',
    description:
      'Stylish car balloon & ribbon decoration, welcome-baby car styling, birthday balloon arches, and cake table backdrops.',
    icon: 'PartyPopper',
    accent: 'from-[#1F3A3D] to-[#2F595E]',
  },
  {
    id: 'welding-fabrication',
    title: 'Custom Welding & Frame Fabrication',
    description:
      'In-house iron gates, heavy-duty mandap frames, stage trusses, floral pillar stands, entry arches, and custom steel structures.',
    icon: 'Wrench',
    accent: 'from-[#241E1C] to-[#4A0E17]',
  },
];

export const GALLERY_CATEGORIES = [
  'All',
  'Stage & Reception',
  'Haldi & Mehndi',
  'Entry & Home',
  'Jaimala & Florals',
  'Car & Birthday',
];

export const GALLERY_ITEMS = [
  {
    id: 1,
    title: 'Grand Red Floral Entry Walkway',
    category: 'Entry & Home',
    location: 'Garden Wedding Entrance',
    image: '/images/entry-walkway.jpg',
    tag: 'Signature Entry',
  },
  {
    id: 2,
    title: 'Royal Red & White Couple Stage',
    category: 'Stage & Reception',
    location: 'Wedding Reception Stage',
    image: '/images/stage-red-sofa.jpg',
    tag: 'Popular',
  },
  {
    id: 3,
    title: 'Vibrant Haldi & Mehndi Backdrop',
    category: 'Haldi & Mehndi',
    location: 'Custom Signage & Umbrella Setup',
    image: '/images/haldi-mehndi-stage.jpg',
    tag: 'Trending',
  },
  {
    id: 4,
    title: 'Full House Wedding Draping & Lighting',
    category: 'Entry & Home',
    location: '3-Story Residence Decoration',
    image: '/images/house-wedding-decor.jpg',
    tag: 'Complete Home',
  },
  {
    id: 5,
    title: 'Golden Royal Sofa Reception Stage',
    category: 'Stage & Reception',
    location: 'Pastel Floral & Drape Stage',
    image: '/images/stage-royal-gold-sofa.jpg',
    tag: 'Royal Theme',
  },
  {
    id: 6,
    title: 'Yellow & Green Floral Drape Backdrop',
    category: 'Haldi & Mehndi',
    location: 'Outdoor Floral Hoop Wall',
    image: '/images/haldi-yellow-green.jpg',
    tag: 'Elegant',
  },
  {
    id: 7,
    title: 'Red & Blush Rose Pearl Jaimala',
    category: 'Jaimala & Florals',
    location: 'Fresh Custom Varmala',
    image: '/images/varmala-red-blush.jpg',
    tag: 'Fresh Floral',
  },
  {
    id: 8,
    title: 'Pink Rose & White Daisy Varmala',
    category: 'Jaimala & Florals',
    location: 'Handcrafted Wedding Garland',
    image: '/images/varmala-pink-pearl.jpg',
    tag: 'Handcrafted',
  },
  {
    id: 9,
    title: '1st Birthday Balloon Arch Setup',
    category: 'Car & Birthday',
    location: 'Indoor Backdrop & Cake Table',
    image: '/images/birthday-balloon-arch.jpg',
    tag: 'Celebration',
  },
  {
    id: 10,
    title: 'Welcome Baby Car Decoration',
    category: 'Car & Birthday',
    location: 'Metallic Balloons & Ribbon Theme',
    image: '/images/car-welcome-baby.jpg',
    tag: 'Custom Car',
  },
];

export const PACKAGES = [
  {
    name: 'Home, Car & Birthday',
    priceLabel: 'Custom Budget',
    subtitle: 'Car decoration, Welcome Baby, birthday balloon arch, ya chhote ghar ke functions ke liye.',
    featured: false,
    features: [
      'Balloon arch & themed backdrop',
      'Metallic balloons, ribbons & banners',
      'Simple flower entry or cake table setup',
      'Quick same-day setup & finish',
    ],
  },
  {
    name: 'Complete Wedding Decor',
    priceLabel: 'Best Value Package',
    subtitle: 'Haldi, Mehndi, Entry Walkway, Stage, House Lighting aur fresh Varmala sab ek jagah.',
    featured: true,
    features: [
      'Custom couple stage with sofa & lighting',
      'Haldi & Mehndi themed backdrop + umbrellas',
      'Red carpet & floral entry walkway arches',
      'House marigold draping & doorway decor',
      'Fresh handcrafted rose & pearl Varmala',
    ],
  },
  {
    name: 'Welding + Heavy Fabrication',
    priceLabel: 'Order on Spec',
    subtitle: 'Mandap frames, wedding iron gates, stage trusses aur custom floral stands ka direct workshop kaam.',
    featured: false,
    features: [
      'Strong steel stage truss & pillar frames',
      'Custom designer arches & floral stands',
      'Tent & lawn wedding iron gate fabrication',
      'Direct workshop pricing & durable build',
    ],
  },
];

export const getWhatsAppLink = (message) =>
  `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`;
