import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Pencil, Building2 } from 'lucide-react';
import { projectsRepo } from '@/lib/content/store';
import type { ProjectDoc } from '@/lib/content/types';
import {
  PageHeader,
  Spinner,
  EmptyState,
  DeleteButton,
} from '../../components/ui';

export default function ProjectsList() {
  const [rows, setRows] = useState<ProjectDoc[] | null>(null);

  function load() {
    projectsRepo.list().then(setRows);
  }
  useEffect(load, []);

  async function remove(id: string) {
    await projectsRepo.remove(id);
    load();
  }

  return (
    <div>
      <PageHeader
        title="Projects"
        subtitle="Completed work shown on your Projects page."
        action={
          <Link
            to="/admin/projects/new"
            className="inline-flex items-center gap-2 bg-electric-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-electric-600"
          >
            <Plus className="size-4" /> New Project
          </Link>
        }
      />

      {!rows ? (
        <Spinner />
      ) : rows.length === 0 ? (
        <EmptyState
          message="No projects yet."
          action={
            <Link
              to="/admin/projects/new"
              className="inline-flex items-center gap-2 bg-electric-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-electric-600"
            >
              <Plus className="size-4" /> Add your first project
            </Link>
          }
        />
      ) : (
        <div className="divide-y divide-steel-200 border border-steel-200 bg-white">
          {rows.map((p) => (
            <div key={p.id} className="flex items-center gap-4 p-4">
              <div className="size-16 shrink-0 overflow-hidden bg-steel-100">
                {p.images[0] && (
                  <img
                    src={p.images[0]}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <div className="truncate font-semibold text-navy-900">
                  {p.title}
                </div>
                <div className="mt-0.5 flex items-center gap-1.5 truncate text-sm text-steel-500">
                  <Building2 className="size-3.5 shrink-0" />
                  {p.client}
                </div>
                <div className="mt-0.5 text-xs text-steel-400">
                  {p.images.length} image{p.images.length === 1 ? '' : 's'}
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <Link
                  to={`/admin/projects/${p.id}`}
                  className="inline-flex items-center gap-1.5 border border-steel-300 px-2.5 py-1.5 text-xs font-semibold text-navy-800 transition hover:bg-steel-100"
                >
                  <Pencil className="size-3.5" /> Edit
                </Link>
                <DeleteButton onDelete={() => remove(p.id)} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
