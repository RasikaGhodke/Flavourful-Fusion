import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { RESTAURANT } from '../data/restaurant';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Our Specialities', href: '#specialities' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        scrolled || menuOpen
          ? 'bg-[#121110]/95 backdrop-blur-md border-b border-[#C8A252]/25'
          : 'bg-gradient-to-b from-[#0E0D0C]/80 via-[#0E0D0C]/40 to-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-[68px] flex items-center justify-between gap-6">
        {/* Brand Zone: Single crisp text element wordmark */}
        <a
          href="#home"
          onClick={() => setMenuOpen(false)}
          className="font-serif text-xl sm:text-2xl font-semibold tracking-wide text-[#FCF9F4] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A252] rounded-sm"
        >
          {RESTAURANT.name}
        </a>

        {/* Navigation Zone: single-line concise links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-7 text-[13px] font-medium text-[#EDE4D5]/90"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#DCBC76] transition-colors after:absolute after:left-0 after:right-0 after:bottom-0 after:h-px after:bg-[#C8A252] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A252] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Action Zone: single primary CTA + mobile drawer button */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#reserve"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-[13px] font-medium tracking-wide text-[#141312] bg-[#C8A252] hover:bg-[#DCBC76] transition-colors rounded-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FCF9F4]"
          >
            Book a Table
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#FCF9F4] hover:text-[#DCBC76] transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A252]"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden bg-[#121110] border-t border-[#C8A252]/20 px-6 py-6 max-h-[calc(100vh-68px)] overflow-y-auto"
        >
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col divide-y divide-[#FCF9F4]/10"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-3.5 text-base font-medium text-[#FCF9F4] hover:text-[#DCBC76] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-6 pt-5 border-t border-[#C8A252]/25 flex flex-col gap-3">
            <a
              href="#reserve"
              onClick={() => setMenuOpen(false)}
              className="w-full inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-[#141312] bg-[#C8A252] hover:bg-[#DCBC76] transition-colors rounded-sm"
            >
              Book a Table
            </a>
            <p className="text-xs text-[#EDE4D5]/70 text-center">
              {RESTAURANT.locationShort} · {RESTAURANT.whatsappDisplay}
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
