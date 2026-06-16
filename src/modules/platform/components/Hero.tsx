import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const capabilities = [
  'Electrical Installation',
  'Generator Synchronization',
  'Control Panels',
  'Power Distribution',
  'Mechanical Fabrication',
  'Precision Air Conditioning',
  'Maintenance & Support',
];

// Headline revealed line-by-line with a clip-up animation.
type Seg = { t: string; stroke?: boolean };
const lines: Seg[][] = [
  [{ t: 'Engineering' }],
  [{ t: 'the ' }, { t: 'power', stroke: true }, { t: ' behind' }],
  [{ t: 'Nigerian industry.' }],
];

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-white">
      {/* Drawing-sheet backdrop */}
      <div className="bg-grid-dark absolute inset-0 opacity-60" />
      <div className="absolute -top-40 right-[-10%] size-[42rem] rounded-full bg-electric-500/10 blur-3xl" />
      <div className="absolute bottom-[-10%] left-[-15%] size-[34rem] rounded-full bg-electric-400/10 blur-3xl" />

      {/* Corner brackets — like a drawing frame */}
      <div className="pointer-events-none absolute inset-5 z-10 sm:inset-8 lg:inset-10">
        <span className="absolute left-0 top-0 size-6 border-l border-t border-electric-500/40" />
        <span className="absolute right-0 top-0 size-6 border-r border-t border-electric-500/40" />
        <span className="absolute bottom-0 left-0 size-6 border-b border-l border-electric-500/40" />
        <span className="absolute bottom-0 right-0 size-6 border-b border-r border-electric-500/40" />
      </div>

      <div className="container-px relative z-10 mx-auto w-full max-w-7xl pb-24 pt-28 sm:pt-32">
        {/* Sheet labels */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.25em] text-steel-500"
        >
          <span className="flex items-center gap-3">
            <span aria-hidden className="size-1.5 bg-electric-500" />
            Index 01 · Home
          </span>
          <span className="hidden sm:block">Lagos · 6.5244°N 3.3792°E</span>
        </motion.div>

        {/* Oversized kinetic headline */}
        <h1 className="mt-10 text-[2.75rem] font-bold leading-[1.0] tracking-tight text-navy-900 sm:text-6xl lg:text-7xl xl:text-[5.5rem]">
          {lines.map((line, li) => (
            <span key={li} className="block overflow-hidden py-[0.06em]">
              <motion.span
                initial={{ y: '115%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, ease, delay: 0.25 + li * 0.12 }}
                className="block"
              >
                {line.map((seg, si) =>
                  seg.stroke ? (
                    <span key={si} className="text-stroke text-electric-500">
                      {seg.t}
                    </span>
                  ) : (
                    <span key={si}>{seg.t}</span>
                  )
                )}
              </motion.span>
            </span>
          ))}
        </h1>

        {/* Intro + CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease, delay: 0.7 }}
          className="mt-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between"
        >
          <p className="max-w-md text-base leading-relaxed text-steel-600 sm:text-lg">
            Design, installation and maintenance of electrical and mechanical
            systems, built to standard and delivered on site nationwide.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
            <Link to="/services" className="w-full sm:w-auto">
              <Button
                variant="accent"
                size="lg"
                className="w-full justify-center"
              >
                Explore Our Services <ArrowRight />
              </Button>
            </Link>
            <Link to="/contact" className="w-full sm:w-auto">
              <Button
                variant="outline"
                size="lg"
                className="w-full justify-center"
              >
                Request a Quote
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Kinetic capability ticker */}
      <div className="marquee-group absolute inset-x-0 bottom-0 z-10 border-t border-steel-200 bg-white/70 py-3.5 backdrop-blur-sm">
        <div className="flex w-max animate-marquee items-center">
          {[...capabilities, ...capabilities].map((c, i) => (
            <span
              key={i}
              className="flex items-center text-xs font-semibold uppercase tracking-[0.2em] text-steel-500"
            >
              <span
                aria-hidden
                className="mx-6 size-1 rotate-45 bg-electric-500/70"
              />
              {c}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
