import { useEffect, useState, type FormEvent } from 'react';
import {
  Briefcase,
  CakeSlice,
  Calendar,
  ExternalLink,
  MessageCircle,
  Quote,
  ShoppingBag,
  Star,
  Truck,
  Users,
  Utensils,
  Wine,
  X,
} from 'lucide-react';
import {
  POSITIVE_REVIEWS,
  SERVICES,
  SPECIAL_OFFERS,
  buildWhatsAppUrl,
  type ServiceItem,
} from '../data/restaurant';

function ServiceIcon({ iconKey }: { iconKey: ServiceItem['iconKey'] }) {
  const cls = 'w-5 h-5 text-[#5E1924]';
  switch (iconKey) {
    case 'users':
      return <Users className={cls} strokeWidth={1.7} />;
    case 'utensils':
      return <Utensils className={cls} strokeWidth={1.7} />;
    case 'cake':
      return <CakeSlice className={cls} strokeWidth={1.7} />;
    case 'glass':
      return <Wine className={cls} strokeWidth={1.7} />;
    case 'calendar':
      return <Calendar className={cls} strokeWidth={1.7} />;
    case 'bag':
      return <ShoppingBag className={cls} strokeWidth={1.7} />;
    case 'truck':
      return <Truck className={cls} strokeWidth={1.7} />;
    case 'briefcase':
      return <Briefcase className={cls} strokeWidth={1.7} />;
  }
}

