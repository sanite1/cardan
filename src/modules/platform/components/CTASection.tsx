import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { contact } from '@/data/content';

export default function CTASection() {
  return (
    <section className="container-px mx-auto max-w-7xl py-14 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden rounded-3xl bg-navy-900 px-6 py-12 text-center sm:px-16 sm:py-14"
      >
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="absolute -left-20 -bottom-20 size-72 rounded-full bg-electric-500/20 blur-3xl" />
        <div className="absolute -right-16 -top-16 size-72 rounded-full bg-navy-500/30 blur-3xl" />
        <div className="relative z-10 mx-auto max-w-2xl">
          <h2 className="text-3xl font-bold text-white text-balance sm:text-4xl">
            Have an electrical or mechanical challenge?
          </h2>
          <p className="mt-4 text-lg text-steel-200">
            Let our certified engineers design and deliver the right solution
            for your facility.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/contact">
              <Button variant="accent" size="lg">
                Get a Free Consultation <ArrowRight />
              </Button>
            </Link>
            <a href={`tel:${contact.phoneHref}`}>
              <Button variant="light" size="lg">
                <Phone /> {contact.phone}
              </Button>
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
