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
    <section className="relative overflow-hidden bg-navy-950 pt-28 pb-12 sm:pt-32 sm:pb-16">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute -right-24 -top-24 size-96 rounded-full bg-electric-500/10 blur-3xl" />
      <div className="container-px relative z-10 mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <nav className="flex items-center gap-2 text-sm text-steel-400">
            <Link to="/" className="hover:text-electric-400">
              Home
            </Link>
            <ChevronRight className="size-4" />
            <span className="text-electric-400">{crumb}</span>
          </nav>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-4 max-w-2xl text-base text-steel-200 sm:text-lg">
              {subtitle}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
