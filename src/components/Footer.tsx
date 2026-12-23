import { Mail, MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppUrl, STUDIO_CONTACT } from '../data/studioData';

export function Footer() {
  const whatsappHref = buildWhatsAppUrl(
    `Hello ${STUDIO_CONTACT.name}, I'd like to speak with the front desk.`
  );

  return (
    <footer className="bg-[#090909] border-t border-white/[0.08] py-14 lg:py-16">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/[0.08]">
          {/* Brand & Facility Note */}
          <div className="lg:col-span-4">
            <a
              href="#top"
              className="inline-flex items-center gap-2.5 text-white hover:opacity-90 transition-opacity"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 2L22 20H16.8L12 11.2L7.2 20H2L12 2Z" fill="#E84F1A" />
                <path d="M10.2 15.6H13.8L15.4 18.6H8.6L10.2 15.6Z" fill="#FFFFFF" />
              </svg>
              <span className="font-display text-[17px] font-extrabold tracking-[0.06em] uppercase">
                {STUDIO_CONTACT.shortName}
              </span>
            </a>
            <p className="mt-4 text-[13.5px] leading-[1.6] text-[#9A9A9A] max-w-[36ch]">
              {STUDIO_CONTACT.address}. {STUDIO_CONTACT.facilitiesNote}
            </p>
          </div>

          {/* Opening Hours */}
          <div className="lg:col-span-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8F8F8F] mb-4">
              Opening Hours
            </p>
            <dl className="space-y-2.5 text-[13.5px]">
              {STUDIO_CONTACT.hours.map((row) => (
                <div key={row.days} className="flex justify-between gap-4 max-w-[240px]">
                  <dt className="text-[#A8A8A8]">{row.days}</dt>
                  <dd className="font-mono text-white tabular-nums">{row.time}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8F8F8F] mb-4">
              Explore
            </p>
            <ul className="space-y-2.5 text-[13.5px]">
              <li>
                <a href="#zones" className="text-[#B8B8B8] hover:text-white transition-colors">
                  Training Zones
                </a>
              </li>
              <li>
                <a href="#schedule" className="text-[#B8B8B8] hover:text-white transition-colors">
                  Schedule
                </a>
              </li>
              <li>
                <a
                  href="#memberships"
                  className="text-[#B8B8B8] hover:text-white transition-colors"
                >
                  Memberships
                </a>
              </li>
              <li>
                <a href="#coaches" className="text-[#B8B8B8] hover:text-white transition-colors">
                  Coaches
                </a>
              </li>
              <li>
                <a href="#trial" className="text-[#B8B8B8] hover:text-white transition-colors">
                  Trial Pass
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8F8F8F] mb-4">
              Front Desk
            </p>
            <ul className="space-y-3 text-[13.5px]">
              <li>
                <a
                  href={`tel:${STUDIO_CONTACT.phoneRaw}`}
                  className="inline-flex items-center gap-2.5 text-[#D0D0D0] hover:text-white transition-colors font-mono tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#E84F1A]" aria-hidden="true" />
                  {STUDIO_CONTACT.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${STUDIO_CONTACT.email}`}
                  className="inline-flex items-center gap-2.5 text-[#D0D0D0] hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#E84F1A]" aria-hidden="true" />
                  {STUDIO_CONTACT.email}
                </a>
              </li>
              <li>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-[#D0D0D0] hover:text-white transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#E84F1A]" aria-hidden="true" />
                  Chat on WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[12px] text-[#858585]">
          <p>&copy; {new Date().getFullYear()} {STUDIO_CONTACT.name}. All rights reserved.</p>
          <p>{STUDIO_CONTACT.area}</p>
        </div>
      </div>
    </footer>
  );
}
