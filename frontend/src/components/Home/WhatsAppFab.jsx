import { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { ACTIVE_BRAND } from '../../config/brand';

export default function WhatsAppFab() {
  const [scrolledPastHero, setScrolledPastHero] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolledPastHero(window.scrollY > 160);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const waUrl = `https://wa.me/${ACTIVE_BRAND.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
    `Hello ${ACTIVE_BRAND.shortName}, I would like admission details.`,
  )}`;

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {scrolledPastHero ? (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="h-11 w-11 rounded-full border border-[var(--gold)]/45 bg-[var(--surface)] text-[var(--navy)] shadow-[var(--shadow-elevated)] hover:bg-[var(--brand)] hover:text-white inline-flex items-center justify-center transition-all hover:-translate-y-0.5 cursor-pointer"
        >
          <ArrowUp className="h-5 w-5" aria-hidden="true" />
        </button>
      ) : null}

      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp admission enquiry"
        className={`h-12 rounded-full bg-gradient-to-r from-[#132248] to-[#1d346b] border border-[var(--gold)]/55 text-[#f5dfaa] shadow-[var(--shadow-elevated)] inline-flex items-center justify-center gap-2 transition-all hover:-translate-y-1 pulse-beacon ${
          scrolledPastHero ? 'w-12 px-0' : 'w-12 sm:w-auto sm:px-5'
        }`}
      >
        <MessageCircle className="h-5 w-5 shrink-0 text-[var(--gold-bright)]" aria-hidden="true" />
        {!scrolledPastHero ? (
          <span className="hidden sm:inline text-xs font-bold whitespace-nowrap">Admissions Concierge</span>
        ) : null}
      </a>
    </div>
  );
}
