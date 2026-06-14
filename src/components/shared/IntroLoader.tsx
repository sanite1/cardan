import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { assets, company } from '@/data/content';

/**
 * Branded splash shown once per browser session on first load. Fades out after
 * a short beat and locks scroll while visible. Removal is driven by timers (not
 * by the fade animation completing) so it can never trap the user behind the
 * overlay, and it goes pointer-transparent the moment it starts leaving.
 */
export default function IntroLoader() {
  const [show, setShow] = useState(() => {
    if (typeof sessionStorage === 'undefined') return false;
    return !sessionStorage.getItem('cardan-intro-seen');
  });
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (!show) return;
    sessionStorage.setItem('cardan-intro-seen', '1');
    document.body.style.overflow = 'hidden';
    const tLeave = setTimeout(() => setLeaving(true), 1300);
    const tGone = setTimeout(() => {
      document.body.style.overflow = '';
      setShow(false);
    }, 1950);
    return () => {
      clearTimeout(tLeave);
      clearTimeout(tGone);
      document.body.style.overflow = '';
    };
  }, [show]);

  if (!show) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-navy-950 transition-opacity duration-700 ease-in-out ${
        leaving ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="bg-grid absolute inset-0 opacity-20" />
      <div className="absolute left-1/2 top-1/2 size-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-electric-500/20 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 12, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="relative z-10 flex flex-col items-center"
      >
        <img
          src={assets.footerLogo}
          alt={company.name}
          className="h-16 w-auto"
          onError={(e) => {
            e.currentTarget.src = assets.logo;
          }}
        />
        <div className="mt-6 h-0.5 w-40 overflow-hidden rounded-full bg-white/10">
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ duration: 1.1, ease: 'easeInOut' }}
            className="h-full w-full bg-gradient-to-r from-transparent via-electric-400 to-transparent"
          />
        </div>
        <p className="mt-5 text-xs font-semibold uppercase tracking-[0.3em] text-steel-400">
          {company.abbr} · Engineering Excellence
        </p>
      </motion.div>
    </div>
  );
}
