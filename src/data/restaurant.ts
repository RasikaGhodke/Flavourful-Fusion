export const RESTAURANT = {
  name: 'Flavorful Fusion',
  fullName: 'Flavorful Fusion – Pure Veg Restaurant',
  category: 'Pure Vegetarian Restaurant',
  tagline: 'Where Every Flavour Creates a Beautiful Memory.',
  footerTagline:
    'Flavorful Fusion – Bringing People Together, One Delicious Meal at a Time.',
  owner: 'Mr. Varun Shetty',
  ownerExperience: '15 Years in the Food Business',
  locationShort: 'Hiranandani Estate, Thane',
  locationFull: 'Hiranandani Estate, Thane, Maharashtra, India',
  whatsappDisplay: '+91 70391 20953',
  whatsappDigits: '917039120953',
  telHref: 'tel:+917039120953',
  defaultWhatsAppMessage:
    'Hello Flavorful Fusion! I would like to know more about your menu and restaurant. Kindly share the details.',
  mapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Hiranandani+Estate,+Thane,+Maharashtra,+India',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Hiranandani%20Estate,%20Thane,%20Maharashtra,%20India&t=&z=14&ie=UTF8&iwloc=&output=embed',
  openingHoursPlaceholder: 'Opening hours to be confirmed — kindly enquire on WhatsApp',
  instagramHandlePlaceholder: 'Official Instagram link to be added',
} as const;

export function buildWhatsAppUrl(message?: string): string {
  const text = message?.trim() || RESTAURANT.defaultWhatsAppMessage;
  return `https://wa.me/${RESTAURANT.whatsappDigits}?text=${encodeURIComponent(text)}`;
}

export type GalleryCategory =
  | 'All'
  | 'Exterior'
  | 'Dining Halls'
  | 'Booth Seating'
  | 'Lighting & Decor';

export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, 'All'>;
  alt: string;
  featuredSpan?: 'tall' | 'wide' | 'normal';
}

export const HERO_EXTERIOR_IMAGE =
  '/assets/aistudio/ChatGPT_Image_Dec_29__2026__09_08_57_PM_9c20f62a.webp';

