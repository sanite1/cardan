import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Pencil } from 'lucide-react';
import { productsRepo } from '@/lib/content/store';
import type { ProductDoc } from '@/lib/content/types';
import {
  PageHeader,
  Spinner,
  EmptyState,
  DeleteButton,
} from '../../components/ui';

export default function ProductsList() {
  const [rows, setRows] = useState<ProductDoc[] | null>(null);

  function load() {
    productsRepo.list().then(setRows);
  }
  useEffect(load, []);

  async function remove(id: string) {
    await productsRepo.remove(id);
    load();
  }

  return (
    <div>
      <PageHeader
        title="Products"
        subtitle="Equipment shown on your Products page."
        action={
          <Link
            to="/admin/products/new"
            className="inline-flex items-center gap-2 bg-electric-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-electric-600"
          >
            <Plus className="size-4" /> New Product
          </Link>
        }
      />

      {!rows ? (
        <Spinner />
      ) : rows.length === 0 ? (
        <EmptyState
          message="No products yet."
          action={
            <Link
              to="/admin/products/new"
              className="inline-flex items-center gap-2 bg-electric-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-electric-600"
            >
              <Plus className="size-4" /> Add your first product
            </Link>
          }
        />
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {rows.map((p) => (
            <div
              key={p.id}
              className="flex flex-col border border-steel-200 bg-white"
            >
              <div className="flex aspect-square items-center justify-center bg-steel-50 p-5">
                {p.image && (
                  <img
                    src={p.image}
                    alt=""
                    className="max-h-full max-w-full object-contain"
                  />
                )}
              </div>
              <div className="flex flex-1 flex-col gap-2 border-t border-steel-200 p-3">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-steel-400">
                    {p.brand}
                  </div>
                  <div className="text-sm font-semibold leading-snug text-navy-900">
                    {p.name}
                  </div>
                </div>
                <div className="mt-auto flex items-center justify-between">
                  <Link
                    to={`/admin/products/${p.id}`}
                    className="inline-flex items-center gap-1.5 border border-steel-300 px-2.5 py-1.5 text-xs font-semibold text-navy-800 transition hover:bg-steel-100"
                  >
                    <Pencil className="size-3.5" /> Edit
                  </Link>
                  <DeleteButton onDelete={() => remove(p.id)} />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
