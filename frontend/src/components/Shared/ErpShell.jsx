import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Command, LogOut, Search, Sparkles, X } from 'lucide-react';
import { ACTIVE_BRAND } from '../../config/brand';
import ThemeToggle from './ThemeToggle';
import './erp-portal.css';

/**
 * Unified Top Command Deck Shell for all 7 ERP Portals.
 * Replaces the traditional left vertical sidebar with:
 * 1) Sticky Glassmorphic Command Header + Quick-Jump Search Drawer (Ctrl+K)
 * 2) Horizontal Module Group Tabs
 * 3) Interactive Sub-Page Pill Ribbon
 * 4) Full-Width 3D Animated Stage
 */
export default function ErpShell({
  panelTitle,
  branchLabel = 'Kovilpatti Main Campus',
  userName,
  alerts = [],
  groups = [],
  activeKey,
  onSelectItem,
  renderIcon,
  topRightExtra,
  contextBar,
  children,
}) {
  const navigate = useNavigate();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [query, setQuery] = useState('');

  // Determine which group owns the currently active item
  const activeGroupIndex = useMemo(() => {
    const idx = groups.findIndex((g) => g.items.some((item) => item.key === activeKey));
    return idx >= 0 ? idx : 0;
  }, [groups, activeKey]);

  const [selectedGroupIdx, setSelectedGroupIdx] = useState(activeGroupIndex);

  useEffect(() => {
    setSelectedGroupIdx(activeGroupIndex);
  }, [activeGroupIndex]);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      } else if (e.key === 'Escape') {
        setPaletteOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const currentGroup = groups[selectedGroupIdx] || groups[0] || { group: '', items: [] };
  const initials = (userName || 'ER')
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const filteredGroups = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return groups;
    return groups
      .map((g) => ({
        ...g,
        items: g.items.filter((item) => item.label.toLowerCase().includes(q) || g.group.toLowerCase().includes(q)),
      }))
      .filter((g) => g.items.length > 0);
  }, [groups, query]);

  const handleGroupClick = (idx, group) => {
    setSelectedGroupIdx(idx);
    const hasActive = group.items.some((i) => i.key === activeKey);
    if (!hasActive && group.items[0]) {
      onSelectItem(group.items[0]);
    }
  };

  return (
    <div className="erp-portal-root">
      {/* Top Glassmorphic Command Header */}
      <header className="erp-deck-header">
        <div className="site-container">
          <div className="erp-deck-top">
            <div className="erp-deck-brand">
              <Link to="/" title="Campus Home">
                <img src={ACTIVE_BRAND.logo} alt={`${ACTIVE_BRAND.shortName} logo`} className="erp-deck-logo" />
              </Link>
              <div className="erp-deck-brand-copy">
                <strong>{ACTIVE_BRAND.shortName} · {panelTitle}</strong>
                <span>
                  <i className="erp-live-dot" aria-hidden="true" />
                  {branchLabel}
                </span>
              </div>
            </div>

            <div className="erp-deck-actions">
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setPaletteOpen(true);
                }}
                className="erp-cmd-trigger"
                aria-label="Jump to any ERP module"
              >
                <Command size={14} aria-hidden="true" />
                <span className="hidden sm:inline">All Modules</span>
                <kbd className="erp-cmd-kbd">Ctrl K</kbd>
              </button>

              {topRightExtra}
              <ThemeToggle compact />

              <div className="erp-user-badge">
                <span className="erp-user-avatar">{initials}</span>
                <span>{userName}</span>
              </div>

              <button type="button" onClick={() => navigate('/login')} className="erp-logout-btn">
                <LogOut size={15} aria-hidden="true" />
                <span>Log out</span>
              </button>
            </div>
          </div>

          {/* Horizontal Category Tabs (Replaces Sidebar Groups) */}
          <nav aria-label="Workspace categories" className="erp-group-bar">
            {groups.map((group, idx) => {
              const isSelected = idx === selectedGroupIdx;
              const FirstIcon = renderIcon ? renderIcon(group.items[0]) : null;
              return (
                <button
                  key={group.group}
                  type="button"
                  onClick={() => handleGroupClick(idx, group)}
                  aria-pressed={isSelected}
                  className={`erp-group-pill ${isSelected ? 'is-active' : ''}`}
                >
                  {FirstIcon}
                  <span>{group.group}</span>
                  <span className="erp-group-count">{group.items.length}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Sub-Page Pill Navigation Bar */}
      <div className="erp-subnav-bar">
        <div className="site-container">
          <nav aria-label="Section pages" className="erp-subnav-scroll">
            {currentGroup.items.map((item) => {
              const isActive = item.key === activeKey;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => onSelectItem(item)}
                  className={`erp-subnav-item ${isActive ? 'is-active' : ''}`}
                >
                  {renderIcon ? renderIcon(item) : null}
                  <span>{item.label}</span>
                  {item.badge ? <span className="erp-subnav-badge">{item.badge}</span> : null}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Live Alerts Ticker */}
      {alerts.length > 0 && (
        <div aria-label="Workspace alerts" className="erp-alert-banner">
          <div className="site-container flex h-9 items-center gap-3">
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[var(--coral)] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white">
              <Sparkles size={10} aria-hidden="true" />
              Live Alerts
            </span>
            <div className="ticker-mask flex min-w-0 flex-1 items-center overflow-hidden">
              <div className="animate-marquee-ticker items-center text-xs font-medium">
                {[0, 1].flatMap((dup) =>
                  alerts.map((alert, idx) => {
                    const msg = typeof alert === 'string' ? alert : alert.message;
                    const tag = typeof alert === 'string' ? (idx === 0 ? 'URGENT' : 'UPDATE') : alert.type;
                    return (
                      <span key={`${dup}-${idx}`} aria-hidden={dup === 1} className="mr-8 inline-flex items-center gap-2 whitespace-nowrap text-[var(--ink)]">
                        <strong className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${tag === 'URGENT' ? 'bg-[var(--danger-soft)] text-[var(--danger)]' : 'bg-[var(--brand-soft)] text-[var(--brand)]'}`}>
                          {tag}
                        </strong>
                        {msg}
                      </span>
                    );
                  }),
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Full-Width Animated Workspace Stage */}
      <main className="erp-workspace-main">
        <div className="site-container">
          {contextBar ? <div className="mb-4 flex justify-end">{contextBar}</div> : null}
          <div key={activeKey} className="erp-stage-animate">
            {children}
          </div>
        </div>
      </main>

      {/* Command Palette Quick-Jump Modal */}
      {paletteOpen && (
        <div
          className="erp-palette-backdrop"
          role="presentation"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setPaletteOpen(false);
          }}
        >
          <section className="erp-palette-card" role="dialog" aria-modal="true" aria-label="Quick module launcher">
            <div className="erp-palette-search">
              <Search size={18} className="text-[var(--brand)]" aria-hidden="true" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`Jump to any module in ${panelTitle}...`}
              />
              <button
                type="button"
                onClick={() => setPaletteOpen(false)}
                aria-label="Close module launcher"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--muted)] hover:bg-[var(--tint)]"
              >
                <X size={16} />
              </button>
            </div>
            <div className="erp-palette-list">
              {filteredGroups.length ? (
                filteredGroups.map((group) => (
                  <div key={group.group} className="mb-2">
                    <p className="erp-palette-group-title">{group.group}</p>
                    {group.items.map((item) => (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() => {
                          onSelectItem(item);
                          setPaletteOpen(false);
                        }}
                        className={`erp-palette-row ${item.key === activeKey ? 'is-active' : ''}`}
                      >
                        {renderIcon ? renderIcon(item) : null}
                        <span className="flex-1">{item.label}</span>
                        {item.badge ? <span className="erp-subnav-badge">{item.badge}</span> : null}
                      </button>
                    ))}
                  </div>
                ))
              ) : (
                <p className="py-8 text-center text-sm text-[var(--muted)]">No matching modules found.</p>
              )}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
