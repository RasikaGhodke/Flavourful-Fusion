import {
  DoorOpen,
  Heart,
  Leaf,
  MessageCircle,
  Sparkles,
  Users,
  UtensilsCrossed,
} from 'lucide-react';
import { FEATURED_MENU_ITEMS } from '../data/menu';
import {
  WHY_CHOOSE_ITEMS,
  buildWhatsAppUrl,
  type FeatureCardItem,
} from '../data/restaurant';
import { PureVegIcon } from './BrandMark';

function FeatureIcon({ iconKey }: { iconKey: FeatureCardItem['iconKey'] }) {
  const cls = 'w-5 h-5 text-[#8D6A26]';
  switch (iconKey) {
    case 'leaf':
      return <Leaf className={cls} strokeWidth={1.7} />;
    case 'sparkles':
      return <Sparkles className={cls} strokeWidth={1.7} />;
    case 'utensils':
      return <UtensilsCrossed className={cls} strokeWidth={1.7} />;
    case 'heart':
      return <Heart className={cls} strokeWidth={1.7} />;
    case 'users':
      return <Users className={cls} strokeWidth={1.7} />;
    case 'door':
      return <DoorOpen className={cls} strokeWidth={1.7} />;
  }
}

export function SpecialitiesAndWhy() {
  return (
    <>
      {/* SECTION 5: CHEF'S SPECIALS / CUSTOMER FAVOURITES */}
      <section
        id="specialities"
        aria-labelledby="specialities-heading"
        className="bg-[#3E1019] text-[#FCF9F4] py-20 sm:py-28 relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            {/* Showcase Copy + Cards */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <p className="text-xs tracking-[0.2em] uppercase text-[#DCBC76] font-semibold mb-3">
                  Signature Highlights
                </p>
                <h2
                  id="specialities-heading"
                  className="font-serif text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.12] font-semibold text-[#FCF9F4]"
                >
                  Our Customer Favourites
                </h2>
                <p className="text-sm sm:text-[15px] text-[#EDE4D5]/85 mt-3 max-w-xl leading-relaxed">
                  Explore a curated selection of beloved pure vegetarian dishes
                  from our menu. Confirm availability and current pricing with
                  our team on WhatsApp before your visit.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {FEATURED_MENU_ITEMS.map((dish) => {
                  const waUrl = buildWhatsAppUrl(
                    `Hello Flavorful Fusion! I would like to know more about "${dish.name}" (${dish.category}) and its confirmed price.`
                  );
                  return (
                    <article
                      key={dish.id}
                      className="bg-[#290A10]/70 border border-[#C8A252]/25 hover:border-[#C8A252]/55 transition-colors rounded-sm p-5 flex flex-col justify-between gap-4"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs text-[#DCBC76]">
                          <span className="truncate">{dish.category}</span>
                          <PureVegIcon size="sm" variant="dark" />
                        </div>
                        <h3 className="font-serif text-2xl font-semibold text-[#FCF9F4] mt-2 leading-tight">
                          {dish.name}
                        </h3>
                        <p className="text-xs sm:text-[13px] text-[#EDE4D5]/80 mt-2 leading-relaxed">
                          {dish.description}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-[#FCF9F4]/10 flex items-center justify-between gap-2">
                        <span className="text-xs font-medium text-[#DCBC76] tabular-nums">
                          {dish.priceInr !== null
                            ? `₹${dish.priceInr.toLocaleString('en-IN')}`
                            : 'Price on Request'}
                        </span>
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FCF9F4] hover:text-[#DCBC76] transition-colors whitespace-nowrap"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>Enquire</span>
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>

            {/* Atmospheric Real Interior Photography */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="flex-1 min-h-[340px] lg:min-h-0 overflow-hidden rounded-t-[140px] rounded-b-sm border border-[#C8A252]/30 bg-[#290A10]">
                <img
                  src="/assets/aistudio/ChatGPT_Image_Dec_29__2026__09_09_49_PM_31bcd4bb.webp"
                  alt="Tufted crimson wingback booths and illuminated brass shelving inside Flavorful Fusion Pure Veg Restaurant"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
              <p className="text-xs text-[#EDE4D5]/75 text-center leading-relaxed">
                Dine in our crimson wingback booths surrounded by warm brass
                lighting. Dish photography will be added as official photos are
                supplied.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: WHY CHOOSE FLAVORFUL FUSION? */}
      <section
        id="why-us"
        aria-labelledby="why-heading"
        className="bg-[#F7F2EA] text-[#1D1B1A] py-20 sm:py-28"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.2em] uppercase text-[#5E1924] font-semibold mb-3">
              Why Choose Flavorful Fusion
            </p>
            <h2
              id="why-heading"
              className="font-serif text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.12] font-semibold text-[#1D1B1A]"
            >
              What Makes Us Special?
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <article
                key={item.number}
                className="group bg-[#FCF9F4] border border-[#DDD0BC] hover:border-[#C8A252]/70 transition-colors rounded-sm overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#22201E]">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-6 flex flex-col gap-3 flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-xl font-semibold text-[#8D6A26] tabular-nums">
                      {item.number}.
                    </span>
                    <FeatureIcon iconKey={item.iconKey} />
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-[#1D1B1A] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#4E4741] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