export const OWNER_PHOTO = '/assets/aistudio/image_0f57889c.png';

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'ext-facade',
    src: HERO_EXTERIOR_IMAGE,
    title: 'Signature Facade & Entrance',
    caption:
      'Illuminated gold signage framed by tall black-mullioned arches, lush palms, and warm evening patio seating.',
    category: 'Exterior',
    alt: 'Flavorful Fusion Pure Veg Restaurant exterior facade with glowing gold signage, arched glass entrance, plants, and outdoor seating.',
    featuredSpan: 'wide',
  },
  {
    id: 'int-corridor',
    src: '/assets/aistudio/ChatGPT_Image_Dec_29__2026__09_09_06_PM_7b85cda6.webp',
    title: 'Amber Banquette Promenade',
    caption:
      'Tiered fringe chandeliers and warm timber ceilings guiding guests along plush ochre seating and greenery.',
    category: 'Dining Halls',
    alt: 'Long interior dining corridor with tiered fringe chandeliers, ochre velvet banquette, terracotta armchairs, and lush indoor greenery.',
    featuredSpan: 'tall',
  },
  {
    id: 'int-wingback',
    src: '/assets/aistudio/ChatGPT_Image_Dec_29__2026__09_09_49_PM_31bcd4bb.webp',
    title: 'Crimson Wingback Alcove',
    caption:
      'Deeply tufted burgundy wingback booths beside backlit brass display shelving and circular wood-framed mirrors.',
    category: 'Booth Seating',
    alt: 'Intimate restaurant booth seating with tufted crimson velvet wingback chairs and illuminated brass shelving.',
    featuredSpan: 'tall',
  },
  {
    id: 'int-slats',
    src: '/assets/aistudio/ChatGPT_Image_Dec_29__2026__09_10_06_PM_afdf767b.webp',
    title: 'Timber Slats & Velvet Dining',
    caption:
      'Architectural timber screens paired with chrome dome pendants, grey banquette seating, and burgundy armchairs.',
    category: 'Dining Halls',
    alt: 'Dining room featuring timber slat dividers, illuminated round wall mirrors, indoor greenery, chrome pendant lights, and burgundy chairs.',
    featuredSpan: 'tall',
  },
  {
    id: 'int-globes',
    src: '/assets/aistudio/ChatGPT_Image_Dec_29__2026__09_09_33_PM_61916b0a.webp',
    title: 'Hanging Conservatory',
    caption:
      'Glass globe pendants and suspended brass fern planters hovering over patterned tile flooring and velvet seating.',
    category: 'Lighting & Decor',
    alt: 'Restaurant dining space with glass globe chandeliers, hanging brass fern planters, tufted burgundy and grey chairs, and patterned tile floor.',
    featuredSpan: 'normal',
  },
  {
    id: 'int-edison',
    src: '/assets/aistudio/ChatGPT_Image_Dec_29__2026__09_10_12_PM_5e8493b0.webp',
    title: 'Edison Ring & Leather Booths',
    caption:
      'Circular Edison filament chandeliers casting a golden glow over tan tufted leather booths and ring-lit mirrors.',
    category: 'Lighting & Decor',
    alt: 'Dining area illuminated by circular Edison bulb chandeliers over tan leather booths accented with burgundy cushions.',
    featuredSpan: 'normal',
  },
  {
    id: 'int-plant-wall',
    src: '/assets/aistudio/ChatGPT_Image_Dec_29__2026__09_09_41_PM_ae993fc1.webp',
    title: 'Botanical Geometric Wall',
    caption:
      'Layered indoor greenery nested in angular timber cubbies beneath sculptural woven black canopy lights.',
    category: 'Lighting & Decor',
    alt: 'Restaurant interior featuring a geometric black and wood planter wall, woven black fan-style ceiling lights, and burgundy booths.',
    featuredSpan: 'normal',
  },
  {
    id: 'int-domes',
    src: '/assets/aistudio/ChatGPT_Image_Dec_29__2026__09_09_21_PM_c92c2ec4.webp',
    title: 'Evening Lamps & Timber Floors',
    caption:
      'Warm amber table lamps, sculptural dark urn planters, and burgundy velvet chairs over chevron hardwood flooring.',
    category: 'Dining Halls',
    alt: 'Evening dining hall with industrial dome pendant lights, glowing amber table lamps, urn centerpiece, and burgundy and charcoal chairs.',
    featuredSpan: 'normal',
  },
  {
    id: 'int-lantern',
    src: '/assets/aistudio/ChatGPT_Image_Dec_29__2026__09_09_58_PM_fea1662a.webp',
    title: 'Lantern Pillar & Ring Mirrors',
    caption:
      'A classic monochrome lamp motif column beside glowing circular mirrors, herb planters, and burgundy booth tables.',
    category: 'Booth Seating',
    alt: 'Dining room booth row beside a decorative lantern pillar, backlit circular mirrors, green planters, and geometric black-and-cream floor.',
    featuredSpan: 'normal',
  },
];

export const ABOUT_HIGHLIGHTS = [
  'Pure Vegetarian Dining',
  'Beautiful Dining Ambience',
  'Variety of Food Choices',
  'Family-Friendly Atmosphere',
  'Passion for Food and Hospitality',
] as const;

export interface FeatureCardItem {
  number: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  iconKey:
    | 'leaf'
    | 'sparkles'
    | 'utensils'
    | 'heart'
    | 'users'
    | 'door';
}

