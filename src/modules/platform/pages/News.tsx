import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight, Loader2 } from 'lucide-react';
import PageHero from '../components/PageHero';
import CTASection from '../components/CTASection';
import PageMeta from '@/components/shared/PageMeta';
import { pageSeo } from '@/lib/seo';
import { usePublishedNews } from '@/lib/content/useContent';

export default function News() {
  const { data: news, loading } = usePublishedNews();

  return (
    <>
      <PageMeta seo={pageSeo.news} />
      <PageHero
        crumb="News"
        title="News & Updates"
        subtitle="Announcements, completed projects and updates from across Cardan Engineering."
      />

      <section className="container-px mx-auto max-w-6xl py-14 sm:py-20">
        {loading ? (
          <div className="flex items-center justify-center gap-2 py-16 text-steel-500">
            <Loader2 className="size-5 animate-spin" /> Loading news…
          </div>
        ) : news.length === 0 ? (
          <p className="py-16 text-center text-steel-500">
            No news articles yet. Check back soon.
          </p>
        ) : (
          <div className="grid gap-8 md:grid-cols-2">
            {news.map((item, i) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: (i % 2) * 0.1 }}
                className="group flex flex-col border border-steel-200 bg-white transition-all hover:border-electric-500/40 hover:shadow-lg"
              >
                <Link to={`/news/${item.id}`} className="flex flex-1 flex-col">
                  {item.image && (
                    <div className="aspect-[16/9] overflow-hidden bg-steel-100">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-1.5 text-xs font-medium text-steel-500">
                      <Calendar className="size-3.5" />
                      {item.date}
                    </div>
                    <h2 className="mt-2 text-xl font-bold text-navy-900">
                      {item.title}
                    </h2>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-steel-600">
                      {item.excerpt}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-electric-600 transition-all group-hover:gap-3">
                      Read more <ArrowRight className="size-4" />
                    </span>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        )}
      </section>

      <CTASection />
    </>
  );
}
