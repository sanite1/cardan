import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, Loader2 } from 'lucide-react';
import PageHero from '../components/PageHero';
import CTASection from '../components/CTASection';
import PageMeta from '@/components/shared/PageMeta';
import { pageSeo } from '@/lib/seo';
import { useNewsItem } from '@/lib/content/useContent';

export default function NewsDetail() {
  const { id } = useParams();
  const { data, loading } = useNewsItem(id);

  const heroTitle = data
    ? data.title
    : loading
      ? 'Loading…'
      : 'Article not found';

  return (
    <>
      <PageMeta
        seo={
          data
            ? {
                title: `${data.title} | Cardan Engineering Limited`,
                description: data.excerpt,
                path: `/news/${data.id}`,
              }
            : pageSeo.news
        }
      />

      <PageHero crumb="News" title={heroTitle} />

      <article className="container-px mx-auto max-w-3xl py-12 sm:py-16">
        <Link
          to="/news"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-steel-500 transition hover:text-navy-800"
        >
          <ArrowLeft className="size-4" /> Back to news
        </Link>

        {loading ? (
          <div className="flex items-center justify-center gap-2 py-16 text-steel-500">
            <Loader2 className="size-5 animate-spin" /> Loading…
          </div>
        ) : !data ? (
          <p className="py-16 text-steel-600">
            This article could not be found.
          </p>
        ) : (
          <>
            <div className="mt-6 flex items-center gap-1.5 text-sm font-medium text-electric-600">
              <Calendar className="size-4" />
              {data.date}
            </div>

            {data.image && (
              <div className="mt-6 overflow-hidden bg-steel-100">
                <img
                  src={data.image}
                  alt={data.title}
                  className="aspect-[16/9] w-full object-cover"
                />
              </div>
            )}

            <div className="mt-8 whitespace-pre-line text-lg leading-relaxed text-steel-700">
              {data.body}
            </div>
          </>
        )}
      </article>

      {data && <CTASection />}
    </>
  );
}
