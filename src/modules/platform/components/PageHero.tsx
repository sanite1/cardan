import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

type Props = {
  title: string;
  subtitle?: string;
  crumb: string;
};

export default function PageHero({ title, subtitle, crumb }: Props) {
  return (
    <section className="relative overflow-hidden border-b border-steel-200 bg-steel-50 pb-12 pt-28 sm:pb-16 sm:pt-32">
      <div className="bg-grid-dark absolute inset-0 opacity-60" />
      <div className="absolute -right-24 -top-24 size-96 rounded-full bg-electric-500/10 blur-3xl" />
      <div className="container-px relative z-10 mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <nav className="flex items-center gap-2 text-sm text-steel-500">
            <Link to="/" className="hover:text-electric-600">
              Home
            </Link>
            <ChevronRight className="size-4" />
            <span className="font-medium text-electric-600">{crumb}</span>
          </nav>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-navy-900 text-balance sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-4 max-w-2xl text-base text-steel-600 sm:text-lg">
              {subtitle}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
