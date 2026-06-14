import { motion } from 'framer-motion';
import { Target, Eye, Award } from 'lucide-react';
import PageHero from '../components/PageHero';
import CTASection from '../components/CTASection';
import PageMeta from '@/components/shared/PageMeta';
import { pageSeo } from '@/lib/seo';
import { Badge } from '@/components/ui/badge';
import { company, coreValues, assets, services, stats } from '@/data/content';

const foundation = [
  { icon: Eye, title: 'Our Vision', text: company.vision },
  { icon: Target, title: 'Our Mission', text: company.mission },
  { icon: Award, title: 'Quality Policy', text: company.qualityPolicy },
];

export default function About() {
  return (
    <>
      <PageMeta seo={pageSeo.about} />
      <PageHero
        crumb="About"
        title="About Cardan Engineering"
        subtitle={company.tagline}
      />

      {/* Intro — editorial split with offset frame */}
      <section className="container-px mx-auto max-w-7xl py-16 sm:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="mb-4">Who We Are</Badge>
            <h2 className="text-3xl font-bold tracking-tight text-navy-900 text-balance sm:text-4xl">
              Welcome to Cardan
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-steel-600">
              {company.about}
            </p>
            <p className="mt-4 leading-relaxed text-steel-600">
              {company.intro}
            </p>

            <div className="mt-10 flex flex-wrap gap-x-12 gap-y-6">
              {stats.slice(0, 3).map((s) => (
                <div key={s.label}>
                  <div className="text-3xl font-bold text-navy-800">
                    {s.value}
                  </div>
                  <div className="mt-1 max-w-32 text-sm text-steel-500">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="absolute -left-5 -top-5 hidden size-full rounded-[2rem] border-2 border-electric-500/30 lg:block" />
            <div className="absolute -bottom-5 -right-5 hidden size-40 rounded-[2rem] bg-navy-900 lg:block" />
            <div className="relative overflow-hidden rounded-[2rem] shadow-xl">
              <img
                src={assets.aboutImage}
                alt="Cardan Engineering"
                className="aspect-[4/3] w-full object-cover"
                onError={(e) => {
                  e.currentTarget.src = services[0].image;
                }}
              />
            </div>
            <div className="absolute bottom-3 right-3 rounded-xl bg-white/95 px-4 py-2 text-sm font-semibold text-navy-800 shadow-lg backdrop-blur lg:bottom-2 lg:right-2">
              {company.rcNumber}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Foundation — editorial list */}
      <section className="border-t border-steel-200 bg-white">
        <div className="container-px mx-auto grid max-w-7xl gap-12 py-16 sm:py-24 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Badge className="mb-4">Our Foundation</Badge>
              <h2 className="text-3xl font-bold tracking-tight text-navy-900 text-balance sm:text-4xl">
                The principles behind our work
              </h2>
              <p className="mt-4 text-steel-600">
                Vision, mission and quality, the pillars that hold every Cardan
                project to a higher standard.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            {foundation.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex flex-col gap-5 border-b border-steel-200 py-8 first:pt-0 sm:flex-row sm:gap-8"
              >
                <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-navy-900 text-electric-400">
                  <item.icon className="size-7" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-navy-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-lg leading-relaxed text-steel-600">
                    {item.text}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Core values — dark matrix */}
      <section className="relative overflow-hidden bg-navy-950 py-16 sm:py-24">
        <div className="bg-grid absolute inset-0 opacity-30" />
        <div className="container-px relative z-10 mx-auto max-w-7xl">
          <div className="max-w-xl">
            <Badge className="mb-4 text-electric-400">What Drives Us</Badge>
            <h2 className="text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
              Our core values
            </h2>
          </div>

          <div className="mt-14 grid gap-px overflow-hidden rounded-3xl bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {coreValues.map((value, i) => (
              <motion.div
                key={value}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="group flex items-center gap-5 bg-navy-950 px-7 py-9 transition-colors hover:bg-navy-900"
              >
                <span className="outline-number text-4xl font-bold text-electric-500">
                  0{i + 1}
                </span>
                <span className="text-lg font-semibold text-white">
                  {value}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
