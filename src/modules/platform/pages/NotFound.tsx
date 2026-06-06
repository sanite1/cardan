import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import PageMeta from '@/components/shared/PageMeta';

export default function NotFound() {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center bg-navy-950 text-center">
      <PageMeta
        seo={{
          title: 'Page Not Found | Cardan Engineering Limited',
          description: 'The page you are looking for could not be found.',
          path: '/404',
        }}
        noIndex
      />
      <div className="bg-grid absolute inset-0 opacity-30" />
      <div className="relative z-10 px-6">
        <p className="text-7xl font-bold text-electric-400">404</p>
        <h1 className="mt-4 text-3xl font-bold text-white">Page Not Found</h1>
        <p className="mt-3 text-steel-300">
          The page you're looking for doesn't exist or has moved.
        </p>
        <Link to="/" className="mt-8 inline-block">
          <Button variant="accent" size="lg">
            Back to Home
          </Button>
        </Link>
      </div>
    </section>
  );
}
