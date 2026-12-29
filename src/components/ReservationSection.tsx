import { useState, type FormEvent } from 'react';
import { Calendar, CheckCircle2, ExternalLink, MessageCircle } from 'lucide-react';
import { RESTAURANT, buildWhatsAppUrl } from '../data/restaurant';

const TIME_SLOTS = [
  '12:30 PM – Lunch',
  '1:30 PM – Lunch',
  '2:30 PM – Afternoon',
  '7:00 PM – Early Dinner',
  '8:00 PM – Dinner',
  '9:00 PM – Dinner',
  '9:45 PM – Late Dinner',
] as const;

export function ReservationSection() {
  const todayIso = new Date().toISOString().split('T')[0];

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [guests, setGuests] = useState('4');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);
  const [summaryText, setSummaryText] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const digitsOnly = phone.replace(/\D/g, '');

    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (digitsOnly.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!date) {
      setError('Please choose your preferred reservation date.');
      return;
    }
    if (!time) {
      setError('Please select a preferred dining time.');
      return;
    }

    setError('');
    const messageLines = [
      'Hello Flavorful Fusion! I would like to request a table reservation:',
      `Name: ${name.trim()}`,
      `Mobile: ${phone.trim()}`,
      `Date: ${date}`,
      `Preferred Time: ${time}`,
      `Number of Guests: ${guests}`,
      notes.trim() ? `Special Requests: ${notes.trim()}` : null,
      'Kindly confirm table availability.',
    ].filter(Boolean);

    const compiled = messageLines.join('\n');
    const url = buildWhatsAppUrl(compiled);
    setSummaryText(compiled);
    setPreparedUrl(url);

    // Open WhatsApp directly for the guest on submit without claiming automatic confirmation
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="reserve"
      aria-labelledby="reserve-heading"
      className="bg-[#FCF9F4] text-[#1D1B1A] py-20 sm:py-28"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
        {/* Atmospheric Visual Column */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-[#5E1924] font-semibold mb-3">
              Table Reservation
            </p>
            <h2
              id="reserve-heading"
              className="font-serif text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.12] font-semibold text-[#1D1B1A]"
            >
              Reserve Your Table
            </h2>
            <p className="text-sm sm:text-[15px] text-[#4E4741] mt-3 leading-relaxed">
              Submit your dining preferences below to send a table request to
              our team on WhatsApp. Please note that reservations are confirmed
              only after Flavorful Fusion acknowledges your message.
            </p>
          </div>

          <div className="flex-1 min-h-[280px] overflow-hidden rounded-t-[110px] rounded-b-sm bg-[#151413]">
            <img
              src="/assets/aistudio/ChatGPT_Image_Dec_29__2026__09_09_21_PM_c92c2ec4.webp"
              alt="Warm evening lighting, amber table lamps, and burgundy velvet chairs prepared for dinner at Flavorful Fusion"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Reservation Form Column */}
        <div className="lg:col-span-7 bg-[#F7F2EA] border border-[#DDD0BC] rounded-sm p-6 sm:p-10 flex flex-col justify-center">
          {preparedUrl && summaryText ? (
            <div className="space-y-6">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#2E5A3C] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-serif text-3xl font-semibold text-[#1D1B1A]">
                    Reservation Request Prepared
                  </h3>
                  <p className="text-sm text-[#4E4741] mt-1.5 leading-relaxed">
                    Your details are formatted for WhatsApp. Your table is{' '}
                    <strong className="text-[#1D1B1A]">not confirmed yet</strong>{' '}
                    until our team replies to acknowledge your request.
                  </p>
                </div>
              </div>

              <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm bg-[#FCF9F4] border border-[#DDD0BC] rounded-sm p-4 text-[#35312E] leading-relaxed">
                {summaryText}
              </pre>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={preparedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#FCF9F4] bg-[#264A32] hover:bg-[#2E5A3C] transition-colors rounded-sm"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  Open WhatsApp Chat ({RESTAURANT.whatsappDisplay})
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setPreparedUrl(null);
                    setSummaryText(null);
                  }}
                  className="px-6 py-3.5 text-sm font-medium border border-[#5E1924]/40 text-[#5E1924] hover:bg-[#EDE4D5] transition-colors rounded-sm cursor-pointer"
                >
                  Edit Request
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="res-name"
                    className="block text-xs font-semibold text-[#35312E] mb-1.5"
                  >
                    Customer Name *
                  </label>
                  <input
                    id="res-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full px-3.5 py-3 text-sm bg-[#FCF9F4] border border-[#D3C4AD] focus:border-[#5E1924] rounded-sm text-[#1D1B1A] focus:outline-none focus:ring-1 focus:ring-[#5E1924]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="res-phone"
                    className="block text-xs font-semibold text-[#35312E] mb-1.5"
                  >
                    Mobile Number *
                  </label>
                  <input
                    id="res-phone"
                    type="tel"
                    required
                    inputMode="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXXXXXXX"
                    className="w-full px-3.5 py-3 text-sm bg-[#FCF9F4] border border-[#D3C4AD] focus:border-[#5E1924] rounded-sm text-[#1D1B1A] tabular-nums focus:outline-none focus:ring-1 focus:ring-[#5E1924]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <label
                    htmlFor="res-date"
                    className="block text-xs font-semibold text-[#35312E] mb-1.5"
                  >
                    Date *
                  </label>
                  <input
                    id="res-date"
                    type="date"
                    required
                    min={todayIso}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3.5 py-3 text-sm bg-[#FCF9F4] border border-[#D3C4AD] focus:border-[#5E1924] rounded-sm text-[#1D1B1A] tabular-nums focus:outline-none focus:ring-1 focus:ring-[#5E1924]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="res-time"
                    className="block text-xs font-semibold text-[#35312E] mb-1.5"
                  >
                    Preferred Time *
                  </label>
                  <select
                    id="res-time"
                    required
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full px-3.5 py-3 text-sm bg-[#FCF9F4] border border-[#D3C4AD] focus:border-[#5E1924] rounded-sm text-[#1D1B1A] focus:outline-none focus:ring-1 focus:ring-[#5E1924]"
                  >
                    <option value="">Select time</option>
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="res-guests"
                    className="block text-xs font-semibold text-[#35312E] mb-1.5"
                  >
                    Number of Guests *
                  </label>
                  <select
                    id="res-guests"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full px-3.5 py-3 text-sm bg-[#FCF9F4] border border-[#D3C4AD] focus:border-[#5E1924] rounded-sm text-[#1D1B1A] tabular-nums focus:outline-none focus:ring-1 focus:ring-[#5E1924]"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15, 20].map((num) => (
                      <option key={num} value={String(num)}>
                        {num} {num === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                    <option value="20+">20+ Guests (Group)</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="res-notes"
                  className="block text-xs font-semibold text-[#35312E] mb-1.5"
                >
                  Special Requests (optional)
                </label>
                <textarea
                  id="res-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="E.g., birthday dinner, Jain preparation preference, booth seating request..."
                  className="w-full px-3.5 py-3 text-sm bg-[#FCF9F4] border border-[#D3C4AD] focus:border-[#5E1924] rounded-sm text-[#1D1B1A] focus:outline-none focus:ring-1 focus:ring-[#5E1924] resize-none"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs font-medium text-[#8C1D28]">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 text-sm font-semibold tracking-wide text-[#FCF9F4] bg-[#5E1924] hover:bg-[#752230] transition-colors rounded-sm cursor-pointer"
              >
                <Calendar className="w-4 h-4 shrink-0" />
                Reserve via WhatsApp
              </button>

              <p className="text-xs text-[#665F58] leading-relaxed text-center">
                Submitting opens a pre-filled WhatsApp chat with{' '}
                <span className="tabular-nums">{RESTAURANT.whatsappDisplay}</span>.
                Your table is confirmed once acknowledged by our restaurant team.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
