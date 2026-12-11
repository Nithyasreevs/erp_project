import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Languages, LogIn, Menu, Sparkles, X } from 'lucide-react';
import { ACTIVE_BRAND } from '../../config/brand';
import { MAIN_NAV } from '../../data/home';
import { useLanguage } from '../../i18n/LanguageContext';
import ThemeToggle from '../Shared/ThemeToggle';
import MegaMenu from './MegaMenu';

export default function Header({ onSelectCourseFilter }) {
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('top');

  useEffect(() => {
    const sectionIds = MAIN_NAV.map((n) => n.sectionId).filter(Boolean);
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      if (y < 90) setActiveSection('top');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    let observer;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          if (window.scrollY < 90) return;
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          if (visible[0]?.target?.id) {
            setActiveSection(visible[0].target.id);
          }
        },
        { rootMargin: '-96px 0px -55% 0px', threshold: [0.05, 0.2, 0.45] },
      );
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
      }
    }

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer?.disconnect();
    };
  }, []);

  const handleNavClick = (sectionId, href, filter) => {
    if (sectionId) setActiveSection(sectionId);
    setMegaOpen(false);
    setMobileOpen(false);
    if (filter) onSelectCourseFilter?.(filter);
    if (typeof window !== 'undefined' && window.history?.replaceState) {
      const base = `${window.location.pathname}${window.location.search}`;
      window.history.replaceState(null, '', sectionId === 'top' ? base : href);
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b border-[var(--line)] transition-all duration-300 ${
        scrolled
          ? 'bg-[var(--surface)]/92 backdrop-blur-xl shadow-[var(--shadow-card)]'
          : 'bg-[var(--surface)]'
      }`}
    >
      <div className="site-container py-3 flex items-center justify-between gap-4">
        <a
          href="#top"
          onClick={() => handleNavClick('top', '#top')}
          className="flex items-center gap-3.5 min-w-0 group"
        >
          <div className="relative shrink-0">
            <img
              src={ACTIVE_BRAND.logo}
              alt={`${ACTIVE_BRAND.name} crest`}
              width={56}
              height={56}
              className="h-12 w-12 sm:h-14 sm:w-14 rounded-full object-cover border-2 border-[var(--gold)] bg-white p-0.5 shadow-[var(--shadow-card)] transition-transform duration-500 group-hover:scale-105 group-hover:rotate-6"
            />
            <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full bg-[var(--gold)] border-2 border-[var(--surface)] pulse-beacon" />
          </div>
          <div className="min-w-0 leading-tight">
            <p className="font-display text-lg sm:text-xl font-bold text-[var(--navy)] tracking-tight leading-none">
              OSCAR INSTITUTE
            </p>
            <p className="text-[11px] sm:text-xs font-semibold text-[var(--gold)] uppercase tracking-[0.14em] mt-1 truncate">
              Science &amp; Management · Est. Kovilpatti
            </p>
          </div>
        </a>

        {/* Desktop Royal Pill Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1 rounded-full border border-[var(--gold)]/30 bg-[var(--tint)]/80 p-1.5 shadow-xs"
        >
          {MAIN_NAV.map((item) => {
            const label = t.nav[item.key] || item.label;
            const isActive = activeSection === item.sectionId;
            return item.hasMegaMenu ? (
              <div
                key={item.key}
                className="relative"
                onMouseEnter={() => setMegaOpen(true)}
                onMouseLeave={() => setMegaOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setMegaOpen((v) => !v)}
                  aria-expanded={megaOpen}
                  className={`px-3.5 py-2 rounded-full text-[13px] font-semibold inline-flex items-center gap-1 transition-all cursor-pointer ${
                    isActive || megaOpen
                      ? 'bg-[var(--brand)] text-white shadow-sm'
                      : 'text-[var(--navy)] hover:bg-[var(--surface)] hover:text-[var(--gold)]'
                  }`}
                >
                  <span>{label}</span>
                  <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                {megaOpen ? (
                  <MegaMenu
                    items={item.dropdown}
                    onSelectItem={(filter) => handleNavClick(item.sectionId, item.href, filter)}
                  />
                ) : null}
              </div>
            ) : (
              <a
                key={item.key}
                href={item.href}
                onClick={() => handleNavClick(item.sectionId, item.href)}
                className={`px-3.5 py-2 rounded-full text-[13px] font-semibold whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-[var(--brand)] text-white shadow-sm'
                    : 'text-[var(--navy)] hover:bg-[var(--surface)] hover:text-[var(--gold)]'
                }`}
              >
                {label}
              </a>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="hidden lg:flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setLang(lang === 'en' ? 'ta' : 'en')}
            aria-label="Toggle language"
            className="inline-flex h-9 items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 text-[11px] font-bold text-[var(--navy)] hover:border-[var(--gold)] hover:text-[var(--gold)] transition-colors cursor-pointer"
          >
            <Languages className="h-3.5 w-3.5 text-[var(--gold)]" aria-hidden="true" />
            <span>{lang === 'en' ? 'தமிழ்' : 'EN'}</span>
          </button>
          <ThemeToggle compact />
          <Link
            to="/login"
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--gold)]/45 bg-[var(--surface)] hover:border-[var(--gold)] px-4 py-2.5 text-xs font-bold text-[var(--navy)] hover:text-[var(--gold)] transition-all hover:-translate-y-0.5 shadow-xs"
          >
            <LogIn className="h-3.5 w-3.5 text-[var(--gold)]" aria-hidden="true" />
            <span>ERP Portal</span>
          </Link>
          <a
            href="#contact"
            onClick={() => handleNavClick('contact', '#contact')}
            className="royal-btn-shimmer inline-flex items-center gap-1.5 justify-center rounded-full bg-gradient-to-r from-[#b58225] via-[#d4a548] to-[#b58225] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#080f22] shadow-[var(--shadow-card)] transition-all hover:-translate-y-0.5"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.hero.applyCta}</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="lg:hidden h-10 w-10 rounded-full bg-[var(--brand)] text-white inline-flex items-center justify-center cursor-pointer shadow-sm"
        >
          {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {mobileOpen ? (
        <div className="lg:hidden border-t border-[var(--line)] bg-[var(--surface)] px-4 py-4 space-y-1.5 shadow-[var(--shadow-elevated)]">
          {MAIN_NAV.map((item) => {
            const label = t.nav[item.key] || item.label;
            const isActive = activeSection === item.sectionId;
            return (
              <a
                key={item.key}
                href={item.href}
                onClick={() => handleNavClick(item.sectionId, item.href)}
                className={`block rounded-xl px-4 py-2.5 text-sm font-semibold ${
                  isActive ? 'bg-[var(--brand-soft)] text-[var(--brand)]' : 'text-[var(--navy)] hover:bg-[var(--tint)]'
                }`}
              >
                {label}
              </a>
            );
          })}
          <div className="pt-3 flex gap-2">
            <Link
              to="/login"
              onClick={() => setMobileOpen(false)}
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full border border-[var(--gold)]/45 px-4 py-2.5 text-xs font-bold text-[var(--navy)]"
            >
              <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
              ERP Login
            </Link>
            <a
              href="#contact"
              onClick={() => handleNavClick('contact', '#contact')}
              className="flex-1 inline-flex items-center justify-center rounded-full bg-[var(--gold)] px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#080f22]"
            >
              {t.hero.applyCta}
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
