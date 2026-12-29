import { Check } from 'lucide-react';
import { ABOUT_HIGHLIGHTS, OWNER_PHOTO, RESTAURANT } from '../data/restaurant';

export function AboutAndOwner() {
  return (
    <>
      {/* SECTION 2: ABOUT OUR RESTAURANT */}
      <section
        id="about"
        aria-labelledby="about-heading"
        className="bg-[#F7F2EA] text-[#1D1B1A] py-20 sm:py-28"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Editorial Copy */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs tracking-[0.2em] uppercase text-[#5E1924] font-semibold mb-3">
              About Our Restaurant
            </p>
            <h2
              id="about-heading"
              className="font-serif text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.12] font-semibold text-[#1D1B1A]"
            >
              A Passion for Food, A Love for Flavours
            </h2>

            <div className="w-16 h-px bg-[#B48A3B] my-6" aria-hidden="true" />

            <p className="text-[15px] sm:text-base text-[#35312E] leading-[1.8] max-w-[60ch]">
              At Flavorful Fusion, we believe that great food brings people
              together. Our restaurant celebrates the richness of vegetarian
              cuisine by bringing together delicious flavours, quality
              ingredients and a welcoming dining atmosphere.
            </p>
            <p className="text-[15px] sm:text-base text-[#35312E] leading-[1.8] mt-4 max-w-[60ch]">
              Whether you are planning a family dinner, a casual lunch or a
              special celebration, Flavorful Fusion offers a beautiful setting
              to enjoy memorable moments with your loved ones.
            </p>

            {/* Unboxed refined highlight list */}
            <ul className="mt-8 pt-6 border-t border-[#DDD0BC] grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3.5">
              {ABOUT_HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-sm font-medium text-[#1D1B1A]"
                >
                  <Check
                    className="w-4 h-4 text-[#2E5A3C] shrink-0"
                    strokeWidth={2.2}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Real Interior Photography (Arched framing echoes restaurant entrance) */}
          <div className="lg:col-span-6 grid grid-cols-12 gap-4 items-stretch min-h-[380px] sm:min-h-[460px]">
            <div className="col-span-7 overflow-hidden rounded-t-[120px] rounded-b-sm bg-[#22201E]">
              <img
                src="/assets/aistudio/ChatGPT_Image_Dec_29__2026__09_09_06_PM_7b85cda6.webp"
                alt="Warm tiered chandeliers and ochre velvet banquette inside Flavorful Fusion Pure Veg Restaurant"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
              />
            </div>
            <div className="col-span-5 flex flex-col gap-4">
              <div className="flex-1 overflow-hidden rounded-sm bg-[#22201E]">
                <img
                  src="/assets/aistudio/ChatGPT_Image_Dec_29__2026__09_09_33_PM_61916b0a.webp"
                  alt="Hanging brass fern planters and glass globe pendants over velvet seating at Flavorful Fusion"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
              <div className="bg-[#3E1019] text-[#FCF9F4] p-5 sm:p-6 rounded-sm">
                <p className="font-serif text-3xl sm:text-4xl font-semibold text-[#DCBC76] tabular-nums leading-none">
                  100%
                </p>
                <p className="text-xs sm:text-[13px] text-[#EDE4D5]/90 mt-2 leading-snug">
                  Dedicated Pure Vegetarian Dining in Hiranandani Estate, Thane
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: MEET THE OWNER – MR. VARUN SHETTY */}
      <section
        id="owner"
        aria-labelledby="owner-heading"
        className="bg-[#151413] text-[#FCF9F4] py-20 sm:py-28 border-y border-[#C8A252]/20"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Owner & Founder Portrait */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-[380px] aspect-[4/5] rounded-t-[190px] rounded-b-sm border border-[#C8A252]/45 bg-[#1C1A19] p-2.5 shadow-2xl">
              <div className="relative w-full h-full rounded-t-[178px] rounded-b-sm overflow-hidden bg-[#151413]">
                <img
                  src={OWNER_PHOTO}
                  alt={`${RESTAURANT.owner}, Owner and Founder of ${RESTAURANT.fullName}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0E0D0C]/92 via-[#0E0D0C]/50 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 text-center">
                  <p className="font-serif text-2xl sm:text-[26px] font-semibold text-[#FCF9F4] leading-tight">
                    {RESTAURANT.owner}
                  </p>
                  <p className="text-[11px] tracking-[0.18em] uppercase text-[#DCBC76] mt-1">
                    Owner &amp; Founder
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Owner Story */}
          <div className="lg:col-span-7">
            <p className="text-xs tracking-[0.2em] uppercase text-[#DCBC76] font-semibold mb-3">
              Meet the Owner
            </p>
            <h2
              id="owner-heading"
              className="font-serif text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.12] font-semibold text-[#FCF9F4]"
            >
              Meet the Visionary Behind Flavorful Fusion
            </h2>

            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#EDE4D5]">
              <span className="font-serif text-2xl font-semibold text-[#DCBC76]">
                {RESTAURANT.owner}
              </span>
              <span aria-hidden="true" className="text-[#C8A252]/60">·</span>
              <span className="tabular-nums font-medium">
                {RESTAURANT.ownerExperience}
              </span>
              <span aria-hidden="true" className="text-[#C8A252]/60">·</span>
              <span className="text-[#EDE4D5]/80">
                {RESTAURANT.locationShort}
              </span>
            </div>

            <div className="w-16 h-px bg-[#C8A252]/60 my-6" aria-hidden="true" />

            <p className="text-[15px] sm:text-base text-[#EDE4D5]/88 leading-[1.85] max-w-[62ch]">
              With 15 years of experience in the food business, Mr. Varun Shetty
              brings valuable industry knowledge, passion and dedication to the
              world of food and hospitality.
            </p>
            <p className="text-[15px] sm:text-base text-[#EDE4D5]/88 leading-[1.85] mt-4 max-w-[62ch]">
              His vision is to create a welcoming dining destination where
              people can enjoy delicious vegetarian food, beautiful ambience and
              memorable experiences.
            </p>

            {/* Three grounded pillars (zero fabricated credentials or awards) */}
            <div className="mt-10 pt-8 border-t border-[#FCF9F4]/12 grid grid-cols-1 sm:grid-cols-3 gap-8">
              <div>
                <p className="font-serif text-2xl font-semibold text-[#DCBC76] tabular-nums">
                  15 Years
                </p>
                <p className="text-xs text-[#EDE4D5]/75 mt-1.5 leading-relaxed">
                  Hands-on experience in the food business and guest service.
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold text-[#DCBC76]">
                  Pure Veg Focus
                </p>
                <p className="text-xs text-[#EDE4D5]/75 mt-1.5 leading-relaxed">
                  Dedicated to satisfying vegetarian dining for every generation.
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold text-[#DCBC76]">
                  Guest Commitment
                </p>
                <p className="text-xs text-[#EDE4D5]/75 mt-1.5 leading-relaxed">
                  Built on warmth, comfort, cleanliness, and lasting memories.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
