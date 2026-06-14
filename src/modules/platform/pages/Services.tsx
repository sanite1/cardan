import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Zap,
  Wrench,
  RefreshCw,
  Check,
  ChevronDown,
  ArrowUpRight,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import PageHero from '../components/PageHero';
import CTASection from '../components/CTASection';
import PageMeta from '@/components/shared/PageMeta';
import { pageSeo } from '@/lib/seo';
import { services } from '@/data/content';

const icons: LucideIcon[] = [Zap, Wrench, RefreshCw];

export default function Services() {
  const [open, setOpen] = useState(0);

  return (
    <>
      <PageMeta seo={pageSeo.services} />
      <PageHero
        crumb="Services"
        title="Our Engineering Services"
        subtitle="Comprehensive design, installation and maintenance services across electrical and mechanical systems for industrial and commercial clients nationwide."
      />

      <section className="container-px mx-auto max-w-5xl py-14 sm:py-20">
        <div className="space-y-4">
          {services.map((service, i) => {
            const isOpen = open === i;
            const Icon = icons[i];
            return (
              <div
                key={service.slug}
                className={`overflow-hidden rounded-3xl border bg-white transition-all ${
                  isOpen
                    ? 'border-electric-500/40 shadow-lg'
                    : 'border-steel-200 hover:border-steel-300'
                }`}
              >
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center gap-4 p-5 text-left sm:gap-5 sm:p-6"
                >
                  <span
                    className={`flex size-12 shrink-0 items-center justify-center rounded-xl transition-colors ${
                      isOpen
                        ? 'bg-electric-500 text-white'
                        : 'bg-steel-100 text-navy-700'
                    }`}
                  >
                    <Icon className="size-6" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-electric-600">
                      Service 0{i + 1}
                    </div>
                    <h2 className="text-lg font-bold text-navy-900 sm:text-xl">
                      {service.title}
                    </h2>
                  </div>
                  <span
                    className={`flex size-9 shrink-0 items-center justify-center rounded-full border transition-all ${
                      isOpen
                        ? 'rotate-180 border-electric-500 text-electric-500'
                        : 'border-steel-300 text-steel-500'
                    }`}
                  >
                    <ChevronDown className="size-5" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="body"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-6 border-t border-steel-200 p-5 sm:p-6 lg:grid-cols-2 lg:gap-8">
                        <div className="overflow-hidden rounded-2xl bg-steel-100">
                          <img
                            src={service.image}
                            alt={service.title}
                            className="aspect-[4/3] w-full object-cover"
                          />
                        </div>
                        <div>
                          <p className="leading-relaxed text-steel-600">
                            {service.summary}
                          </p>
                          <div className="mt-6">
                            <span className="text-xs font-semibold uppercase tracking-wider text-electric-600">
                              What we deliver
                            </span>
                            <ul className="mt-4 space-y-3">
                              {service.points.map((point) => (
                                <li
                                  key={point}
                                  className="flex gap-3 text-sm text-navy-800"
                                >
                                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-electric-500/15 text-electric-600">
                                    <Check className="size-3.5" />
                                  </span>
                                  <span className="leading-snug">{point}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Capability strip */}
        <div className="mt-12 flex flex-col gap-6 rounded-3xl bg-navy-950 px-6 py-8 sm:mt-16 sm:flex-row sm:items-center sm:justify-between sm:px-10 sm:py-10">
          <div className="max-w-md">
            <h3 className="text-xl font-bold text-white sm:text-2xl">
              Need a tailored engineering solution?
            </h3>
            <p className="mt-2 text-steel-300">
              From design to commissioning, our team handles the full scope on
              site.
            </p>
          </div>
          <a
            href="/contact"
            className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-electric-500 px-6 py-3.5 font-semibold text-white transition hover:bg-electric-600"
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