export const WHY_CHOOSE_ITEMS: FeatureCardItem[] = [
  {
    number: '01',
    title: '100% Pure Vegetarian Restaurant',
    description:
      'Every dish is thoughtfully prepared in a dedicated pure vegetarian kitchen, giving families and guests complete peace of mind.',
    image: '/src/assets/images/veg_cuisine_spread_1798562757757.jpg',
    imageAlt:
      'Abundant pure vegetarian Indian spread featuring paneer curry, dal makhani, saffron biryani, and butter naan',
    iconKey: 'leaf',
  },
  {
    number: '02',
    title: 'Beautiful and Premium Interiors',
    description:
      'Burgundy velvet seating, warm brass lighting, lush indoor greenery, and arched silhouettes craft an elevated dining setting.',
    image:
      '/assets/aistudio/ChatGPT_Image_Dec_29__2026__09_10_06_PM_afdf767b.webp',
    imageAlt:
      'Flavorful Fusion dining hall with timber slat dividers, chrome dome pendants, and burgundy velvet armchairs',
    iconKey: 'sparkles',
  },
  {
    number: '03',
    title: 'Delicious Food Choices',
    description:
      'From Indian classics and tandoori starters to Chinese specialities, South Indian comfort, pizzas, pastas, and desserts.',
    image: '/src/assets/images/veg_variety_dishes_1798562758146.jpg',
    imageAlt:
      'Assortment of vegetarian dishes including paneer tikka, hakka noodles, masala dosa, pizza, and refreshing mocktails',
    iconKey: 'utensils',
  },
  {
    number: '04',
    title: 'Passion for Food and Hospitality',
    description:
      'Guided by Mr. Varun Shetty’s 15 years in the food business, warmth and guest satisfaction shape every dining moment.',
    image:
      '/assets/aistudio/ChatGPT_Image_Dec_29__2026__09_09_49_PM_31bcd4bb.webp',
    imageAlt:
      'Plush crimson wingback booth seating beside warm backlit brass display shelving inside Flavorful Fusion',
    iconKey: 'heart',
  },
  {
    number: '05',
    title: 'Comfortable Family Dining',
    description:
      'Spacious booths and generous table layouts welcome multi-generational family lunches, relaxed evenings, and group dinners.',
    image:
      '/assets/aistudio/ChatGPT_Image_Dec_29__2026__09_09_41_PM_ae993fc1.webp',
    imageAlt:
      'Spacious family booth seating beneath woven chandeliers next to the geometric botanical wall',
    iconKey: 'users',
  },
  {
    number: '06',
    title: 'A Welcoming Dining Experience',
    description:
      'Whether it is a casual weekday meal or a meaningful gathering, our team creates an inviting space you will want to return to.',
    image: HERO_EXTERIOR_IMAGE,
    imageAlt:
      'Illuminated Flavorful Fusion exterior entrance with arched glass doors and warm patio seating',
    iconKey: 'door',
  },
];

export interface ServiceItem {
  title: string;
  description: string;
  status: 'Available' | 'Confirm on WhatsApp';
  whatsappPrompt: string;
  image: string;
  imageAlt: string;
  iconKey:
    | 'users'
    | 'utensils'
    | 'cake'
    | 'glass'
    | 'calendar'
    | 'bag'
    | 'truck'
    | 'briefcase';
}

