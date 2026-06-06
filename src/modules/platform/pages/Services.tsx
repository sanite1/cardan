import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Zap, Wrench, RefreshCw, Check, ArrowUpRight } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import PageHero from '../components/PageHero';
import CTASection from '../components/CTASection';
import PageMeta from '@/components/shared/PageMeta';
import { pageSeo } from '@/lib/seo';
import { services } from '@/data/content';

const icons: LucideIcon[] = [Zap, Wrench, RefreshCw];

export default function Services() {
  const [active, setActive] = useState(0);
  const service = services[active];
  const Icon = icons[active];

  return (
    <>
      <PageMeta seo={pageSeo.services} />
      <PageHero
        crumb="Services"
        title="Our Engineering Services"
        subtitle="Comprehensive design, installation and maintenance services across electrical and mechanical systems for industrial and commercial clients nationwide."
      />

      <section className="container-px mx-auto max-w-7xl py-14 sm:py-20">
        {/* Service selector rail */}
        <div className="grid gap-3 sm:grid-cols-3">
          {services.map((s, i) => {
            const TabIcon = icons[i];
            const isActive = i === active;
            return (
              <button
                key={s.slug}
                onClick={() => setActive(i)}
                className={`group relative flex items-center gap-4 overflow-hidden rounded-2xl border p-5 text-left transition-all ${
                  isActive
                    ? 'border-transparent bg-navy-950 shadow-xl shadow-navy-900/20'
                    : 'border-steel-200 bg-white hover:border-electric-500/40 hover:shadow-md'
                }`}
              >
                <span
                  className={`flex size-12 shrink-0 items-center justify-center rounded-xl transition-colors ${
                    isActive
                      ? 'bg-electric-500/15 text-electric-400'
                      : 'bg-steel-100 text-navy-700 group-hover:bg-electric-500/10 group-hover:text-electric-600'
                  }`}
                >
                  <TabIcon className="size-6" />
                </span>
                <span className="min-w-0">
                  <span
                    className={`block text-[11px] font-semibold uppercase tracking-wider ${
                      isActive ? 'text-electric-400' : 'text-steel-400'
                    }`}
                  >
                    0{i + 1}
                  </span>
                  <span
                    className={`block truncate text-base font-bold ${
                      isActive ? 'text-white' : 'text-navy-900'
                    }`}
                  >
                    {s.title}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Active service detail */}
        <AnimatePresence mode="wait">
          <motion.div
            key={service.slug}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4 }}
            className="mt-8 grid items-stretch gap-8 lg:grid-cols-12"
          >
            {/* Visual */}
            <div className="relative overflow-hidden rounded-[2rem] lg:col-span-5">
              <img
                src={service.image}
                alt={service.title}
                className="h-72 w-full object-cover lg:h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/20 to-transparent" />
              <div className="absolute bottom-0 left-0 p-7">
                <span className="flex size-12 items-center justify-center rounded-xl bg-electric-500 text-white shadow-lg">
                  <Icon className="size-6" />
                </span>
                <span className="outline-number mt-4 block text-5xl font-bold text-white/80">
                  0{active + 1}
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="flex flex-col rounded-[2rem] border border-steel-200 bg-white p-8 sm:p-10 lg:col-span-7">
              <h2 className="text-3xl font-bold tracking-tight text-navy-900">
                {service.title}
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-steel-600">
                {service.summary}
              </p>

              <div className="mt-8 border-t border-steel-200 pt-6">
                <span className="text-xs font-semibold uppercase tracking-wider text-electric-600">
                  What we deliver
                </span>
                <ul className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                  {service.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm text-navy-800">
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-electric-500/15 text-electric-600">
                        <Check className="size-3.5" />
                      </span>
                      <span className="leading-snug">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Capability strip */}
        <div className="mt-16 flex flex-wrap items-center justify-between gap-6 rounded-[2rem] bg-navy-950 px-8 py-10 sm:px-12">
          <div className="max-w-md">
            <h3 className="text-2xl font-bold text-white">
              Need a tailored engineering solution?
            </h3>
            <p className="mt-2 text-steel-300">
              From design to commissioning, our team handles the full scope on
              site.
            </p>
          </div>
          <a
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-xl bg-electric-500 px-6 py-3.5 font-semibold text-white transition hover:bg-electric-600"
          >
            Discuss your project
            <ArrowUpRight className="size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </section>

      <CTASection />
    </>
  );
}
