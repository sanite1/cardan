import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FolderKanban,
  Package,
  Newspaper,
  Inbox,
  Plus,
  ArrowRight,
} from 'lucide-react';
import {
  projectsRepo,
  productsRepo,
  newsRepo,
  messagesRepo,
} from '@/lib/content/store';
import { Spinner } from '../components/ui';
import { useAuth } from '../auth/AuthContext';

type Counts = {
  projects: number;
  products: number;
  news: number;
  messages: number;
};

const cards = [
  {
    key: 'projects' as const,
    label: 'Projects',
    icon: FolderKanban,
    to: '/admin/projects',
  },
  {
    key: 'products' as const,
    label: 'Products',
    icon: Package,
    to: '/admin/products',
  },
  { key: 'news' as const, label: 'News', icon: Newspaper, to: '/admin/news' },
  {
    key: 'messages' as const,
    label: 'Messages',
    icon: Inbox,
    to: '/admin/messages',
  },
];

export default function Dashboard() {
  const { user } = useAuth();
  const [counts, setCounts] = useState<Counts | null>(null);

  useEffect(() => {
    Promise.all([
      projectsRepo.list(),
      productsRepo.list(),
      newsRepo.list(),
      messagesRepo.list(),
    ]).then(([p, pr, n, m]) =>
      setCounts({
        projects: p.length,
        products: pr.length,
        news: n.length,
        messages: m.length,
      })
    );
  }, []);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-navy-900">
          Welcome back, {user}
        </h1>
        <p className="mt-1 text-sm text-steel-500">
          Manage everything that appears on your public website from here.
        </p>
      </div>

      {!counts ? (
        <Spinner />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c) => (
            <Link
              key={c.key}
              to={c.to}
              className="group flex flex-col border border-steel-200 bg-white p-6 transition-all hover:border-electric-500/40 hover:shadow-lg"
            >
              <div className="flex items-center justify-between">
                <span className="flex size-11 items-center justify-center bg-electric-500/10 text-electric-600">
                  <c.icon className="size-5" />
                </span>
                <ArrowRight className="size-5 text-steel-300 transition-all group-hover:translate-x-1 group-hover:text-electric-500" />
              </div>
              <div className="mt-4 text-3xl font-bold text-navy-900">
                {counts[c.key]}
              </div>
              <div className="text-sm font-medium text-steel-500">
                {c.label}
              </div>
            </Link>
          ))}
        </div>
      )}

      <div className="mt-8 border border-steel-200 bg-white p-6">
        <h2 className="text-lg font-bold text-navy-900">Quick actions</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          {cards
            .filter((c) => c.key !== 'messages')
            .map((c) => (
              <Link
                key={c.key}
                to={`${c.to}/new`}
                className="inline-flex items-center gap-2 border border-steel-300 px-4 py-2.5 text-sm font-semibold text-navy-800 transition hover:bg-steel-100"
              >
                <Plus className="size-4" /> New {c.label.replace(/s$/, '')}
              </Link>
            ))}
        </div>
      </div>
    </div>
  );
}
