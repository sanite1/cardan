import { useEffect, useState } from 'react';
import { Mail, CornerUpLeft, Check, Undo2 } from 'lucide-react';
import { messagesRepo } from '@/lib/content/store';
import type { MessageDoc } from '@/lib/content/types';
import {
  PageHeader,
  Spinner,
  EmptyState,
  DeleteButton,
} from '../../components/ui';

function formatDate(ms: number): string {
  try {
    return new Date(ms).toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return '';
  }
}

export default function MessagesList() {
  const [rows, setRows] = useState<MessageDoc[] | null>(null);

  function load() {
    messagesRepo.list().then(setRows);
  }
  useEffect(load, []);

  async function toggleHandled(m: MessageDoc) {
    await messagesRepo.update(m.id, { handled: !m.handled });
    load();
  }

  async function remove(id: string) {
    await messagesRepo.remove(id);
    load();
  }

  const newCount = rows?.filter((m) => !m.handled).length ?? 0;

  return (
    <div>
      <PageHeader
        title="Messages"
        subtitle={
          rows
            ? `Enquiries from your contact form — ${newCount} new`
            : 'Enquiries from your contact form.'
        }
      />

      {!rows ? (
        <Spinner />
      ) : rows.length === 0 ? (
        <EmptyState message="No messages yet. Contact-form enquiries will appear here." />
      ) : (
        <div className="space-y-4">
          {rows.map((m) => (
            <div
              key={m.id}
              className={`border bg-white p-5 ${
                m.handled ? 'border-steel-200' : 'border-electric-500/40'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider ${
                        m.handled
                          ? 'bg-steel-100 text-steel-500'
                          : 'bg-electric-500/10 text-electric-600'
                      }`}
                    >
                      {m.handled ? 'Handled' : 'New'}
                    </span>
                    <span className="text-xs text-steel-400">
                      {formatDate(m.createdAt)}
                    </span>
                  </div>
                  <div className="mt-2 font-semibold text-navy-900">
                    {m.name}
                  </div>
                  <a
                    href={`mailto:${m.email}`}
                    className="text-sm text-electric-600 hover:underline"
                  >
                    {m.email}
                  </a>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <a
                    href={`mailto:${m.email}?subject=${encodeURIComponent(
                      `Re: ${m.subject}`
                    )}`}
                    className="inline-flex items-center gap-1.5 border border-steel-300 px-2.5 py-1.5 text-xs font-semibold text-navy-800 transition hover:bg-steel-100"
                  >
                    <CornerUpLeft className="size-3.5" /> Reply
                  </a>
                  <button
                    onClick={() => toggleHandled(m)}
                    className="inline-flex items-center gap-1.5 border border-steel-300 px-2.5 py-1.5 text-xs font-semibold text-navy-800 transition hover:bg-steel-100"
                  >
                    {m.handled ? (
                      <>
                        <Undo2 className="size-3.5" /> Mark new
                      </>
                    ) : (
                      <>
                        <Check className="size-3.5" /> Mark handled
                      </>
                    )}
                  </button>
                  <DeleteButton onDelete={() => remove(m.id)} />
                </div>
              </div>

              <div className="mt-3 flex items-center gap-1.5 text-sm font-semibold text-navy-800">
                <Mail className="size-3.5 text-steel-400" />
                {m.subject}
              </div>
              <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-steel-600">
                {m.message}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
