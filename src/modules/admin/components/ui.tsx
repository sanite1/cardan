import { useState, type ReactNode } from 'react';
import { Loader2, Inbox, Trash2 } from 'lucide-react';

export function PageHeader({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-2xl font-bold text-navy-900">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-steel-500">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function Spinner({ label = 'Loading…' }: { label?: string }) {
  return (
    <div className="flex items-center justify-center gap-2 py-16 text-steel-500">
      <Loader2 className="size-5 animate-spin" />
      <span className="text-sm">{label}</span>
    </div>
  );
}

export function EmptyState({
  message,
  action,
}: {
  message: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 border border-dashed border-steel-300 bg-steel-50 py-16 text-center">
      <Inbox className="size-8 text-steel-400" />
      <p className="text-sm text-steel-500">{message}</p>
      {action}
    </div>
  );
}

/** Two-step delete button: first click arms, second confirms. */
export function DeleteButton({ onDelete }: { onDelete: () => void }) {
  const [armed, setArmed] = useState(false);
  return (
    <button
      type="button"
      onClick={() => (armed ? onDelete() : setArmed(true))}
      onBlur={() => setArmed(false)}
      className={`inline-flex items-center gap-1.5 border px-2.5 py-1.5 text-xs font-semibold transition ${
        armed
          ? 'border-red-500 bg-red-500 text-white'
          : 'border-steel-300 text-steel-600 hover:border-red-300 hover:text-red-600'
      }`}
    >
      <Trash2 className="size-3.5" />
      {armed ? 'Confirm?' : 'Delete'}
    </button>
  );
}
