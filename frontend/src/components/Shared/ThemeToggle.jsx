import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../theme/ThemeContext.jsx';

export default function ThemeToggle({ compact = false }) {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to Sandstone Light theme' : 'Switch to Obsidian Jade Dark theme'}
      title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      className={`inline-flex items-center justify-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--brand)] hover:shadow-[var(--shadow-glow)] cursor-pointer ${
        compact ? 'h-9 w-9' : 'h-9 px-3 text-xs font-semibold'
      }`}
    >
      <span className="relative flex h-4 w-4 items-center justify-center overflow-hidden">
        {isDark ? (
          <Sun size={15} className="text-[var(--gold)] transition-transform duration-300 rotate-0" aria-hidden="true" />
        ) : (
          <Moon size={15} className="text-[var(--brand)] transition-transform duration-300 rotate-0" aria-hidden="true" />
        )}
      </span>
      {!compact && <span>{isDark ? 'Light' : 'Dark'}</span>}
    </button>
  );
}
