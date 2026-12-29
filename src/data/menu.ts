export const MENU_CATEGORIES = [
  'Soups',
  'Starters',
  'Indian Starters',
  'Chinese Starters',
  'Main Course – Indian',
  'Main Course – Chinese',
  'Punjabi Specialities',
  'Rice and Biryani',
  'Breads and Rotis',
  'South Indian Specialities',
  'Snacks',
  'Pizza and Pasta',
  'Sandwiches',
  'Mocktails and Beverages',
  'Desserts',
  'Combos and Thalis',
] as const;

export type MenuCategory = (typeof MENU_CATEGORIES)[number];

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  /** Keep null until confirmed by the restaurant so no prices are fabricated. */
  priceInr: number | null;
  featured?: boolean;
}

export const MENU_ITEMS: MenuItem[] = [
  // 1. Soups
  {
    id: 'soup-1',
    name: 'Tomato Coriander Shorba',
    category: 'Soups',
    description: 'Slow-simmered vine tomatoes infused with roasted cumin and fresh coriander.',
    priceInr: null,
  },
  {
    id: 'soup-2',
    name: 'Sweet Corn Vegetable Soup',
    category: 'Soups',
    description: 'Comforting velvet broth with crushed golden corn kernels and crisp garden vegetables.',
    priceInr: null,
  },
  {
    id: 'soup-3',
    name: 'Hot & Sour Soup',
    category: 'Soups',
    description: 'Tangy, pepper-warmed Indo-Chinese soup tossed with finely shredded seasonal greens.',
    priceInr: null,
  },
  {
    id: 'soup-4',
    name: 'Manchow Soup',
    category: 'Soups',
    description: 'Aromatic soy-garlic vegetable broth finished with crisp golden fried noodles.',
    priceInr: null,
  },

  // 2. Starters
  {
    id: 'str-1',
    name: 'Crispy Corn Salt & Pepper',
    category: 'Starters',
    description: 'Lightly battered sweet corn kernels tossed with cracked black pepper, spring onion, and aromatics.',
    priceInr: null,
  },
  {
    id: 'str-2',
    name: 'Cheesy Jalapeno Poppers',
    category: 'Starters',
    description: 'Golden crisp bites filled with warm spiced cheese and mild green jalapeno.',
    priceInr: null,
  },
  {
    id: 'str-3',
    name: 'Stuffed Mushroom Delight',
    category: 'Starters',
    description: 'Button mushrooms filled with herb-seasoned cottage cheese and served piping hot.',
    priceInr: null,
  },

  // 3. Indian Starters
  {
    id: 'istr-1',
    name: 'Paneer Tikka',
    category: 'Indian Starters',
    description: 'Cottage cheese cubes marinated in hung curd and gentle spices, flame-roasted with peppers and onion.',
    priceInr: null,
    featured: true,
  },
  {
    id: 'istr-2',
    name: 'Hara Bhara Kabab',
    category: 'Indian Starters',
    description: 'Pan-seared spinach, green pea, and potato patties finished with roasted cashew notes.',
    priceInr: null,
  },
  {
    id: 'istr-3',
    name: 'Malai Broccoli',
    category: 'Indian Starters',
    description: 'Tender broccoli florets glazed in delicate cream, cardamom, and white pepper.',
    priceInr: null,
  },
  {
    id: 'istr-4',
    name: 'Assorted Veg Tandoori Platter',
    category: 'Indian Starters',
    description: 'A generous sharing selection of seasonal tandoor-roasted vegetarian starters and mint chutney.',
    priceInr: null,
    featured: true,
  },

  // 4. Chinese Starters
  {
    id: 'cstr-1',
    name: 'Paneer Chilli Dry',
    category: 'Chinese Starters',
    description: 'Wok-tossed cottage cheese with bell peppers, green chillies, garlic, and savoury soy glaze.',
    priceInr: null,
    featured: true,
  },
  {
    id: 'cstr-2',
    name: 'Veg Manchurian Dry',
    category: 'Chinese Starters',
    description: 'Crisp vegetable dumplings tossed in ginger-garlic sauce and fresh spring onions.',
    priceInr: null,
  },
  {
    id: 'cstr-3',
    name: 'Crispy Veg Honey Chilli',
    category: 'Chinese Starters',
    description: 'Crunchy julienned vegetables coated in a balanced sweet-chilli glaze and toasted sesame.',
    priceInr: null,
  },

  // 5. Main Course – Indian
  {
    id: 'mci-1',
    name: 'Veg Kadai',
    category: 'Main Course – Indian',
    description: 'Fresh seasonal vegetables cooked with pounded coriander seeds, bell peppers, and spiced tomato masala.',
    priceInr: null,
  },
  {
    id: 'mci-2',
    name: 'Dal Tadka',
    category: 'Main Course – Indian',
    description: 'Yellow lentils tempered with golden garlic, cumin, whole red chilli, and pure ghee.',
    priceInr: null,
  },
  {
    id: 'mci-3',
    name: 'Veg Kolhapuri',
    category: 'Main Course – Indian',
    description: 'Hearty mixed vegetables simmered in a robust roasted coconut and red chilli gravy.',
    priceInr: null,
  },
  {
    id: 'mci-4',
    name: 'Malai Kofta',
    category: 'Main Course – Indian',
    description: 'Soft cottage cheese and dry-fruit dumplings nestled in a silky cashew-tomato curry.',
    priceInr: null,
  },

  // 6. Main Course – Chinese
  {
    id: 'mcc-1',
    name: 'Veg Hakka Noodles',
    category: 'Main Course – Chinese',
    description: 'Classic wok-tossed noodles with crisp cabbage, carrot, capsicum, and light soy seasoning.',
    priceInr: null,
  },
  {
    id: 'mcc-2',
    name: 'Veg Fried Rice',
    category: 'Main Course – Chinese',
    description: 'Fluffy long-grain rice stir-fried on high flame with finely diced vegetables and scallions.',
    priceInr: null,
  },
  {
    id: 'mcc-3',
    name: 'Veg Manchurian Gravy',
    category: 'Main Course – Chinese',
    description: 'Golden vegetable dumplings simmered in a savoury aromatic soy-garlic gravy.',
    priceInr: null,
  },
  {
    id: 'mcc-4',
    name: 'Schezwan Noodles',
    category: 'Main Course – Chinese',
    description: 'Stir-fried noodles infused with house-style red chilli garlic Schezwan sauce.',
    priceInr: null,
  },

  // 7. Punjabi Specialities
  {
    id: 'punj-1',
    name: 'Paneer Butter Masala',
    category: 'Punjabi Specialities',
    description: 'Tender paneer cubes simmered in a rich, velvety tomato-butter gravy scented with kasuri methi.',
    priceInr: null,
    featured: true,
  },
  {
    id: 'punj-2',
    name: 'Dal Makhani',
    category: 'Punjabi Specialities',
    description: 'Slow-cooked whole black lentils finished patiently with cream, butter, and warm spices.',
    priceInr: null,
    featured: true,
  },
  {
    id: 'punj-3',
    name: 'Paneer Lababdar',
    category: 'Punjabi Specialities',
    description: 'Cottage cheese simmered in a lightly spiced onion-tomato gravy with grated paneer richness.',
    priceInr: null,
  },
  {
    id: 'punj-4',
    name: 'Amritsari Chole',
    category: 'Punjabi Specialities',
    description: 'Traditional slow-braised chickpeas layered with tangy spices and fresh ginger juliennes.',
    priceInr: null,
  },

  // 8. Rice and Biryani
  {
    id: 'rice-1',
    name: 'Subz Dum Biryani',
    category: 'Rice and Biryani',
    description: 'Fragrant basmati rice layered with saffron, mint, caramelised onions, and spiced vegetables.',
    priceInr: null,
    featured: true,
  },
  {
    id: 'rice-2',
    name: 'Paneer Tikka Biryani',
    category: 'Rice and Biryani',
    description: 'Smoky tandoori paneer folded into aromatic long-grain basmati rice and whole spices.',
    priceInr: null,
  },
  {
    id: 'rice-3',
    name: 'Jeera Rice',
    category: 'Rice and Biryani',
    description: 'Steamed basmati grains gently tossed with roasted cumin seeds and fresh coriander.',
    priceInr: null,
  },
  {
    id: 'rice-4',
    name: 'Veg Pulao',
    category: 'Rice and Biryani',
    description: 'Mildly spiced fragrant rice tossed with seasonal vegetables and whole garam masala.',
    priceInr: null,
  },

  // 9. Breads and Rotis
  {
    id: 'brd-1',
    name: 'Butter Naan',
    category: 'Breads and Rotis',
    description: 'Soft leavened flatbread baked in the clay tandoor and brushed with warm butter.',
    priceInr: null,
  },
  {
    id: 'brd-2',
    name: 'Garlic Naan',
    category: 'Breads and Rotis',
    description: 'Tandoor-baked naan crowned with roasted minced garlic, fresh coriander, and butter.',
    priceInr: null,
  },
  {
    id: 'brd-3',
    name: 'Tandoori Roti',
    category: 'Breads and Rotis',
    description: 'Wholesome whole-wheat flatbread crisped over charcoal heat (plain or butter).',
    priceInr: null,
  },
  {
    id: 'brd-4',
    name: 'Laccha Paratha',
    category: 'Breads and Rotis',
    description: 'Flaky, multi-layered whole-wheat bread roasted to a golden finish.',
    priceInr: null,
  },

  // 10. South Indian Specialities
  {
    id: 'si-1',
    name: 'Masala Dosa',
    category: 'South Indian Specialities',
    description: 'Crisp golden fermented rice-and-lentil crepe stuffed with mildly spiced potato masala.',
    priceInr: null,
  },
  {
    id: 'si-2',
    name: 'Mysore Masala Dosa',
    category: 'South Indian Specialities',
    description: 'Crisp dosa lined with aromatic red chutney and classic spiced potato filling.',
    priceInr: null,
  },
  {
    id: 'si-3',
    name: 'Idli Sambar',
    category: 'South Indian Specialities',
    description: 'Steamed fluffy rice cakes paired with warm lentil sambar and fresh coconut chutney.',
    priceInr: null,
  },
  {
    id: 'si-4',
    name: 'Onion Uttapam',
    category: 'South Indian Specialities',
    description: 'Thick savoury lentil pancake griddled with finely chopped onions, tomato, and herbs.',
    priceInr: null,
  },

  // 11. Snacks
  {
    id: 'snk-1',
    name: 'Masala Fries',
    category: 'Snacks',
    description: 'Golden crisp potato fries dusted with tangy house spice seasoning.',
    priceInr: null,
  },
  {
    id: 'snk-2',
    name: 'Cheese Garlic Bread',
    category: 'Snacks',
    description: 'Toasted artisan bread topped with herb garlic butter and melted mozzarella.',
    priceInr: null,
  },
  {
    id: 'snk-3',
    name: 'Pav Bhaji',
    category: 'Snacks',
    description: 'Slow-mashed spiced vegetable medley served with butter-toasted soft pav rolls.',
    priceInr: null,
  },

  // 12. Pizza and Pasta
  {
    id: 'pp-1',
    name: 'Classic Margherita Pizza',
    category: 'Pizza and Pasta',
    description: 'Crisp hand-stretched crust topped with bright tomato sauce, mozzarella, and sweet basil.',
    priceInr: null,
  },
  {
    id: 'pp-2',
    name: 'Farmhouse Veg Pizza',
    category: 'Pizza and Pasta',
    description: 'Loaded with bell peppers, sweet corn, mushrooms, olives, onions, and melted cheese.',
    priceInr: null,
  },
  {
    id: 'pp-3',
    name: 'Penne Alfredo Pasta',
    category: 'Pizza and Pasta',
    description: 'Tender penne enveloped in a silky garlic-parmesan white cream sauce with herbs.',
    priceInr: null,
  },
  {
    id: 'pp-4',
    name: 'Arrabbiata Red Sauce Pasta',
    category: 'Pizza and Pasta',
    description: 'Penne tossed in tangy slow-cooked tomato sauce with chilli flakes, basil, and garlic.',
    priceInr: null,
  },

  // 13. Sandwiches
  {
    id: 'snd-1',
    name: 'Veg Cheese Grilled Sandwich',
    category: 'Sandwiches',
    description: 'Crisp golden-pressed sandwich layered with fresh garden vegetables, mint chutney, and cheese.',
    priceInr: null,
  },
  {
    id: 'snd-2',
    name: 'Paneer Tikka Sandwich',
    category: 'Sandwiches',
    description: 'Grilled sandwich filled with smoky marinated cottage cheese, onion, and creamy dressing.',
    priceInr: null,
  },
  {
    id: 'snd-3',
    name: 'Club Veg Sandwich',
    category: 'Sandwiches',
    description: 'Classic triple-layered vegetarian club sandwich served crisp and ready for sharing.',
    priceInr: null,
  },

  // 14. Mocktails and Beverages
  {
    id: 'bev-1',
    name: 'Fresh Lime Soda',
    category: 'Mocktails and Beverages',
    description: 'Chilled sparkling citrus cooler served sweet, salted, or balanced.',
    priceInr: null,
  },
  {
    id: 'bev-2',
    name: 'Virgin Mint Mojito',
    category: 'Mocktails and Beverages',
    description: 'Refreshing muddled mint leaves, fresh lime, light sweetness, and sparkling fizz.',
    priceInr: null,
  },
  {
    id: 'bev-3',
    name: 'Cold Coffee',
    category: 'Mocktails and Beverages',
    description: 'Creamy chilled blended coffee topped with light velvety froth.',
    priceInr: null,
  },
  {
    id: 'bev-4',
    name: 'Masala Chaas',
    category: 'Mocktails and Beverages',
    description: 'Cooling churned buttermilk gently spiced with roasted cumin, ginger, and coriander.',
    priceInr: null,
  },

  // 15. Desserts
  {
    id: 'des-1',
    name: 'Gulab Jamun',
    category: 'Desserts',
    description: 'Warm golden milk-solid dumplings steeped delicately in cardamom and rose-scented syrup.',
    priceInr: null,
  },
  {
    id: 'des-2',
    name: 'Sizzling Brownie with Ice Cream',
    category: 'Desserts',
    description: 'Warm chocolate walnut brownie served on a hot platter with vanilla ice cream and fudge.',
    priceInr: null,
  },
  {
    id: 'des-3',
    name: 'Malai Kulfi',
    category: 'Desserts',
    description: 'Traditional dense slow-reduced milk kulfi accented with saffron and pistachio slivers.',
    priceInr: null,
  },

  // 16. Combos and Thalis
  {
    id: 'cmb-1',
    name: 'Vegetarian Royal Thali',
    category: 'Combos and Thalis',
    description: 'Complete Indian meal platter — confirm daily curries, bread, rice, sweet, and accompaniment on WhatsApp.',
    priceInr: null,
  },
  {
    id: 'cmb-2',
    name: 'North Indian Mini Meal Combo',
    category: 'Combos and Thalis',
    description: 'Curated single-guest vegetarian pairing; enquire for current choices and confirmed price.',
    priceInr: null,
  },
  {
    id: 'cmb-3',
    name: 'Family Sharing Combo',
    category: 'Combos and Thalis',
    description: 'Designed for relaxed group dining across starters, mains, breads, and rice.',
    priceInr: null,
  },
];

export const FEATURED_MENU_ITEMS = MENU_ITEMS.filter((item) => item.featured);
