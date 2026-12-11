import { Crown, Languages, MapPin, Phone } from 'lucide-react';
import { ACTIVE_BRAND } from '../../config/brand';
import { useLanguage } from '../../i18n/LanguageContext';
import ThemeToggle from '../Shared/ThemeToggle';

export default function UtilityBar() {
  const { lang, setLang } = useLanguage();

  return (
    <div className="bg-[#080f22] text-[#e6dfd1] border-b border-[var(--gold)]/20 text-xs">
      <div className="site-container py-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-3 sm:gap-5">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#f3dfb0]">
            <Crown className="h-3.5 w-3.5 text-[var(--gold-bright)]" aria-hidden="true" />
            <span>Oscar Charitable Trust</span>
          </span>
          <span className="hidden md:inline-flex items-center gap-1.5 text-[#c6ccd9]">
            <MapPin className="h-3.5 w-3.5 text-[var(--gold)]" aria-hidden="true" />
            <span>Kovilpatti, Tamil Nadu</span>
          </span>
          <a
            href={`tel:${ACTIVE_BRAND.phone.replace(/\s+/g, '')}`}
            className="hidden sm:inline-flex items-center gap-1.5 font-semibold text-white hover:text-[var(--gold-bright)] transition-colors"
          >
            <Phone className="h-3.5 w-3.5 text-[var(--gold)]" aria-hidden="true" />
            <span>{ACTIVE_BRAND.phone}</span>
          </a>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setLang(lang === 'en' ? 'ta' : 'en')}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--gold)]/35 bg-white/5 px-3 py-1 text-[11px] font-bold text-[#f3dfb0] hover:bg-[var(--gold)] hover:text-[#080f22] transition-all cursor-pointer"
          >
            <Languages className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{lang === 'en' ? 'தமிழ்' : 'English'}</span>
          </button>
          <ThemeToggle />
        </div>
      </div>
    </div>
  );
}
