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
    <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-navy-950">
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

      {/* Overlays: keep the photo visible while text stays readable */}
      <div className="absolute inset-0 bg-navy-950/50" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/70 to-navy-950/25" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-950/80 to-transparent" />
      <div className="absolute inset-0 bg-grid opacity-25" />

      <div className="container-px relative z-10 mx-auto w-full max-w-7xl pb-12 pt-28 sm:pb-16 sm:pt-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-electric-500/40 bg-electric-500/10 px-3 py-1.5 text-xs font-medium text-electric-400 sm:text-sm">
            <Zap className="size-4" /> {company.rcNumber}
          </span>

          <h1 className="mt-5 text-[1.75rem] font-bold leading-[1.12] tracking-tight text-white text-balance sm:mt-6 sm:text-5xl lg:text-6xl">
            Powering Nigeria with{' '}
            <span className="text-electric-400">Electrical &amp; Mechanical</span>{' '}
            Engineering Excellence
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-steel-200 sm:mt-6 sm:text-lg">
            {company.intro}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:gap-4">
            <Link to="/services" className="w-full sm:w-auto">
              <Button variant="accent" size="lg" className="w-full justify-center">
                Explore Our Services <ArrowRight />
              </Button>
            </Link>
            <Link to="/contact" className="w-full sm:w-auto">
              <Button variant="light" size="lg" className="w-full justify-center">
                Request a Quote
              </Button>
            </Link>
          </div>
        </motion.div>

        <div className="mt-10 flex gap-2 sm:mt-16">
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
