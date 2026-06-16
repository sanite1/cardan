import { useEffect, useState } from 'react';
import { Mail, CornerUpLeft, Check, Undo2, Send, Loader2 } from 'lucide-react';
import { messagesRepo, sendMessageReply } from '@/lib/content/store';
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
  const [replyingId, setReplyingId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  function load() {
    messagesRepo.list().then(setRows);
  }
  useEffect(load, []);

  function openReply(id: string) {
    setReplyingId((cur) => (cur === id ? null : id));
    setReplyText('');
    setError('');
  }

  async function send(m: MessageDoc) {
    const body = replyText.trim();
    if (!body) {
      setError('Reply cannot be empty.');
      return;
    }
    setSending(true);
    setError('');
    try {
      await sendMessageReply(m.id, body);
      setReplyingId(null);
      setReplyText('');
      load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to send reply.');
    } finally {
      setSending(false);
    }
  }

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
            ? `Enquiries from your contact form · ${newCount} new`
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
                  <button
                    onClick={() => openReply(m.id)}
                    className="inline-flex items-center gap-1.5 border border-steel-300 px-2.5 py-1.5 text-xs font-semibold text-navy-800 transition hover:bg-steel-100"
                  >
                    <CornerUpLeft className="size-3.5" /> Reply
                  </button>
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

              {/* Previously sent reply */}
              {m.reply && (
                <div className="mt-3 border-l-2 border-electric-500/50 bg-steel-50 px-3 py-2">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-electric-600">
                    Your reply
                  </div>
                  <p className="mt-1 whitespace-pre-line text-sm leading-relaxed text-steel-600">
                    {m.reply}
                  </p>
                </div>
              )}

              {/* Reply composer */}
              {replyingId === m.id && (
                <div className="mt-4 border-t border-steel-200 pt-4">
                  <textarea
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    rows={4}
                    autoFocus
                    placeholder={`Write a reply to ${m.name}…`}
                    className="w-full border border-steel-300 px-3.5 py-2.5 text-sm text-navy-900 outline-none transition focus:border-electric-500 focus:ring-2 focus:ring-electric-500/25"
                  />
                  {error && (
                    <p className="mt-2 text-sm font-medium text-red-600">
                      {error}
                    </p>
                  )}
                  <div className="mt-2 flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => send(m)}
                      disabled={sending}
                      className="inline-flex items-center gap-2 bg-electric-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-electric-600 disabled:opacity-60"
                    >
                      {sending ? (
                        <Loader2 className="size-4 animate-spin" />
                      ) : (
                        <Send className="size-4" />
                      )}
                      {sending ? 'Sending…' : 'Send reply'}
                    </button>
                    <button
                      onClick={() => setReplyingId(null)}
                      className="text-sm font-semibold text-steel-500 transition hover:text-navy-800"
                    >
                      Cancel
                    </button>
                    <span className="text-xs text-steel-400">
                      Sent by email from info@cardanengineeringltd.com
                    </span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
