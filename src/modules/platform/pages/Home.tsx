import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Cpu,
  Wrench,
  Building2,
  Search,
  PencilRuler,
  HardHat,
  LifeBuoy,
} from 'lucide-react';
import Hero from '../components/Hero';
import CTASection from '../components/CTASection';
import ClientMarquee from '../components/ClientMarquee';
import SectionLabel from '../components/SectionLabel';
import CountUp from '@/components/shared/CountUp';
import TiltCard from '@/components/shared/TiltCard';
import PageMeta from '@/components/shared/PageMeta';
import { pageSeo } from '@/lib/seo';
import { services, stats, company, coreValues, assets } from '@/data/content';
import { useProjects } from '@/lib/content/useContent';

const glassBtn =
  'inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-electric-400/40 hover:bg-white/10';

const process = [
  {
    icon: Search,
    title: 'Consultation & Assessment',
    text: 'We study your facility and requirements, then scope the right electrical or mechanical solution.',
  },
  {
    icon: PencilRuler,
    title: 'Design & Engineering',
    text: 'Our engineers design systems to specification and statutory standards before any work begins.',
  },
  {
    icon: HardHat,
    title: 'Supply & Installation',
    text: 'We procure quality equipment and install with certified, experienced personnel on site.',
  },
  {
    icon: LifeBuoy,
    title: 'Commissioning & Support',
    text: 'We test, commission and back every project with ongoing maintenance and 24/7 technical support.',
  },
];

const whyItems = [
  {
    icon: ShieldCheck,
    title: 'Standards & Safety',
    text: 'Every project meets statutory requirements and is executed by certified, qualified personnel.',
  },
  {
    icon: Cpu,
    title: 'Innovative Technology',
    text: 'We apply appropriate, modern technology to solve complex electrical and mechanical problems.',
  },
  {
    icon: Wrench,
    title: 'End to End Delivery',
    text: 'From design and supply through installation and maintenance, one accountable partner.',
  },
];