export const SERVICES: ServiceItem[] = [
  {
    title: 'Family Dining',
    description:
      'Comfortable booth and table arrangements tailored for relaxed vegetarian meals with family and loved ones.',
    status: 'Available',
    whatsappPrompt:
      'Hello Flavorful Fusion! I would like to enquire about family dining seating.',
    image:
      '/assets/aistudio/ChatGPT_Image_Dec_29__2026__09_10_12_PM_5e8493b0.webp',
    imageAlt:
      'Warm family booths beneath circular Edison bulb chandeliers at Flavorful Fusion',
    iconKey: 'users',
  },
  {
    title: 'Group Dining',
    description:
      'Thoughtful seating coordination for larger gatherings of friends, colleagues, and extended families.',
    status: 'Available',
    whatsappPrompt:
      'Hello Flavorful Fusion! I would like to arrange group dining at your restaurant.',
    image:
      '/assets/aistudio/ChatGPT_Image_Dec_29__2026__09_09_58_PM_fea1662a.webp',
    imageAlt:
      'Group booth seating beside backlit circular mirrors and lantern pillar inside Flavorful Fusion',
    iconKey: 'utensils',
  },
  {
    title: 'Table Reservations',
    description:
      'Send your preferred date, time, and guest count via WhatsApp for confirmation from our team.',
    status: 'Available',
    whatsappPrompt:
      'Hello Flavorful Fusion! I would like to request a table reservation.',
    image:
      '/assets/aistudio/ChatGPT_Image_Dec_29__2026__09_09_21_PM_c92c2ec4.webp',
    imageAlt:
      'Evening dining tables set with crisp plates beneath warm dome pendants and amber lamps',
    iconKey: 'calendar',
  },
  {
    title: 'Birthday Celebrations',
    description:
      'Enquire with our team regarding table arrangements and availability for birthday dinners.',
    status: 'Confirm on WhatsApp',
    whatsappPrompt:
      'Hello Flavorful Fusion! I would like to enquire about hosting a birthday celebration.',
    image: '/src/assets/images/birthday_celebration_table_1798562759137.jpg',
    imageAlt:
      'Elegant restaurant table arranged for a birthday dinner with candles, flowers, and celebration cake',
    iconKey: 'cake',
  },
  {
    title: 'Special Occasion Dining',
    description:
      'Celebrate anniversaries and milestones in our dining space — confirm custom options on WhatsApp.',
    status: 'Confirm on WhatsApp',
    whatsappPrompt:
      'Hello Flavorful Fusion! I would like to enquire about special occasion dining.',
    image:
      '/assets/aistudio/ChatGPT_Image_Dec_29__2026__09_09_06_PM_7b85cda6.webp',
    imageAlt:
      'Refined dining promenade with tiered fringe chandeliers and warm ochre banquette seating',
    iconKey: 'glass',
  },
  {
    title: 'Takeaway',
    description:
      'Please check with our restaurant team regarding takeaway availability and current preparation times.',
    status: 'Confirm on WhatsApp',
    whatsappPrompt:
      'Hello Flavorful Fusion! Could you confirm if takeaway service is available today?',
    image: '/src/assets/images/takeaway_premium_packaging_1798562758446.jpg',
    imageAlt:
      'Neatly packed eco-friendly takeaway meal boxes and charcoal paper carry bag on a wood counter',
    iconKey: 'bag',
  },
  {
    title: 'Home Delivery',
    description:
      'Message us directly to confirm delivery availability and serviceable areas around Hiranandani Estate.',
    status: 'Confirm on WhatsApp',
    whatsappPrompt:
      'Hello Flavorful Fusion! Could you share details about home delivery availability?',
    image: '/src/assets/images/home_delivery_feast_1798562758761.jpg',
    imageAlt:
      'Pure vegetarian Indian meal delivered fresh in eco-friendly boxes on a home dining table',
    iconKey: 'truck',
  },
  {
    title: 'Corporate Dining',
    description:
      'Check availability for team lunches, client dinners, and quiet group table reservations.',
    status: 'Confirm on WhatsApp',
    whatsappPrompt:
      'Hello Flavorful Fusion! I would like to enquire about corporate dining arrangements.',
    image: '/src/assets/images/corporate_dining_table_1798562759156.jpg',
    imageAlt:
      'Long polished wood dining table set with burgundy napkins and glassware for corporate dining',
    iconKey: 'briefcase',
  },
];

export interface GuestReview {
  id: string;
  title: string;
  quote: string;
}

export const POSITIVE_REVIEWS: GuestReview[] = [
  {
    id: 'rev-food',
    title: 'Excellent Food & Taste',
    quote:
      'Absolutely loved the food! Every dish was delicious, freshly prepared and beautifully presented. The flavours were perfectly balanced. A wonderful place for pure vegetarian food lovers.',
  },
  {
    id: 'rev-service',
    title: 'Outstanding Service',
    quote:
      'Excellent service and very courteous staff. The team was welcoming, attentive and made sure we had a comfortable dining experience. Truly impressive hospitality!',
  },
  {
    id: 'rev-ambience',
    title: 'Beautiful Ambience',
    quote:
      'The ambience is simply stunning! Beautiful interiors, elegant lighting and comfortable seating make this restaurant perfect for family dinners and special occasions.',
  },
  {
    id: 'rev-complete',
    title: 'Complete Dining Experience',
    quote:
      'A fantastic dining experience! Delicious food, excellent hospitality and a beautiful atmosphere. Everything was perfect. Looking forward to visiting again!',
  },
  {
    id: 'rev-premium',
    title: 'Premium Experience',
    quote:
      'A lovely combination of great taste, premium interiors and warm hospitality. The restaurant has a very elegant feel. Highly recommended for anyone who enjoys fine vegetarian dining.',
  },
  {
    id: 'rev-family',
    title: 'Family Dining',
    quote:
      'One of the best places to enjoy quality vegetarian food with family. The ambience is peaceful, the seating is comfortable and the food is absolutely satisfying.',
  },
];

