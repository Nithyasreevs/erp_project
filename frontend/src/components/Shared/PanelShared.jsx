import { useState } from 'react';
import { Check, Search, X } from 'lucide-react';

export function Pill({ tone = 'info', children }) {
  const tones = {
    success: 'bg-[var(--success-soft)] text-[var(--success)] border border-[var(--success)]/20',
    pending: 'bg-[var(--gold-soft)] text-[var(--gold)] border border-[var(--gold)]/25',
    overdue: 'bg-[var(--danger-soft)] text-[var(--danger)] border border-[var(--danger)]/25',
    info: 'bg-[var(--navy-soft)] text-[var(--navy)] border border-[var(--line)]',
    brand: 'bg-[var(--brand-soft)] text-[var(--brand)] border border-[var(--brand)]/25',
    coral: 'bg-[var(--coral-soft)] text-[var(--coral)] border border-[var(--coral)]/25',
  };
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold ${
        tones[tone] || tones.info
      }`}
    >
      {children}
    </span>
  );
}

export function StatCard({ label, value, note, icon: Icon, tone = 'brand', children }) {
  const tones = {
    brand: 'bg-[var(--brand-soft)] text-[var(--brand)] ring-1 ring-[var(--brand)]/20',
    navy: 'bg-[var(--navy-soft)] text-[var(--navy)] ring-1 ring-[var(--line)]',
    teal: 'bg-[var(--teal-soft)] text-[var(--teal)] ring-1 ring-[var(--teal)]/20',
    gold: 'bg-[var(--gold-soft)] text-[var(--gold)] ring-1 ring-[var(--gold)]/25',
    success: 'bg-[var(--success-soft)] text-[var(--success)] ring-1 ring-[var(--success)]/20',
    danger: 'bg-[var(--danger-soft)] text-[var(--danger)] ring-1 ring-[var(--danger)]/20',
    coral: 'bg-[var(--coral-soft)] text-[var(--coral)] ring-1 ring-[var(--coral)]/25',
  };
  return (
    <article className="site-card site-card-interactive relative overflow-hidden rounded-2xl p-5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full bg-[var(--brand)]/5"
      />
      <span
        className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105 ${
          tones[tone] || tones.brand
        }`}
      >
        {Icon && <Icon size={21} aria-hidden="true" />}
      </span>
      <p className="mb-1 mt-4 text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
        {label}
      </p>
      <strong className="font-heading text-2xl font-extrabold text-[var(--navy)]">{value}</strong>
      {note && <p className="mt-1 text-sm text-[var(--muted)]">{note}</p>}
      {children}
    </article>
  );
}

export function PageHeader({ title, subtitle, actions, eyebrow = 'Campus Atelier Workspace' }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="mb-1 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[var(--coral)]">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--coral)] pulse-beacon" />
          {eyebrow}
        </p>
        <h1 className="font-heading text-2xl font-extrabold text-[var(--navy)] sm:text-3xl">
          {title}
        </h1>
        <p className="mt-1 text-sm text-[var(--muted)]">{subtitle}</p>
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

export function FilterChips({ values = ['Today', 'Week', 'Month'], value, onChange }) {
  return (
    <div className="inline-flex min-h-11 items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--surface)] p-1 shadow-xs">
      {values.map((item) => (
        <button
          type="button"
          key={item}
          onClick={() => onChange(item)}
          aria-pressed={value === item}
          className={`min-h-9 rounded-full px-3.5 text-xs font-semibold transition-all duration-200 cursor-pointer ${
            value === item
              ? 'bg-[var(--brand)] text-white shadow-sm'
              : 'text-[var(--muted)] hover:bg-[var(--brand-soft)] hover:text-[var(--brand)]'
          }`}
        >
          {item}
        </button>
      ))}
    </div>
  );
}

export function SearchBox({ value, onChange, placeholder = 'Search records...' }) {
  return (
    <label className="flex min-h-11 min-w-48 items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 text-[var(--muted)] transition-all focus-within:border-[var(--brand)] focus-within:shadow-[var(--shadow-glow)]">
      <Search size={16} aria-hidden="true" />
      <span className="sr-only">{placeholder}</span>
      <input
        className="w-full bg-transparent text-sm text-[var(--ink)] outline-none placeholder:text-[var(--muted)]"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
      />
    </label>
  );
}

