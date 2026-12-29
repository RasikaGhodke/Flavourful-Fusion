import { ArrowDown, Calendar, MessageCircle, UtensilsCrossed } from 'lucide-react';
import {
  HERO_EXTERIOR_IMAGE,
  RESTAURANT,
  buildWhatsAppUrl,
} from '../data/restaurant';

export function HeroSection() {
  return (
    <section
      id="home"
      aria-label="Flavorful Fusion Hero"
      className="relative min-h-[100svh] w-full flex flex-col justify-end overflow-hidden bg-[#141312]"
    >
      {/* Actual Restaurant Exterior Photograph */}
      <div className="absolute inset-0">
        <img
          src={HERO_EXTERIOR_IMAGE}
          alt="Flavorful Fusion Pure Veg Restaurant illuminated exterior facade with arched glass doors and patio seating in Hiranandani Estate, Thane"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-[center_24%] animate-hero-zoom"
        />
        {/* Measured contrast scrim: preserves glowing signage in upper frame while ensuring strong AA+ legibility below */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0E0D0C]/95 via-[#0E0D0C]/55 to-[#0E0D0C]/25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0E0D0C]/65 via-transparent to-[#0E0D0C]/35"
        />
      </div>

      {/* Hero Foreground Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 pt-40 pb-12 sm:pb-16">
        <div className="max-w-3xl">
          <p className="animate-fade-rise text-[13px] sm:text-sm tracking-[0.18em] uppercase text-[#DCBC76] font-medium mb-4">
            Pure Vegetarian Dining · {RESTAURANT.locationShort}
          </p>

          <h1 className="animate-fade-rise-delay-1 font-serif text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.06] font-semibold text-[#FCF9F4] tracking-[-0.01em]">
            Welcome to Flavorful Fusion
          </h1>

          <p className="animate-fade-rise-delay-2 font-serif italic text-xl sm:text-2xl md:text-[28px] text-[#EDE4D5] mt-3 sm:mt-4 leading-snug">
            “{RESTAURANT.tagline}”
          </p>

          <p className="animate-fade-rise-delay-2 text-[15px] sm:text-base text-[#EDE4D5]/88 leading-relaxed mt-4 max-w-2xl">
            Experience the perfect blend of taste, tradition and modern dining at
            Flavorful Fusion Pure Veg Restaurant.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="animate-fade-rise-delay-3 mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5">
            <a
              href="#menu"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold tracking-wide text-[#141312] bg-[#C8A252] hover:bg-[#DCBC76] transition-colors rounded-sm whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FCF9F4]"
            >
              <UtensilsCrossed className="w-4 h-4 shrink-0" />
              Explore Our Menu
            </a>

            <a
              href="#reserve"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-medium tracking-wide text-[#FCF9F4] bg-[#5E1924]/90 hover:bg-[#752230] border border-[#C8A252]/45 transition-colors rounded-sm whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A252]"
            >
              <Calendar className="w-4 h-4 shrink-0" />
              Book a Table
            </a>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-medium tracking-wide text-[#FCF9F4] bg-[#264A32]/90 hover:bg-[#2E5A3C] border border-[#FCF9F4]/25 transition-colors rounded-sm whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A252]"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              Chat on WhatsApp
            </a>
          </div>
        </div>

        {/* Quiet Bottom Metadata Strip */}
        <div className="mt-10 sm:mt-14 pt-5 border-t border-[#FCF9F4]/15 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs sm:text-[13px] text-[#EDE4D5]/80">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>100% Pure Vegetarian</span>
            <span aria-hidden="true" className="text-[#C8A252]">·</span>
            <span>{RESTAURANT.owner}</span>
            <span aria-hidden="true" className="text-[#C8A252]">·</span>
            <span className="tabular-nums">15 Years in the Food Business</span>
          </div>

          <a
            href="#about"
            className="inline-flex items-center gap-2 text-[#DCBC76] hover:text-[#FCF9F4] transition-colors self-start sm:self-auto"
          >
            <span>Scroll to explore</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
