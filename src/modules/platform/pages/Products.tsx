import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import PageHero from '../components/PageHero';
import CTASection from '../components/CTASection';
import PageMeta from '@/components/shared/PageMeta';
import { pageSeo } from '@/lib/seo';
import { products } from '@/data/content';
import { cn } from '@/lib/utils';

const brands = ['All', 'Alfanar', 'Transdelta', 'Others'] as const;

export default function Products() {
  const [filter, setFilter] = useState<(typeof brands)[number]>('All');

  const visible = useMemo(
    () =>
      filter === 'All'
        ? products
        : products.filter((p) => p.brand === filter),
    [filter]
  );

  return (
    <>
      <PageMeta seo={pageSeo.products} />
      <PageHero
        crumb="Products"
        title="Equipment & Products"
        subtitle="We supply quality electrical and mechanical equipment from trusted brands including Alfanar and Transdelta."
      />

      <section className="container-px mx-auto max-w-7xl py-14 sm:py-20">
        {/* Filter bar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex flex-wrap gap-1 rounded-2xl bg-steel-100 p-1.5">
            {brands.map((brand) => (
              <button
                key={brand}
                onClick={() => setFilter(brand)}
                className={cn(
                  'rounded-xl px-5 py-2 text-sm font-semibold transition-colors',
                  filter === brand
                    ? 'bg-navy-900 text-white shadow-sm'
                    : 'text-navy-800 hover:bg-white'
                )}
              >
                {brand}
              </button>
            ))}
          </div>
          <span className="text-sm text-steel-500">
            {visible.length} {visible.length === 1 ? 'product' : 'products'}
          </span>
        </div>

        {/* Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4"
        >
          {visible.map((product, i) => (
            <motion.article
              key={product.name}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: (i % 8) * 0.04 }}
              className="group relative flex flex-col overflow-hidden rounded-2xl bg-steel-50 transition-all hover:-translate-y-1 hover:shadow-xl hover:ring-1 hover:ring-electric-500/40"
            >
              <span className="absolute left-3 top-3 z-10 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-navy-700 shadow-sm backdrop-blur">
                {product.brand}
              </span>
              <div className="flex aspect-square items-center justify-center p-7">
                <img
                  src={product.image}
                  alt={product.name}
                  className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="mt-auto flex items-center justify-between gap-2 border-t border-steel-200 bg-white px-4 py-3.5">
                <h3 className="text-sm font-semibold leading-snug text-navy-900">
                  {product.name}
                </h3>
                <ArrowUpRight className="size-4 shrink-0 text-steel-300 transition-colors group-hover:text-electric-500" />
              </div>
            </motion.article>
          ))}
        </motion.div>
      </section>

      <CTASection />
    </>
  );
}