export default function Home() {
  const [active, setActive] = useState(0);
  const { data: projects } = useProjects();

  return (
    <>
      <PageMeta seo={pageSeo.home} />
      <Hero />

      <div className="relative bg-navy-950 text-white">
        {/* Stats — glass cards */}
        <section className="container-px mx-auto max-w-6xl pt-16 sm:pt-24">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-6 text-center backdrop-blur-sm transition-all hover:-translate-y-1 hover:border-electric-400/40 hover:bg-white/[0.06]"
              >
                <div className="text-3xl font-bold text-white sm:text-4xl">
                  <CountUp value={s.value} />
                </div>
                <div className="mt-1.5 text-xs font-medium leading-snug text-steel-400">
                  {s.label}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Services — bento grid */}
        <section className="container-px mx-auto max-w-7xl py-16 sm:py-24">
          <SectionLabel index="02" label="Services" right="What We Do" />
          <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
            <h2 className="max-w-xl text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
              Engineering services built on standards
            </h2>
            <Link to="/services" className={glassBtn}>
              All Services <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-3 md:grid-rows-2 lg:h-[560px]">
            {services.map((service, i) => (
              <TiltCard
                key={service.slug}
                className={`min-h-64 ${
                  i === 0 ? 'md:col-span-2 md:row-span-2' : ''
                }`}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.97 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="group relative h-full min-h-64 overflow-hidden rounded-3xl border border-white/10"
                >
                  <img
                    src={service.image}
                    alt={service.title}
                    className="absolute inset-0 h-full w-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/55 to-navy-950/10" />
                  <span className="tilt-glare pointer-events-none absolute inset-0 z-10" />
                  <div className="absolute inset-0 z-20 flex flex-col justify-end p-7">
                    <h3
                      className={`font-bold text-white ${
                        i === 0 ? 'text-2xl sm:text-3xl' : 'text-xl'
                      }`}
                    >
                      {service.title}
                    </h3>
                    <p
                      className={`mt-2 max-w-md text-sm leading-relaxed text-steel-300 ${
                        i === 0 ? 'block' : 'line-clamp-2'
                      }`}
                    >
                      {service.summary}
                    </p>
                    <Link
                      to="/services"
                      className="mt-4 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-electric-400 transition-all group-hover:gap-3"
                    >
                      Learn more <ArrowUpRight className="size-4" />
                    </Link>
                  </div>
                </motion.div>
              </TiltCard>
            ))}
          </div>
        </section>

        {/* About — editorial split */}
        <section className="border-t border-white/5 bg-white/[0.02]">
          <div className="container-px mx-auto grid max-w-7xl items-center gap-12 py-16 sm:py-24 lg:grid-cols-2 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="overflow-hidden rounded-[2rem] border border-white/10">
                <img
                  src={assets.aboutImage}
                  alt="Cardan Engineering at work"
                  className="aspect-[4/5] w-full object-cover sm:aspect-[4/3]"
                  onError={(e) => {
                    e.currentTarget.src = services[0].image;
                  }}
                />
              </div>
              <div className="absolute -bottom-6 -right-2 rounded-2xl border border-white/10 bg-navy-900/80 px-7 py-5 backdrop-blur-md sm:-right-6">
                <div className="text-3xl font-bold text-electric-400">15+</div>
                <div className="text-xs font-medium uppercase tracking-wider text-steel-300">
                  Years of Experience
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <SectionLabel index="03" label="Who We Are" />
              <h2 className="mt-6 text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
                An indigenous engineering partner you can trust
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-steel-300">
                {company.about}
              </p>
              <div className="mt-7 flex flex-wrap gap-2.5">
                {coreValues.map((value) => (
                  <span
                    key={value}
                    className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-steel-200"
                  >
                    {value}
                  </span>
                ))}
              </div>
              <Link to="/about" className={`mt-8 ${glassBtn}`}>
                More About Us <ArrowRight className="size-4" />
              </Link>
            </motion.div>
          </div>
        </section>

        {/* How We Work — process */}
        <section className="relative overflow-hidden border-t border-white/5">
          <div className="bg-grid absolute inset-0 opacity-[0.12]" />
          <div className="container-px relative z-10 mx-auto max-w-7xl py-16 sm:py-24">
            <SectionLabel index="04" label="Process" right="How We Work" />
            <h2 className="mt-6 max-w-xl text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
              From first brief to final commissioning
            </h2>
            <p className="mt-4 max-w-xl text-lg text-steel-300">
              A disciplined, four-stage process that keeps every project on
              time, on budget and to standard.
            </p>

            <div className="relative mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              <div className="absolute inset-x-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-white/15 to-transparent lg:block" />
              {process.map((step, i) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="group relative"
                >
                  <div className="relative z-10 flex size-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-electric-400 backdrop-blur-sm transition-all group-hover:-translate-y-1 group-hover:border-electric-400/40 group-hover:bg-white/10">
                    <step.icon className="size-6" />
                    <span className="absolute -right-2 -top-2 flex size-6 items-center justify-center rounded-full bg-electric-500 text-[11px] font-bold text-white">
                      {i + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-steel-400">
                    {step.text}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Cardan — numbered band */}
        <section className="relative overflow-hidden border-t border-white/5 py-16 sm:py-24">
          <div className="absolute -top-24 right-0 size-96 rounded-full bg-electric-500/10 blur-3xl" />
          <div className="absolute -bottom-32 -left-24 size-96 rounded-full bg-navy-500/20 blur-3xl" />
          <div className="container-px relative z-10 mx-auto max-w-7xl">
            <SectionLabel index="05" label="Why Cardan" />
            <h2 className="mt-6 max-w-2xl text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
              Engineering done right
            </h2>
            <p className="mt-4 max-w-2xl text-lg text-steel-300">
              {company.qualityPolicy}
            </p>

            <div className="mt-16 grid gap-12 md:grid-cols-3 md:gap-0">
              {whyItems.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.12 }}
                  className={`relative px-0 md:px-10 ${
                    i !== 0 ? 'md:border-l md:border-white/10' : ''
                  }`}
                >
                  <span className="outline-number text-6xl font-bold text-electric-500">
                    0{i + 1}
                  </span>
                  <div className="mt-5 flex size-12 items-center justify-center rounded-xl bg-electric-500/15 text-electric-400">
                    <item.icon className="size-6" />
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-steel-400">
                    {item.text}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects — interactive showcase */}
        <section className="container-px mx-auto max-w-7xl border-t border-white/5 py-16 sm:py-24">
          <SectionLabel index="06" label="Projects" right="Selected Work" />
          <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
            <h2 className="max-w-xl text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
              Projects delivered for industry leaders
            </h2>
            <Link to="/projects" className={glassBtn}>
              All Projects <ArrowRight className="size-4" />
            </Link>
          </div>

          {/* Mobile / tablet: visual project cards */}
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:hidden">
            {projects.slice(0, 4).map((project) => (
              <Link
                key={project.id}
                to="/projects"
                className="group relative overflow-hidden rounded-2xl border border-white/10"
              >
                <img
                  src={project.images[0]}
                  alt={project.title}
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <div className="flex items-center gap-2 text-xs font-medium text-electric-400">
                    <Building2 className="size-3.5 shrink-0" />
                    <span className="truncate">{project.client}</span>
                  </div>
                  <h3 className="mt-1 text-lg font-bold leading-snug text-white">
                    {project.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>

          {/* Desktop: interactive showcase */}
          {projects.length > 0 && (
            <div className="mt-12 hidden gap-6 lg:grid lg:grid-cols-5">
              <motion.div
                key={active}
                initial={{ opacity: 0.4, scale: 0.99 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="relative overflow-hidden rounded-3xl border border-white/10 lg:col-span-3"
              >
                <img
                  src={projects[active].images[0]}
                  alt={projects[active].title}
                  className="aspect-[16/11] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/20 to-transparent" />
                <div className="absolute bottom-0 p-8">
                  <div className="flex items-center gap-2 text-sm text-electric-400">
                    <Building2 className="size-4" />
                    {projects[active].client}
                  </div>
                  <h3 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                    {projects[active].title}
                  </h3>
                </div>
              </motion.div>

              <div className="flex flex-col gap-2 lg:col-span-2">
                {projects.map((project, i) => (
                  <button
                    key={project.id}
                    onMouseEnter={() => setActive(i)}
                    onClick={() => setActive(i)}
                    className={`group flex items-center gap-4 rounded-2xl border p-3 text-left transition-all ${
                      active === i
                        ? 'border-electric-400/50 bg-electric-500/10'
                        : 'border-white/10 hover:border-white/20 hover:bg-white/5'
                    }`}
                  >
                    <div className="size-16 shrink-0 overflow-hidden rounded-xl bg-navy-900">
                      <img
                        src={project.images[0]}
                        alt={project.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <h4 className="truncate font-semibold text-white">
                        {project.title}
                      </h4>
                      <p className="truncate text-sm text-steel-400">
                        {project.client}
                      </p>
                    </div>
                    <ArrowUpRight
                      className={`ml-auto size-5 shrink-0 transition-colors ${
                        active === i ? 'text-electric-400' : 'text-steel-500'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Clients — marquee */}
        <section className="border-y border-white/5 py-16">
          <p className="container-px mx-auto mb-10 max-w-7xl text-center text-sm font-semibold uppercase tracking-widest text-steel-500">
            Trusted by leading manufacturers across Nigeria
          </p>
          <ClientMarquee />
        </section>

        <CTASection />
      </div>
    </>
  );
}