export interface OfferItem {
  title: string;
  subtitle: string;
  description: string;
  whatsappPrompt: string;
}

export const SPECIAL_OFFERS: OfferItem[] = [
  {
    title: 'Family Meal Combos',
    subtitle: 'Editable Offer Slot',
    description:
      'Curated vegetarian dining spreads for families. Confirm current combo options and pricing directly with the restaurant.',
    whatsappPrompt:
      'Hello Flavorful Fusion! Please share details of any current family meal combos.',
  },
  {
    title: 'Lunch Specials',
    subtitle: 'Editable Offer Slot',
    description:
      'Ask our team about weekday and weekend lunch combinations prepared for unhurried midday dining.',
    whatsappPrompt:
      'Hello Flavorful Fusion! Are there any current lunch specials available?',
  },
  {
    title: 'Dinner Combos',
    subtitle: 'Editable Offer Slot',
    description:
      'Explore evening meal pairings designed for sharing. Contact us to check current menu availability.',
    whatsappPrompt:
      'Hello Flavorful Fusion! Could you share details on your dinner combo options?',
  },
  {
    title: 'Group Dining Offers',
    subtitle: 'Editable Offer Slot',
    description:
      'Planning a get-together in Hiranandani Estate? Message our team to enquire about set-menu possibilities.',
    whatsappPrompt:
      'Hello Flavorful Fusion! We are planning a group meal — kindly share available options.',
  },
  {
    title: 'Seasonal Specials',
    subtitle: 'Editable Offer Slot',
    description:
      'Festive and seasonal vegetarian preparations announced upon confirmation by the restaurant.',
    whatsappPrompt:
      'Hello Flavorful Fusion! Are there any seasonal specials available right now?',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
  editableNote?: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Is Flavorful Fusion a pure vegetarian restaurant?',
    answer:
      'Yes. Flavorful Fusion is a 100% pure vegetarian restaurant committed to celebrating vegetarian cuisine in a welcoming dining setting.',
  },
  {
    question: 'Where is Flavorful Fusion located?',
    answer:
      'Flavorful Fusion is located in Hiranandani Estate, Thane, Maharashtra, India.',
    editableNote:
      'Exact street address and landmark details will be updated once officially confirmed.',
  },
  {
    question: 'How can I explore the restaurant menu?',
    answer:
      'You can browse all 16 menu categories directly in our interactive menu section above, search for specific dishes, and message us on WhatsApp to receive the latest confirmed menu card and prices.',
  },
  {
    question: 'Can I reserve a table?',
    answer:
      'Yes. Use the Reserve Your Table form on this page to submit your name, date, preferred time, and guest count. It opens a pre-filled WhatsApp message to our team. Your reservation is confirmed once our restaurant acknowledges your request.',
  },
  {
    question: 'Can I contact the restaurant on WhatsApp?',
    answer:
      'Yes. Reach us directly on WhatsApp at +91 70391 20953 using any WhatsApp button on this website for menu enquiries, pricing, or table reservations.',
  },
  {
    question: 'Are takeaway and home delivery available?',
    answer:
      'Takeaway and home delivery availability are subject to confirmation by the restaurant team. Please message us on WhatsApp at +91 70391 20953 for current service status.',
    editableNote: 'Editable answer — update once delivery partners and timings are confirmed.',
  },
  {
    question: 'Can I arrange a family celebration?',
    answer:
      'Our spacious dining interiors are well suited for families and groups. Please reach out on WhatsApp ahead of your visit to check availability and seating arrangements for birthdays or special occasions.',
    editableNote: 'Editable answer — add decoration or group package policy once verified.',
  },
  {
    question: "What are the restaurant's opening hours?",
    answer:
      'Please contact us on WhatsApp at +91 70391 20953 to confirm today’s dining hours before your visit.',
    editableNote: 'Opening hours placeholder — update with verified daily timings.',
  },
];
