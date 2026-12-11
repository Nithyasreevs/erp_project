import { CheckCircle2, Info, X } from 'lucide-react';
import ScrollProgress from '../Shared/ScrollProgress';
import TopTicker from './TopTicker';
import Header from './Header';
import Footer from './Footer';
import WhatsAppFab from './WhatsAppFab';

export default function PublicLayout({ children, onSelectCourseFilter, toast, onDismissToast, onNotify }) {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--ink)]">
      <ScrollProgress />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-[var(--brand)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Header onSelectCourseFilter={onSelectCourseFilter} />
      <TopTicker />

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <Footer onSelectCourseFilter={onSelectCourseFilter} onNotify={onNotify} />
      <WhatsAppFab />

      {toast ? (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-20 right-4 z-50 max-w-sm rounded-2xl border border-[var(--gold)]/40 bg-[var(--surface)] px-4 py-3.5 shadow-[var(--shadow-elevated)] flex items-start gap-3 animate-[curtainSpring_260ms_cubic-bezier(0.16,1,0.3,1)]"
        >
          {toast.type === 'info' ? (
            <Info className="h-5 w-5 shrink-0 text-[var(--gold)] mt-0.5" aria-hidden="true" />
          ) : (
            <CheckCircle2 className="h-5 w-5 shrink-0 text-[var(--success)] mt-0.5" aria-hidden="true" />
          )}
          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold text-[var(--ink)]">{toast.title}</p>
            {toast.message ? <p className="mt-0.5 text-xs text-[var(--muted)]">{toast.message}</p> : null}
          </div>
          <button
            type="button"
            onClick={onDismissToast}
            aria-label="Close notification"
            className="rounded-full p-1 text-[var(--muted)] hover:bg-[var(--tint)] hover:text-[var(--ink)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      ) : null}
    </div>
  );
}
