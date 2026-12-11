import { useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { FLASH_NEWS } from '../../data/home';

export default function TopTicker() {
  const [paused, setPaused] = useState(false);

  return (
    <div
      aria-label="Latest institute announcements"
      className="bg-[var(--warm)] text-[var(--ink)] border-b border-[var(--gold)]/25 overflow-hidden"
    >
      <div className="site-container flex items-stretch h-10">
        <span className="shrink-0 bg-gradient-to-r from-[#132248] to-[#1e356d] text-[#f5dfaa] text-[10.5px] font-extrabold uppercase tracking-[0.14em] px-4 sm:px-5 flex items-center gap-2 whitespace-nowrap">
          <span className="h-2 w-2 rounded-full bg-[var(--gold-bright)] pulse-beacon" />
          Royal Gazette
        </span>

        <div className="relative flex-1 min-w-0 overflow-hidden ticker-mask flex items-center">
          <div
            className="animate-marquee-ticker items-center text-xs sm:text-[13px] font-medium py-1"
            style={paused ? { animationPlayState: 'paused' } : undefined}
          >
            {[0, 1].map((dup) => (
              <div key={dup} aria-hidden={dup === 1} className="flex items-center gap-6 pl-10 shrink-0">
                {FLASH_NEWS.map((item) => (
                  <a
                    key={`${dup}-${item.id}`}
                    href="#academics"
                    className="inline-flex items-center gap-2 whitespace-nowrap text-[var(--ink)] hover:text-[var(--gold)] transition-colors"
                  >
                    <span className="rounded-full border border-[var(--gold)]/45 bg-[var(--gold-soft)] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[var(--brand)]">
                      {item.tag}
                    </span>
                    <span>{item.text}</span>
                    <span className="text-[var(--gold)] ml-2" aria-hidden="true">
                      ✦
                    </span>
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-1 px-2 shrink-0">
          <button
            type="button"
            aria-label="Toggle ticker pause"
            onClick={() => setPaused((p) => !p)}
            className="h-7 w-7 rounded-full border border-[var(--line)] bg-[var(--surface)] hover:bg-[var(--brand)] hover:text-white text-[var(--navy)] inline-flex items-center justify-center cursor-pointer transition-colors"
          >
            {paused ? <Play className="h-3.5 w-3.5" aria-hidden="true" /> : <Pause className="h-3.5 w-3.5" aria-hidden="true" />}
          </button>
          <a
            href="#academics"
            aria-label="View academics"
            className="h-7 w-7 rounded-full border border-[var(--line)] bg-[var(--surface)] hover:bg-[var(--brand)] hover:text-white text-[var(--navy)] inline-flex items-center justify-center transition-colors"
          >
            <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <a
            href="#why-oscar"
            aria-label="View campus overview"
            className="h-7 w-7 rounded-full border border-[var(--line)] bg-[var(--surface)] hover:bg-[var(--brand)] hover:text-white text-[var(--navy)] inline-flex items-center justify-center transition-colors"
          >
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