export function DataTable({ columns, rows, empty = 'No records match your search.', rowKey = 'id' }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead>
          <tr className="border-b-2 border-[var(--line)] text-[11px] uppercase tracking-wider text-[var(--muted)]">
            {columns.map((column) => (
              <th key={column.key} className="whitespace-nowrap px-3 py-3 font-bold first:pl-1">
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length ? (
            rows.map((row, index) => (
              <tr
                key={row[rowKey] ?? index}
                className="border-b border-[var(--line)] last:border-0 transition-colors hover:bg-[var(--tint)]/65"
              >
                {columns.map((column) => (
                  <td key={column.key} className="px-3 py-3.5 first:pl-1">
                    {column.render ? column.render(row) : row[column.key]}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td className="px-3 py-10 text-center text-[var(--muted)]" colSpan={columns.length}>
                {empty}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export function EmptyState({ title = 'All caught up', description = 'There are no items to review right now.' }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <span className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--success-soft)] text-[var(--success)] shadow-sm">
        <Check size={22} />
      </span>
      <h3 className="font-heading text-lg font-bold text-[var(--navy)]">{title}</h3>
      <p className="mt-1 max-w-sm text-sm text-[var(--muted)]">{description}</p>
    </div>
  );
}

export function ConfirmDialog({ open, title, description, confirmLabel = 'Confirm', onConfirm, onClose, children }) {
  const [reason, setReason] = useState('');
  if (!open) return null;
  const submit = () => {
    onConfirm(reason);
    setReason('');
  };
  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
        className="site-card w-full max-w-md rounded-3xl p-6 shadow-[var(--shadow-elevated)] animate-[curtainSpring_300ms_cubic-bezier(0.16,1,0.3,1)]"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 id="confirm-title" className="font-heading text-xl font-bold text-[var(--navy)]">
              {title}
            </h2>
            <p className="mt-1 text-sm text-[var(--muted)]">{description}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[var(--muted)] hover:bg-[var(--tint)]"
          >
            <X size={18} />
          </button>
        </div>
        {children ?? (
          <label className="mt-5 block text-sm font-semibold text-[var(--navy)]">
            Reason
            <textarea
              autoFocus
              rows={3}
              value={reason}
              onChange={(event) => setReason(event.target.value)}
              placeholder="Please share a reason"
              className="mt-2 w-full rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-3 font-normal text-[var(--ink)] outline-none focus:border-[var(--brand)]"
            />
          </label>
        )}
        <div className="mt-5 flex justify-end gap-2">
          <button
            type="button"
            onClick={() => {
              onClose();
              setReason('');
            }}
            className="min-h-11 rounded-full border border-[var(--line)] px-5 text-sm font-semibold text-[var(--navy)] hover:bg-[var(--tint)]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={submit}
            disabled={!children && !reason.trim()}
            className="min-h-11 rounded-full bg-[var(--brand)] px-5 text-sm font-bold text-white hover:bg-[var(--brand-dark)] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {confirmLabel}
          </button>
        </div>
      </section>
    </div>
  );
}

export function Toast({ message, onClose }) {
  if (!message) return null;
  return (
    <div
      role="status"
      className="fixed bottom-5 right-5 z-[80] flex min-h-12 items-center gap-2.5 rounded-2xl bg-[var(--brand-dark)] px-5 py-3 text-sm font-semibold text-white shadow-[var(--shadow-elevated)] animate-[curtainSpring_260ms_cubic-bezier(0.16,1,0.3,1)]"
    >
      <Check size={17} className="text-[var(--gold)]" />
      <span>{message}</span>
      <button
        type="button"
        onClick={onClose}
        className="ml-2 inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-white/15"
        aria-label="Dismiss message"
      >
        <X size={15} />
      </button>
    </div>
  );
}

export function BottomSheet({ open, title, onClose, children }) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-[85] bg-black/45 backdrop-blur-xs"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="absolute inset-x-0 bottom-0 max-h-[85dvh] overflow-y-auto rounded-t-3xl border border-[var(--line)] bg-[var(--surface)] p-5 pb-[calc(1rem+env(safe-area-inset-bottom))] shadow-[var(--shadow-elevated)]"
      >
        <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-[var(--line)]" />
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-heading text-lg font-bold text-[var(--navy)]">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sheet"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[var(--muted)] hover:bg-[var(--tint)]"
          >
            <X size={19} />
          </button>
        </div>
        {children}
      </section>
    </div>
  );
}

export function Dialog({ open, title, description, onClose, children, footer }) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-[80] flex items-end justify-center bg-black/45 p-0 backdrop-blur-xs sm:items-center sm:p-4"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="panel-dialog-title"
        className="site-card max-h-[92dvh] w-full overflow-y-auto rounded-t-3xl p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] shadow-[var(--shadow-elevated)] sm:max-w-lg sm:rounded-3xl sm:p-6"
      >
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <h2 id="panel-dialog-title" className="font-heading text-xl font-bold text-[var(--navy)]">
              {title}
            </h2>
            {description && <p className="mt-1 text-sm text-[var(--muted)]">{description}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[var(--muted)] hover:bg-[var(--tint)]"
          >
            <X size={18} />
          </button>
        </div>
        {children}
        {footer && <div className="mt-5 flex flex-wrap justify-end gap-2">{footer}</div>}
      </section>
    </div>
  );
}

export const primaryButtonClass =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[var(--brand)] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--brand-dark)] hover:shadow-[var(--shadow-glow)] cursor-pointer';

export const secondaryButtonClass =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-2.5 text-xs font-bold text-[var(--navy)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--brand)] hover:bg-[var(--brand-soft)] hover:text-[var(--brand)] cursor-pointer';
