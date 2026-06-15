import { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import {
  LayoutDashboard,
  FolderKanban,
  Package,
  Newspaper,
  Inbox,
  ExternalLink,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import { useAuth } from '../auth/AuthContext';
import { liveSiteHref } from '../host';
import { company } from '@/data/content';

const nav = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/projects', label: 'Projects', icon: FolderKanban, end: false },
  { to: '/admin/products', label: 'Products', icon: Package, end: false },
  { to: '/admin/news', label: 'News', icon: Newspaper, end: false },
  { to: '/admin/messages', label: 'Messages', icon: Inbox, end: false },
];

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);

  const sidebar = (
    <div className="flex h-full flex-col bg-navy-950 text-steel-300">
      <div className="flex items-center gap-2.5 border-b border-white/10 px-6 py-5">
        <span className="flex size-9 items-center justify-center bg-electric-500 font-bold text-white">
          {company.abbr.slice(0, 2)}
        </span>
        <div className="leading-tight">
          <div className="text-sm font-bold text-white">
            {company.abbr} Admin
          </div>
          <div className="text-[11px] text-steel-400">Content Manager</div>
        </div>
      </div>

      <nav className="flex-1 space-y-1 p-3">
        {nav.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-electric-500 text-white'
                  : 'text-steel-300 hover:bg-white/5 hover:text-white'
              }`
            }
          >
            <item.icon className="size-4.5" />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="space-y-1 border-t border-white/10 p-3">
        <a
          href={liveSiteHref}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-steel-300 transition-colors hover:bg-white/5 hover:text-white"
        >
          <ExternalLink className="size-4.5" /> View live site
        </a>
        <button
          onClick={logout}
          className="flex w-full items-center gap-3 px-3 py-2.5 text-sm font-medium text-steel-300 transition-colors hover:bg-white/5 hover:text-white"
        >
          <LogOut className="size-4.5" /> Sign out
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-steel-100 lg:flex">
      {/* Desktop sidebar */}
      <aside className="hidden w-64 shrink-0 lg:block">
        <div className="fixed inset-y-0 w-64">{sidebar}</div>
      </aside>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-navy-950/50"
            onClick={() => setOpen(false)}
          />
          <div className="absolute inset-y-0 left-0 w-64">{sidebar}</div>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Topbar */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-steel-200 bg-white px-4 py-3 lg:px-8">
          <button
            onClick={() => setOpen(true)}
            className="flex size-9 items-center justify-center border border-steel-300 text-navy-800 lg:hidden"
            aria-label="Open menu"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
          <div className="ml-auto flex items-center gap-3 text-sm">
            <span className="text-steel-500">
              Signed in as{' '}
              <span className="font-semibold text-navy-800">{user}</span>
            </span>
            <span className="flex size-8 items-center justify-center bg-navy-900 text-xs font-bold uppercase text-white">
              {user?.slice(0, 1)}
            </span>
          </div>
        </header>

        <main className="flex-1 p-4 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
