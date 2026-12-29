import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Instagram,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
  User,
} from 'lucide-react';
import { RESTAURANT, buildWhatsAppUrl } from '../data/restaurant';
import { BrandLogoMark } from './BrandMark';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Meet the Owner', href: '#owner' },
  { label: 'Our Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Reserve a Table', href: '#reserve' },
  { label: 'FAQ', href: '#faq' },
] as const;

const MENU_SHORTCUTS = [
  'Soups',
  'Indian Starters',
  'Chinese Starters',
  'Punjabi Specialities',
  'Rice and Biryani',
  'South Indian Specialities',
  'Pizza and Pasta',
  'Desserts',
] as const;

export function ContactAndFooter() {
  const [senderName, setSenderName] = useState('');
  const [senderPhone, setSenderPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);

  const handleEnquirySubmit = (e: FormEvent) => {
    e.preventDefault();
    if (senderName.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (message.trim().length < 6) {
      setError('Please enter your enquiry message.');
      return;
    }

    setError('');
    const lines = [
      'Hello Flavorful Fusion! Here is an enquiry from your website:',
      `Name: ${senderName.trim()}`,
      senderPhone.trim() ? `Phone: ${senderPhone.trim()}` : null,
      `Message: ${message.trim()}`,
    ].filter(Boolean);

    const url = buildWhatsAppUrl(lines.join('\n'));
    setPreparedUrl(url);
  };

  return (
    <>
      {/* SECTION 16: CONTACT US */}
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="bg-[#F7F2EA] text-[#1D1B1A] py-20 sm:py-28"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Verified Contact Details */}
          <div className="lg:col-span-5">
            <p className="text-xs tracking-[0.2em] uppercase text-[#5E1924] font-semibold mb-3">
              Contact Us
            </p>
            <h2
              id="contact-heading"
              className="font-serif text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.12] font-semibold text-[#1D1B1A]"
            >
              We Would Love to Hear From You
            </h2>
            <p className="text-sm sm:text-[15px] text-[#4E4741] mt-3 leading-relaxed">
              Reach out for menu questions, dining availability, group seating,
              or directions to our restaurant in Hiranandani Estate.
            </p>

            <div className="mt-8 space-y-5 border-t border-[#DDD0BC] pt-6">
              <div className="flex items-start gap-3.5">
                <User className="w-5 h-5 text-[#8D6A26] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-[#1D1B1A]">
                    {RESTAURANT.fullName}
                  </p>
                  <p className="text-xs text-[#4E4741] mt-0.5">
                    Owner: {RESTAURANT.owner} ({RESTAURANT.ownerExperience})
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#8D6A26] shrink-0 mt-0.5" />
                <p className="text-sm text-[#35312E]">
                  {RESTAURANT.locationFull}
                </p>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#8D6A26] shrink-0 mt-0.5" />
                <p className="text-sm text-[#35312E] tabular-nums">
                  WhatsApp / Call: {RESTAURANT.whatsappDisplay}
                </p>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-[#8D6A26] shrink-0 mt-0.5" />
                <p className="text-sm text-[#4E4741]">
                  {RESTAURANT.openingHoursPlaceholder}
                </p>
              </div>
            </div>

            {/* Direct Action Buttons */}
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={RESTAURANT.telHref}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#FCF9F4] bg-[#5E1924] hover:bg-[#752230] transition-colors rounded-sm whitespace-nowrap"
              >
                <Phone className="w-4 h-4 shrink-0" />
                Call Now
              </a>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#FCF9F4] bg-[#264A32] hover:bg-[#2E5A3C] transition-colors rounded-sm whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                WhatsApp Us
              </a>

              <a
                href={RESTAURANT.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#1D1B1A] border border-[#C8A252] hover:bg-[#EDE4D5] transition-colors rounded-sm whitespace-nowrap"
              >
                <Navigation className="w-4 h-4 shrink-0" />
                Directions
              </a>
            </div>
          </div>

          {/* Contact Enquiry Form */}
          <div className="lg:col-span-7 bg-[#FCF9F4] border border-[#DDD0BC] rounded-sm p-6 sm:p-10">
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1D1B1A]">
              Send an Enquiry
            </h3>
            <p className="text-xs sm:text-sm text-[#575049] mt-1.5 leading-relaxed">
              Your message will be formatted for direct delivery on WhatsApp so
              our team can assist you promptly.
            </p>

            {preparedUrl ? (
              <div className="mt-6 space-y-4">
                <div className="p-4 bg-[#E5EFE8] border border-[#2E5A3C]/25 rounded-sm flex items-start gap-3 text-sm text-[#1F3D29]">
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                  <p>
                    Thank you, <strong>{senderName}</strong>. Your enquiry is
                    ready to send via WhatsApp.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={preparedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#FCF9F4] bg-[#264A32] hover:bg-[#2E5A3C] rounded-sm"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Send on WhatsApp
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setPreparedUrl(null);
                      setSenderName('');
                      setSenderPhone('');
                      setMessage('');
                    }}
                    className="px-5 py-3 text-sm font-medium border border-[#DDD0BC] text-[#1D1B1A] hover:bg-[#F0E8DC] rounded-sm cursor-pointer"
                  >
                    New Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleEnquirySubmit}
                noValidate
                className="mt-6 space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="cnt-name"
                      className="block text-xs font-semibold text-[#35312E] mb-1.5"
                    >
                      Your Name *
                    </label>
                    <input
                      id="cnt-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Full name"
                      className="w-full px-3.5 py-3 text-sm bg-[#F7F2EA] border border-[#D3C4AD] focus:border-[#5E1924] rounded-sm focus:outline-none focus:ring-1 focus:ring-[#5E1924]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="cnt-phone"
                      className="block text-xs font-semibold text-[#35312E] mb-1.5"
                    >
                      Phone Number (optional)
                    </label>
                    <input
                      id="cnt-phone"
                      type="tel"
                      inputMode="tel"
                      value={senderPhone}
                      onChange={(e) => setSenderPhone(e.target.value)}
                      placeholder="+91 98XXXXXXXX"
                      className="w-full px-3.5 py-3 text-sm bg-[#F7F2EA] border border-[#D3C4AD] focus:border-[#5E1924] rounded-sm tabular-nums focus:outline-none focus:ring-1 focus:ring-[#5E1924]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="cnt-msg"
                    className="block text-xs font-semibold text-[#35312E] mb-1.5"
                  >
                    Message *
                  </label>
                  <textarea
                    id="cnt-msg"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Ask about our menu, group dining, timings, or special celebrations..."
                    className="w-full px-3.5 py-3 text-sm bg-[#F7F2EA] border border-[#D3C4AD] focus:border-[#5E1924] rounded-sm focus:outline-none focus:ring-1 focus:ring-[#5E1924] resize-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-[#8C1D28]">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-[#FCF9F4] bg-[#5E1924] hover:bg-[#752230] transition-colors rounded-sm cursor-pointer"
                >
                  <Send className="w-4 h-4 shrink-0" />
                  Prepare WhatsApp Enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 17: PREMIUM FOOTER */}
      <footer className="bg-[#0E0D0C] text-[#EDE4D5] border-t border-[#C8A252]/30">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Brand Column */}
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3 text-[#DCBC76]">
                <BrandLogoMark className="w-10 h-10 shrink-0" />
                <div>
                  <p className="font-serif text-2xl font-semibold text-[#FCF9F4] leading-none">
                    {RESTAURANT.name}
                  </p>
                  <p className="text-[11px] tracking-[0.18em] uppercase text-[#DCBC76] mt-1">
                    Pure Veg Restaurant
                  </p>
                </div>
              </div>

              <p className="text-sm text-[#EDE4D5]/75 mt-5 leading-relaxed max-w-sm">
                A welcoming pure vegetarian dining destination in Hiranandani
                Estate, Thane, founded by {RESTAURANT.owner} with 15 years in
                the food business.
              </p>

              <p className="font-serif italic text-base text-[#DCBC76] mt-5">
                “{RESTAURANT.footerTagline}”
              </p>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2">
              <h3 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#DCBC76] mb-4">
                Explore
              </h3>
              <ul className="space-y-2.5 text-sm text-[#EDE4D5]/78">
                {QUICK_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="hover:text-[#FCF9F4] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Menu Highlights */}
            <div className="lg:col-span-3">
              <h3 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#DCBC76] mb-4">
                Menu Categories
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2 text-sm text-[#EDE4D5]/78">
                {MENU_SHORTCUTS.map((cat) => (
                  <li key={cat}>
                    <a
                      href="#menu"
                      className="hover:text-[#FCF9F4] transition-colors"
                    >
                      {cat}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Verified Contact */}
            <div className="lg:col-span-3">
              <h3 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#DCBC76] mb-4">
                Visit &amp; Connect
              </h3>
              <div className="space-y-3 text-sm text-[#EDE4D5]/78">
                <p>{RESTAURANT.locationFull}</p>
                <p className="tabular-nums">
                  <a
                    href={RESTAURANT.telHref}
                    className="hover:text-[#FCF9F4] transition-colors"
                  >
                    {RESTAURANT.whatsappDisplay}
                  </a>
                </p>
                <div className="pt-2 flex flex-col gap-2.5">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#DCBC76] hover:text-[#FCF9F4] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    <span>Chat on WhatsApp</span>
                  </a>
                  <span className="inline-flex items-center gap-2 text-xs text-[#EDE4D5]/55">
                    <Instagram className="w-4 h-4 shrink-0" />
                    <span>{RESTAURANT.instagramHandlePlaceholder}</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-[#FCF9F4]/12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-[#EDE4D5]/60">
            <p>
              © {new Date().getFullYear()} {RESTAURANT.fullName}. All rights
              reserved.
            </p>
            <p>Hiranandani Estate, Thane, Maharashtra</p>
          </div>
        </div>
      </footer>
    </>
  );
}
