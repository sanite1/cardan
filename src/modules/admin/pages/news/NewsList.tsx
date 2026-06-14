import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Pencil } from 'lucide-react';
import { newsRepo } from '@/lib/content/store';
import type { NewsDoc } from '@/lib/content/types';
import {
  PageHeader,
  Spinner,
  EmptyState,
  DeleteButton,
} from '../../components/ui';

export default function NewsList() {
  const [rows, setRows] = useState<NewsDoc[] | null>(null);

  function load() {
    newsRepo.list().then(setRows);
  }
  useEffect(load, []);

  async function remove(id: string) {
    await newsRepo.remove(id);
    load();
  }

  return (
    <div>
      <PageHeader
        title="News & Updates"
        subtitle="Announcements and articles for your website."
        action={
          <Link
            to="/admin/news/new"
            className="inline-flex items-center gap-2 bg-electric-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-electric-600"
          >
            <Plus className="size-4" /> New Article
          </Link>
        }
      />

      {!rows ? (
        <Spinner />
      ) : rows.length === 0 ? (
        <EmptyState
          message="No news articles yet."
          action={
            <Link
              to="/admin/news/new"
              className="inline-flex items-center gap-2 bg-electric-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-electric-600"
            >
              <Plus className="size-4" /> Write your first article
            </Link>
          }
        />
      ) : (
        <div className="divide-y divide-steel-200 border border-steel-200 bg-white">
          {rows.map((n) => (
            <div key={n.id} className="flex items-center gap-4 p-4">
              <div className="size-16 shrink-0 overflow-hidden bg-steel-100">
                {n.image && (
                  <img
                    src={n.image}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span
                    className={`px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider ${
                      n.published
                        ? 'bg-green-100 text-green-700'
                        : 'bg-steel-100 text-steel-500'
                    }`}
                  >
                    {n.published ? 'Published' : 'Draft'}
                  </span>
                  <span className="text-xs text-steel-400">{n.date}</span>
                </div>
                <div className="mt-1 truncate font-semibold text-navy-900">
                  {n.title}
                </div>
                <div className="mt-0.5 truncate text-sm text-steel-500">
                  {n.excerpt}
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <Link
                  to={`/admin/news/${n.id}`}
                  className="inline-flex items-center gap-1.5 border border-steel-300 px-2.5 py-1.5 text-xs font-semibold text-navy-800 transition hover:bg-steel-100"
                >
                  <Pencil className="size-3.5" /> Edit
                </Link>
                <DeleteButton onDelete={() => remove(n.id)} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
