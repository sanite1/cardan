import { motion } from 'framer-motion';
import { Building2, Loader2 } from 'lucide-react';
import PageHero from '../components/PageHero';
import CTASection from '../components/CTASection';
import PageMeta from '@/components/shared/PageMeta';
import { pageSeo } from '@/lib/seo';
import { useProjects } from '@/lib/content/useContent';

export default function Projects() {
  const { data: projects, loading } = useProjects();

  return (
    <>
      <PageMeta seo={pageSeo.projects} />
      <PageHero
        crumb="Projects"
        title="Projects & Installations"
        subtitle="A record of electrical and mechanical work delivered for leading manufacturers across Nigeria."
      />

      <section className="container-px mx-auto max-w-7xl py-14 sm:py-20">
        {loading ? (
          <div className="flex items-center justify-center gap-2 py-16 text-steel-500">
            <Loader2 className="size-5 animate-spin" /> Loading projects…
          </div>
        ) : projects.length === 0 ? (
          <p className="py-16 text-center text-steel-500">
            No projects to show yet.
          </p>
        ) : (
          <div className="space-y-16">
            {projects.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5 }}
              >
                <div className="flex flex-wrap items-end justify-between gap-2 border-b border-steel-200 pb-4">
                  <div>
                    <span className="text-sm font-semibold uppercase tracking-wider text-electric-600">
                      Project 0{i + 1}
                    </span>
                    <h2 className="mt-1 text-2xl font-bold text-navy-900">
                      {project.title}
                    </h2>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-steel-600">
                    <Building2 className="size-4 text-electric-500" />
                    {project.client}
                  </div>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {project.images.map((img, j) => (
                    <motion.div
                      key={img}
                      initial={{ opacity: 0, scale: 0.96 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: j * 0.08 }}
                      className="group overflow-hidden rounded-2xl border border-steel-200 bg-steel-100"
                    >
                      <img
                        src={img}
                        alt={`${project.title} image ${j + 1}`}
                        className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>

      <CTASection />
    </>
  );
}
