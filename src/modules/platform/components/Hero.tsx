import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { heroSlides, company } from '@/data/content';

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setIndex((i) => (i + 1) % heroSlides.length),
      5000
    );
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-navy-950">
      <AnimatePresence mode="sync">
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="absolute inset-0"
        >
          <img
            src={heroSlides[index]}
            alt=""
            className="h-full w-full object-cover"
          />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/90 to-navy-900/60" />
      <div className="absolute inset-0 bg-grid opacity-40" />

      <div className="container-px relative z-10 mx-auto max-w-7xl pt-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-electric-500/40 bg-electric-500/10 px-4 py-1.5 text-sm font-medium text-electric-400">
            <Zap className="size-4" /> {company.rcNumber}
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-white text-balance sm:text-5xl lg:text-6xl">
            Powering Nigeria with{' '}
            <span className="text-electric-400">Electrical & Mechanical</span>{' '}
            Engineering Excellence
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-steel-200">
            {company.intro}
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link to="/services">
              <Button variant="accent" size="lg">
                Explore Our Services <ArrowRight />
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="light" size="lg">
                Request a Quote
              </Button>
            </Link>
          </div>
        </motion.div>

        <div className="mt-16 flex gap-2">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                i === index ? 'w-10 bg-electric-400' : 'w-4 bg-white/30'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
