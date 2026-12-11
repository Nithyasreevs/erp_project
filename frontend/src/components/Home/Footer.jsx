import { useState } from 'react';
import { ExternalLink, Facebook, Instagram, Linkedin, Mail, MapPin, Navigation, Phone, Youtube } from 'lucide-react';
import { ACTIVE_BRAND } from '../../config/brand';
import { PROGRAMMES } from '../../data/programmes';

export default function Footer({ onSelectCourseFilter, onNotify }) {
  const [mapError, setMapError] = useState(false);
  const activeEmbedSrc = ACTIVE_BRAND.maps.officialEmbedSrc || ACTIVE_BRAND.maps.embedSrc;

  return (
    <footer
      id="footer"
      className="bg-[var(--footer-bg)] text-[var(--footer-ink)] pt-14 pb-24 lg:pb-20 border-t border-[var(--gold)]/25"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-10 border-b border-white/15">
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={ACTIVE_BRAND.logo}
                alt={`${ACTIVE_BRAND.name} logo`}
                width={48}
                height={48}
                loading="lazy"
                className="h-12 w-12 rounded-full object-cover border-2 border-[var(--gold)] bg-white shrink-0"
              />
              <div>
                <h2 className="font-display text-base font-bold text-white leading-tight" style={{ fontSize: '1.1rem' }}>
                  {ACTIVE_BRAND.name}
                </h2>
                <p className="text-xs text-[var(--gold-bright)]">{ACTIVE_BRAND.trustName}</p>
              </div>
            </div>

            <ul className="space-y-2.5 text-sm text-[var(--footer-muted)]">
              <li>
                <a
                  href={ACTIVE_BRAND.maps.shareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 hover:text-white transition-colors"
                >
                  <MapPin className="h-4 w-4 text-[var(--gold-bright)] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{ACTIVE_BRAND.address}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${ACTIVE_BRAND.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <Phone className="h-4 w-4 text-[var(--gold-bright)] shrink-0" aria-hidden="true" />
                  <span>{ACTIVE_BRAND.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${ACTIVE_BRAND.email}`}
                  className="flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <Mail className="h-4 w-4 text-[var(--gold-bright)] shrink-0" aria-hidden="true" />
                  <span>{ACTIVE_BRAND.email}</span>
                </a>
              </li>
            </ul>

            <div className="flex items-center gap-2.5 pt-1">
              {[
                { label: 'Facebook', Icon: Facebook },
                { label: 'Instagram', Icon: Instagram },
                { label: 'YouTube', Icon: Youtube },
                { label: 'LinkedIn', Icon: Linkedin },
              ].map((social) => {
                const IconComp = social.Icon;
                return (
                  <a
                    key={social.label}
                    href="#social-proof"
                    aria-label={social.label}
                    className="h-9 w-9 rounded-full bg-white/10 hover:bg-[var(--gold)] hover:text-[#080f22] text-white inline-flex items-center justify-center transition-colors"
                  >
                    <IconComp className="h-4 w-4" aria-hidden="true" />
                  </a>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => onNotify?.('Android Companion App', 'Portal companion link opens soon.', 'info')}
                className="inline-flex items-center gap-2 rounded-xl bg-white/10 hover:bg-white/20 px-3.5 py-2 text-left text-white border border-[var(--gold)]/25 transition-colors cursor-pointer"
              >
                <span>
                  <span className="block text-[8px] uppercase tracking-wider text-white/75 leading-none">Get it on</span>
                  <span className="block font-heading text-xs font-bold leading-tight mt-0.5">Google Play</span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => onNotify?.('iOS Companion App', 'Portal companion link opens soon.', 'info')}
                className="inline-flex items-center gap-2 rounded-xl bg-white/10 hover:bg-white/20 px-3.5 py-2 text-left text-white border border-[var(--gold)]/25 transition-colors cursor-pointer"
              >
                <span>
                  <span className="block text-[8px] uppercase tracking-wider text-white/75 leading-none">Download on</span>
                  <span className="block font-heading text-xs font-bold leading-tight mt-0.5">App Store</span>
                </span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-heading text-sm font-bold text-[var(--gold-bright)] uppercase tracking-wider mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm text-[var(--footer-muted)]">
              {[
                { label: 'Academics', href: '#academics' },
                { label: 'Why Oscar?', href: '#why-oscar' },
                { label: 'Campus Life', href: '#campus-life' },
                { label: 'Recruiters', href: '#recruiters' },
                { label: 'Campus Locator', href: '#admission-contacts' },
              ].map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-heading text-sm font-bold text-[var(--gold-bright)] uppercase tracking-wider mb-4">Programmes</h3>
            <ul className="space-y-2.5 text-sm text-[var(--footer-muted)]">
              {PROGRAMMES.map((prog) => (
                <li key={prog.id}>
                  <a
                    href="#academics"
                    onClick={() => onSelectCourseFilter?.(prog.department)}
                    className="hover:text-white transition-colors inline-flex flex-col"
                  >
                    <span>{prog.name}</span>
                    <span className="text-[11px] opacity-75">{prog.duration}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-2.5">
            <div className="relative h-[220px] w-full rounded-2xl overflow-hidden border border-[var(--gold)]/35 bg-white shadow-lg">
              <a
                href={ACTIVE_BRAND.maps.shareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute top-2.5 left-2.5 z-10 inline-flex items-center gap-1.5 rounded-full bg-[#080f22] px-3 py-1.5 text-xs font-bold text-[#f5dfaa] shadow-md transition-colors hover:bg-[#132248]"
              >
                <span>Open in Maps</span>
                <ExternalLink className="h-3.5 w-3.5 text-[var(--gold-bright)]" aria-hidden="true" />
              </a>

              {!mapError ? (
                <iframe
                  src={activeEmbedSrc}
                  title="Map showing Oscar Institute of Science and Management, Kovilpatti"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  onError={() => setMapError(true)}
                  className="w-full h-full border-0"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-[#faf8f4] text-[#0e172e]">
                  <MapPin className="h-6 w-6 text-[var(--gold)] mb-1.5" aria-hidden="true" />
                  <p className="font-heading text-xs font-bold">{ACTIVE_BRAND.name}</p>
                  <p className="mt-1 text-[11px] text-[#58637a]">{ACTIVE_BRAND.shortAddress}</p>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <a
                href={ACTIVE_BRAND.maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-[var(--gold-bright)] hover:text-white transition-colors"
              >
                <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Get directions to Kovilpatti campus</span>
              </a>
              <span className="text-[11px] text-[var(--footer-muted)]">Suba Nagar Main Rd</span>
            </div>
          </div>
        </div>

        <div className="pt-6 space-y-2 text-xs text-[var(--footer-muted)]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <p>© 2026 {ACTIVE_BRAND.trustName}. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <a href="#contact" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#contact" className="hover:text-white transition-colors">Admissions Policy</a>
            </div>
          </div>
          <p className="leading-relaxed text-white/85">
            Academic Policy: All courses are affiliated and approved by Universities or Statutory Departments. Fees once paid are non-refundable.
          </p>
        </div>
      </div>
    </footer>
  );
}
