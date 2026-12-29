import { useMemo, useState } from 'react';
import { ChevronDown, MessageCircle, Search, X } from 'lucide-react';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuCategory,
} from '../data/menu';
import { buildWhatsAppUrl } from '../data/restaurant';
import { PureVegIcon } from './BrandMark';

type ActiveFilter = 'All' | MenuCategory;

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<ActiveFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllCategories, setShowAllCategories] = useState(false);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesCategory =
        activeCategory === 'All' || item.category === activeCategory;
      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;
      return (
        item.name.toLowerCase().includes(normalizedQuery) ||
        item.category.toLowerCase().includes(normalizedQuery) ||
        item.description.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [activeCategory, normalizedQuery]);

  const groupedByCategory = useMemo(() => {
    const map = new Map<MenuCategory, typeof filteredItems>();
    for (const item of filteredItems) {
      const existing = map.get(item.category);
      if (existing) {
        existing.push(item);
      } else {
        map.set(item.category, [item]);
      }
    }
    return Array.from(map.entries());
  }, [filteredItems]);

  const shouldSliceGroups =
    activeCategory === 'All' && !normalizedQuery && !showAllCategories;
  const visibleGroups = shouldSliceGroups
    ? groupedByCategory.slice(0, 6)
    : groupedByCategory;

  const formatPrice = (priceInr: number | null) =>
    priceInr !== null ? `₹${priceInr.toLocaleString('en-IN')}` : 'Price on Request';

  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="bg-[#FCF9F4] text-[#1D1B1A] py-20 sm:py-28"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-8 border-b border-[#DDD0BC]">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.2em] uppercase text-[#5E1924] font-semibold mb-3">
              Our Complete Food Menu
            </p>
            <h2
              id="menu-heading"
              className="font-serif text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.1] font-semibold text-[#1D1B1A]"
            >
              Explore Our Delicious Menu
            </h2>
            <p className="text-sm sm:text-[15px] text-[#4E4741] mt-3 leading-relaxed">
              16 pure vegetarian categories curated for family dining and every
              palate. Confirmed prices and today’s full menu card are shared
              directly on WhatsApp.
            </p>
          </div>

          <a
            href={buildWhatsAppUrl(
              'Hello Flavorful Fusion! Please share your latest menu card with confirmed prices.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#FCF9F4] bg-[#264A32] hover:bg-[#2E5A3C] transition-colors rounded-sm whitespace-nowrap shrink-0 self-start lg:self-auto"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            Request Menu Card on WhatsApp
          </a>
        </div>

        {/* Search & Filter Controls */}
        <div className="mt-8 flex flex-col gap-5">
          {/* Search Input */}
          <div className="relative max-w-md w-full">
            <Search
              className="w-4 h-4 text-[#665F58] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dishes or categories (e.g., Paneer, Dosa, Soup)..."
              aria-label="Search menu items"
              className="w-full pl-10 pr-10 py-3 text-sm bg-[#F7F2EA] border border-[#DDD0BC] focus:border-[#5E1924] rounded-sm text-[#1D1B1A] placeholder:text-[#787067] focus:outline-none focus:ring-1 focus:ring-[#5E1924]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-[#665F58] hover:text-[#1D1B1A]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Horizontal Scrollable Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Menu categories"
            className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'All'}
              onClick={() => setActiveCategory('All')}
              className={`px-4 py-2 text-xs sm:text-[13px] font-medium rounded-sm whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeCategory === 'All'
                  ? 'bg-[#5E1924] text-[#FCF9F4]'
                  : 'bg-[#F0E8DC] text-[#35312E] hover:bg-[#E5DAC8]'
              }`}
            >
              All Categories ({MENU_CATEGORIES.length})
            </button>

            {MENU_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 text-xs sm:text-[13px] font-medium rounded-sm whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  activeCategory === category
                    ? 'bg-[#5E1924] text-[#FCF9F4]'
                    : 'bg-[#F0E8DC] text-[#35312E] hover:bg-[#E5DAC8]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Listing */}
        {visibleGroups.length === 0 ? (
          <div className="mt-12 py-14 text-center border border-[#DDD0BC] bg-[#F7F2EA] rounded-sm px-6">
            <p className="font-serif text-2xl text-[#1D1B1A]">
              No matching dishes found
            </p>
            <p className="text-sm text-[#575049] mt-2">
              Try another keyword or ask our team on WhatsApp about custom
              vegetarian preparations.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('All');
              }}
              className="mt-5 px-5 py-2.5 text-sm font-medium bg-[#5E1924] text-[#FCF9F4] rounded-sm hover:bg-[#752230] transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-10 space-y-12">
            {visibleGroups.map(([category, items]) => (
              <div key={category}>
                <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-[#C8A252]/45">
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#3E1019]">
                    {category}
                  </h3>
                  <span className="text-xs text-[#665F58] tabular-nums shrink-0">
                    {items.length} {items.length === 1 ? 'dish' : 'dishes'} · Pure Veg
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
                  {items.map((dish) => {
                    const waLink = buildWhatsAppUrl(
                      `Hello Flavorful Fusion! I would like to enquire about "${dish.name}" (${dish.category}) — kindly share its current price and availability.`
                    );
                    return (
                      <article
                        key={dish.id}
                        className="flex flex-col justify-between gap-3 pb-5 border-b border-[#E5DAC8]"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="min-w-0">
                            <div className="flex items-center gap-2.5">
                              <PureVegIcon size="sm" />
                              <h4 className="text-base sm:text-[17px] font-semibold text-[#1D1B1A] leading-snug">
                                {dish.name}
                              </h4>
                            </div>
                            <p className="text-sm text-[#575049] mt-1.5 leading-relaxed">
                              {dish.description}
                            </p>
                          </div>

                          <div className="text-right shrink-0">
                            <p
                              className={`text-xs sm:text-[13px] font-semibold tabular-nums whitespace-nowrap ${
                                dish.priceInr !== null
                                  ? 'text-[#3E1019]'
                                  : 'text-[#8D6A26]'
                              }`}
                            >
                              {formatPrice(dish.priceInr)}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center justify-end">
                          <a
                            href={waLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#264A32] hover:text-[#1D1B1A] transition-colors"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            <span>Enquire on WhatsApp</span>
                          </a>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Expand / Collapse all 16 categories when browsing "All" */}
        {activeCategory === 'All' &&
          !normalizedQuery &&
          groupedByCategory.length > 6 && (
            <div className="mt-12 text-center">
              <button
                type="button"
                onClick={() => setShowAllCategories((prev) => !prev)}
                className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-medium border border-[#5E1924] text-[#5E1924] hover:bg-[#5E1924] hover:text-[#FCF9F4] transition-colors rounded-sm cursor-pointer"
              >
                <span>
                  {showAllCategories
                    ? 'Show Fewer Categories'
                    : `View All ${groupedByCategory.length} Menu Categories`}
                </span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    showAllCategories ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>
          )}

        {/* Honest Pricing Notice */}
        <p className="mt-10 pt-6 border-t border-[#DDD0BC] text-xs text-[#665F58] leading-relaxed">
          Note: Menu dishes represent our pure vegetarian categories and
          preparations. Items marked “Price on Request” will be updated with
          confirmed rates in ₹ directly from the restaurant menu card.
        </p>
      </div>
    </section>
  );
}
