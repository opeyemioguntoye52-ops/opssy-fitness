import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { STUDIO_CONTACT } from '../data/studioData';

interface NavbarProps {
  onBookDayPass: () => void;
}

const NAV_LINKS = [
  { label: 'Training Zones', href: '#zones' },
  { label: 'Schedule', href: '#schedule' },
  { label: 'Memberships', href: '#memberships' },
  { label: 'Coaches', href: '#coaches' },
  { label: 'Trial', href: '#trial' },
];

export function Navbar({ onBookDayPass }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0C0C0C]/95 border-b border-white/[0.08]">
      <div className="mx-auto flex h-18 max-w-[1320px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-10">
        {/* Zone 1: Single-line brand wordmark with crisp minimal geometric mark */}
        <a
          href="#top"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 text-white hover:opacity-90 transition-opacity"
          aria-label="Iron & Form Club home"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <path d="M12 2L22 20H16.8L12 11.2L7.2 20H2L12 2Z" fill="#E84F1A" />
            <path d="M10.2 15.6H13.8L15.4 18.6H8.6L10.2 15.6Z" fill="#FFFFFF" />
          </svg>
          <span className="font-display text-[17px] font-extrabold tracking-[0.06em] uppercase">
            {STUDIO_CONTACT.shortName}
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 text-[13px] font-medium uppercase tracking-[0.06em] text-[#CFCFCF] hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary CTA button + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookDayPass}
            className="hidden sm:inline-flex items-center justify-center whitespace-nowrap shrink-0 bg-[#E84F1A] hover:bg-[#CF4212] text-white font-display text-[12px] font-bold uppercase tracking-[0.08em] px-5 py-2.5 rounded-[2px] transition-colors cursor-pointer"
          >
            Book a Day Pass
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex lg:hidden items-center justify-center w-11 h-11 text-white border border-white/15 rounded-[2px] hover:border-white/40 transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-white/[0.08] bg-[#101010] px-5 py-5"
        >
          <div className="flex flex-col divide-y divide-white/[0.07]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3.5 text-[14px] font-medium uppercase tracking-[0.06em] text-[#E5E5E5] hover:text-[#E84F1A] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onBookDayPass();
            }}
            className="mt-4 w-full bg-[#E84F1A] hover:bg-[#CF4212] text-white font-display text-[12px] font-bold uppercase tracking-[0.08em] py-3.5 rounded-[2px] transition-colors cursor-pointer"
          >
            Book a Day Pass
          </button>
        </nav>
      )}
    </header>
  );
}