export function ServicesReviewsOffers() {
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [guestName, setGuestName] = useState('');
  const [visitDate, setVisitDate] = useState('');
  const [rating, setRating] = useState<number>(0);
  const [feedback, setFeedback] = useState('');
  const [formError, setFormError] = useState('');
  const [preparedReviewUrl, setPreparedReviewUrl] = useState<string | null>(
    null
  );

  useEffect(() => {
    if (!reviewModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setReviewModalOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [reviewModalOpen]);

  const handleReviewSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) {
      setFormError('Please enter your name.');
      return;
    }
    if (rating < 1) {
      setFormError('Please select a star rating from 1 to 5.');
      return;
    }
    if (feedback.trim().length < 10) {
      setFormError('Please share a brief note about your visit.');
      return;
    }

    setFormError('');
    const lines = [
      'Hello Flavorful Fusion! I would like to share my dining experience:',
      `Name: ${guestName.trim()}`,
      `Rating: ${rating} / 5`,
      visitDate ? `Visit Date: ${visitDate}` : null,
      `Feedback: ${feedback.trim()}`,
    ].filter(Boolean);

    const url = buildWhatsAppUrl(lines.join('\n'));
    setPreparedReviewUrl(url);
  };

  return (
    <>
      {/* SECTION 8: OUR SERVICES AND FACILITIES */}
      <section
        id="services"
        aria-labelledby="services-heading"
        className="bg-[#FCF9F4] text-[#1D1B1A] py-20 sm:py-28"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.2em] uppercase text-[#5E1924] font-semibold mb-3">
              Our Services &amp; Facilities
            </p>
            <h2
              id="services-heading"
              className="font-serif text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.12] font-semibold text-[#1D1B1A]"
            >
              A Dining Experience for Every Occasion
            </h2>
            <p className="text-sm sm:text-[15px] text-[#4E4741] mt-3 leading-relaxed">
              Services marked “Confirm on WhatsApp” are pending official
              verification from the restaurant team and remain editable.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICES.map((service) => (
              <article
                key={service.title}
                className="group bg-[#F7F2EA] border border-[#DDD0BC] hover:border-[#C8A252]/70 transition-colors rounded-sm overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#22201E]">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </div>

                <div className="p-5 sm:p-6 flex flex-col justify-between gap-4 flex-1">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <ServiceIcon iconKey={service.iconKey} />
                      <span
                        className={`text-[11px] font-medium ${
                          service.status === 'Available'
                            ? 'text-[#264A32]'
                            : 'text-[#8D6A26]'
                        }`}
                      >
                        {service.status}
                      </span>
                    </div>

                    <h3 className="font-serif text-2xl font-semibold text-[#1D1B1A] leading-snug">
                      {service.title}
                    </h3>
                    <p className="text-sm text-[#4E4741] mt-2 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <a
                    href={buildWhatsAppUrl(service.whatsappPrompt)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5E1924] hover:text-[#1D1B1A] transition-colors pt-3 border-t border-[#DDD0BC]"
                  >
                    <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>Enquire via WhatsApp</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9: CUSTOMER TESTIMONIALS AND REVIEWS */}
      <section
        id="reviews"
        aria-labelledby="reviews-heading"
        className="bg-[#EDE4D5] text-[#1D1B1A] py-20 sm:py-28 border-y border-[#DDD0BC]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs tracking-[0.2em] uppercase text-[#5E1924] font-semibold mb-3">
                Customer Testimonials &amp; Reviews
              </p>
              <h2
                id="reviews-heading"
                className="font-serif text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.12] font-semibold text-[#1D1B1A]"
              >
                Our Guests, Our Happiness
              </h2>
              <p className="text-sm sm:text-[15px] text-[#4E4741] mt-3 leading-relaxed">
                Reflections from diners celebrating the flavours, hospitality,
                and serene atmosphere of Flavorful Fusion.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setPreparedReviewUrl(null);
                setFormError('');
                setReviewModalOpen(true);
              }}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-[#FCF9F4] bg-[#5E1924] hover:bg-[#752230] transition-colors rounded-sm whitespace-nowrap self-start lg:self-auto cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              Share Your Experience
            </button>
          </div>

          {/* Six positive reviews provided by the restaurant */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {POSITIVE_REVIEWS.map((review, index) => (
              <article
                key={review.id}
                className="bg-[#FCF9F4] border border-[#DDD0BC] rounded-sm p-6 sm:p-7 flex flex-col justify-between gap-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <Quote
                      className="w-6 h-6 text-[#C8A252] shrink-0"
                      aria-hidden="true"
                    />
                    <span className="font-serif text-sm font-semibold text-[#8D6A26] tabular-nums">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl font-semibold text-[#3E1019] leading-snug">
                    {review.title}
                  </h3>

                  <p className="text-sm sm:text-[15px] text-[#35312E] mt-3 leading-[1.75]">
                    “{review.quote}”
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E5DAC8] flex items-center justify-between text-xs text-[#665F58]">
                  <span>Guest Feedback</span>
                  <span className="text-[#8D6A26] font-medium">
                    Flavorful Fusion
                  </span>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-6 border-t border-[#D3C4AD] text-xs sm:text-[13px] text-[#4E4741]">
            <p>
              Google Reviews Link:{' '}
              <span className="font-medium text-[#1D1B1A]">
                To be connected once the restaurant’s verified Google listing
                URL is provided.
              </span>
            </p>
            <p className="text-[#665F58]">
              Optional guest video testimonials can be embedded here when supplied.
            </p>
          </div>
        </div>
      </section>

      {/* Share Your Experience Modal */}
      {reviewModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="share-experience-title"
          className="fixed inset-0 z-[100] bg-[#0E0D0C]/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setReviewModalOpen(false)}
        >
          <div
            className="w-full max-w-lg bg-[#FCF9F4] text-[#1D1B1A] rounded-sm border border-[#C8A252]/40 p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setReviewModalOpen(false)}
              aria-label="Close feedback modal"
              className="absolute top-4 right-4 w-9 h-9 inline-flex items-center justify-center text-[#575049] hover:text-[#1D1B1A] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h3
              id="share-experience-title"
              className="font-serif text-3xl font-semibold text-[#1D1B1A]"
            >
              Share Your Experience
            </h3>
            <p className="text-sm text-[#4E4741] mt-1.5 leading-relaxed">
              Send your honest feedback directly to Flavorful Fusion on
              WhatsApp. Verified reviews may be featured here with your
              permission.
            </p>

            {preparedReviewUrl ? (
              <div className="mt-6 space-y-4">
                <div className="p-4 bg-[#E5EFE8] border border-[#2E5A3C]/25 rounded-sm text-sm text-[#1F3D29]">
                  Thank you, <strong>{guestName}</strong>. Your feedback message
                  is ready to share with our team on WhatsApp.
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={preparedReviewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#FCF9F4] bg-[#264A32] hover:bg-[#2E5A3C] rounded-sm"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Send via WhatsApp
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setPreparedReviewUrl(null);
                      setGuestName('');
                      setVisitDate('');
                      setRating(0);
                      setFeedback('');
                      setReviewModalOpen(false);
                    }}
                    className="px-5 py-3 text-sm font-medium border border-[#DDD0BC] text-[#1D1B1A] hover:bg-[#F0E8DC] rounded-sm cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleReviewSubmit} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="rev-name"
                    className="block text-xs font-semibold text-[#35312E] mb-1.5"
                  >
                    Your Name *
                  </label>
                  <input
                    id="rev-name"
                    type="text"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F7F2EA] border border-[#DDD0BC] focus:border-[#5E1924] rounded-sm focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <span className="block text-xs font-semibold text-[#35312E] mb-1.5">
                      Your Rating *
                    </span>
                    <div className="flex items-center gap-1.5 h-[42px]">
                      {[1, 2, 3, 4, 5].map((num) => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => setRating(num)}
                          aria-label={`Rate ${num} out of 5 stars`}
                          className="p-1 text-[#B48A3B] hover:scale-110 transition-transform cursor-pointer"
                        >
                          <Star
                            className={`w-6 h-6 ${
                              num <= rating ? 'fill-[#C8A252] text-[#C8A252]' : 'text-[#BFB19B]'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="rev-date"
                      className="block text-xs font-semibold text-[#35312E] mb-1.5"
                    >
                      Date of Visit (optional)
                    </label>
                    <input
                      id="rev-date"
                      type="date"
                      value={visitDate}
                      onChange={(e) => setVisitDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F7F2EA] border border-[#DDD0BC] focus:border-[#5E1924] rounded-sm focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="rev-text"
                    className="block text-xs font-semibold text-[#35312E] mb-1.5"
                  >
                    Your Experience *
                  </label>
                  <textarea
                    id="rev-text"
                    rows={4}
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    placeholder="Tell us what you enjoyed about the food, ambience, or hospitality..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F7F2EA] border border-[#DDD0BC] focus:border-[#5E1924] rounded-sm focus:outline-none resize-none"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-xs text-[#8C1D28] font-medium">
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full py-3 px-5 text-sm font-medium text-[#FCF9F4] bg-[#5E1924] hover:bg-[#752230] transition-colors rounded-sm cursor-pointer"
                >
                  Prepare WhatsApp Feedback
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* SECTION 10: SPECIAL OFFERS AND COMBOS */}
      <section
        id="offers"
        aria-labelledby="offers-heading"
        className="bg-[#290A10] text-[#FCF9F4] py-20 sm:py-28"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.2em] uppercase text-[#DCBC76] font-semibold mb-3">
              Special Offers &amp; Combos
            </p>
            <h2
              id="offers-heading"
              className="font-serif text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.12] font-semibold text-[#FCF9F4]"
            >
              Delicious Deals, Wonderful Moments
            </h2>
            <p className="text-sm sm:text-[15px] text-[#EDE4D5]/80 mt-3 leading-relaxed">
              Promotions and meal combos are announced only once approved by the
              restaurant. Message us on WhatsApp to confirm current
              availability.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SPECIAL_OFFERS.map((offer) => (
              <article
                key={offer.title}
                className="bg-[#3E1019]/70 border border-[#C8A252]/30 rounded-sm p-6 flex flex-col justify-between gap-5"
              >
                <div>
                  <p className="text-[11px] tracking-[0.14em] uppercase text-[#DCBC76]">
                    {offer.subtitle}
                  </p>
                  <h3 className="font-serif text-2xl font-semibold text-[#FCF9F4] mt-1.5 leading-snug">
                    {offer.title}
                  </h3>
                  <p className="text-sm text-[#EDE4D5]/82 mt-2 leading-relaxed">
                    {offer.description}
                  </p>
                </div>

                <a
                  href={buildWhatsAppUrl(offer.whatsappPrompt)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-medium text-[#DCBC76] hover:text-[#FCF9F4] pt-3 border-t border-[#FCF9F4]/12 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>Ask on WhatsApp for Current Details</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
