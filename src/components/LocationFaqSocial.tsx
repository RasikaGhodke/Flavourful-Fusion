import { useState } from 'react';
import {
  ChevronDown,
  Clock,
  ExternalLink,
  Instagram,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import {
  FAQ_ITEMS,
  GALLERY_PHOTOS,
  RESTAURANT,
  buildWhatsAppUrl,
} from '../data/restaurant';

export function LocationFaqSocial({
  onOpenPhoto,
}: {
  onOpenPhoto: (indexInAll: number) => void;
}) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const socialStrip = GALLERY_PHOTOS.slice(0, 6);

  return (
    <>
      {/* SECTION 13: LOCATION AND GOOGLE MAPS */}
      <section
        id="location"
        aria-labelledby="location-heading"
        className="bg-[#EDE4D5] text-[#1D1B1A] py-20 sm:py-28 border-y border-[#DDD0BC]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs tracking-[0.2em] uppercase text-[#5E1924] font-semibold mb-3">
              Location &amp; Directions
            </p>
            <h2
              id="location-heading"
              className="font-serif text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.12] font-semibold text-[#1D1B1A]"
            >
              Find Us – Visit Flavorful Fusion
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Map Embed (General Hiranandani Estate area — no invented street pin) */}
            <div className="lg:col-span-7 min-h-[340px] sm:min-h-[400px] overflow-hidden rounded-sm border border-[#C8A252]/40 bg-[#DDD0BC]">
              <iframe
                title="Map showing Hiranandani Estate, Thane, Maharashtra"
                src={RESTAURANT.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[340px] sm:min-h-[400px] border-0"
              />
            </div>

            {/* Verified Location Details */}
            <div className="lg:col-span-5 bg-[#FCF9F4] border border-[#DDD0BC] rounded-sm p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-6">
                <div className="flex items-start gap-3.5">
                  <MapPin
                    className="w-5 h-5 text-[#5E1924] shrink-0 mt-0.5"
                    strokeWidth={1.8}
                  />
                  <div>
                    <h3 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#8D6A26]">
                      Location
                    </h3>
                    <p className="text-base font-medium text-[#1D1B1A] mt-1">
                      {RESTAURANT.locationFull}
                    </p>
                    <p className="text-xs text-[#665F58] mt-1 leading-relaxed">
                      Exact street address and landmark pin will be added once
                      confirmed by the restaurant.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-5 border-t border-[#E5DAC8]">
                  <Phone
                    className="w-5 h-5 text-[#5E1924] shrink-0 mt-0.5"
                    strokeWidth={1.8}
                  />
                  <div>
                    <h3 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#8D6A26]">
                      Phone &amp; WhatsApp
                    </h3>
                    <a
                      href={RESTAURANT.telHref}
                      className="text-base font-medium text-[#1D1B1A] hover:text-[#5E1924] mt-1 inline-block tabular-nums transition-colors"
                    >
                      {RESTAURANT.whatsappDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-5 border-t border-[#E5DAC8]">
                  <Clock
                    className="w-5 h-5 text-[#5E1924] shrink-0 mt-0.5"
                    strokeWidth={1.8}
                  />
                  <div>
                    <h3 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#8D6A26]">
                      Opening Hours
                    </h3>
                    <p className="text-sm text-[#4E4741] mt-1 leading-relaxed">
                      {RESTAURANT.openingHoursPlaceholder}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={RESTAURANT.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#FCF9F4] bg-[#5E1924] hover:bg-[#752230] transition-colors rounded-sm whitespace-nowrap"
                >
                  <Navigation className="w-4 h-4 shrink-0" />
                  Get Directions
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>
                <a
                  href={buildWhatsAppUrl(
                    'Hello Flavorful Fusion! Please share your exact restaurant location pin and today’s opening hours.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#264A32] border border-[#264A32]/40 hover:bg-[#E5EFE8] transition-colors rounded-sm whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  Ask for Pin
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 14: FREQUENTLY ASKED QUESTIONS */}
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="bg-[#FCF9F4] text-[#1D1B1A] py-20 sm:py-28"
      >
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs tracking-[0.2em] uppercase text-[#5E1924] font-semibold mb-3">
              Helpful Information
            </p>
            <h2
              id="faq-heading"
              className="font-serif text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.12] font-semibold text-[#1D1B1A]"
            >
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-12 divide-y divide-[#DDD0BC] border-y border-[#DDD0BC]">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const btnId = `faq-btn-${idx}`;

              return (
                <div key={item.question}>
                  <h3>
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full py-5 sm:py-6 flex items-center justify-between gap-6 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5E1924] rounded-sm"
                    >
                      <span className="font-serif text-xl sm:text-2xl font-semibold text-[#1D1B1A] leading-snug">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#8D6A26] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      className="pb-6 pr-8 text-sm sm:text-[15px] text-[#4E4741] leading-relaxed"
                    >
                      <p>{item.answer}</p>
                      {item.editableNote && (
                        <p className="text-xs text-[#8D6A26] mt-2">
                          Note: {item.editableNote}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 15: INSTAGRAM AND SOCIAL MEDIA */}
      <section
        id="social"
        aria-labelledby="social-heading"
        className="bg-[#151413] text-[#FCF9F4] py-20 sm:py-24 border-y border-[#C8A252]/20"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-[#DCBC76] font-semibold mb-3">
                Instagram &amp; Social Media
              </p>
              <h2
                id="social-heading"
                className="font-serif text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.12] font-semibold text-[#FCF9F4]"
              >
                Follow Our Flavourful Journey
              </h2>
            </div>

            <div className="flex items-center gap-3 text-sm text-[#EDE4D5]/80 border border-[#C8A252]/30 bg-[#22201E] px-4 py-2.5 rounded-sm self-start md:self-auto">
              <Instagram className="w-4 h-4 text-[#DCBC76] shrink-0" />
              <span>{RESTAURANT.instagramHandlePlaceholder}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
            {socialStrip.map((photo, idx) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => onOpenPhoto(idx)}
                aria-label={`View ${photo.title}`}
                className="group aspect-square overflow-hidden rounded-sm bg-[#22201E] border border-[#C8A252]/15 hover:border-[#C8A252]/60 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A252]"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </button>
            ))}
          </div>

          <p className="mt-6 text-xs text-[#EDE4D5]/65 leading-relaxed">
            Real restaurant ambience frames shown above. Official Instagram
            profile link and food photography posts will be connected once
            confirmed — no placeholder URLs are used.
          </p>
        </div>
      </section>
    </>
  );
}
