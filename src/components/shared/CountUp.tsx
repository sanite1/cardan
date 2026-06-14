import { useEffect, useRef, useState } from 'react';
import { animate, useInView } from 'framer-motion';

type CountUpProps = {
  value: string;
  duration?: number;
};

/**
 * Animates the numeric portion of a stat string (e.g. "15+", "100%", "24/7")
 * counting up from zero when it scrolls into view. Any non-numeric prefix or
 * suffix is preserved.
 */
export default function CountUp({ value, duration = 1.8 }: CountUpProps) {
  const match = value.match(/^(\D*)([\d.,]+)(.*)$/);
  const prefix = match?.[1] ?? '';
  const numStr = match?.[2] ?? '';
  const suffix = match?.[3] ?? '';
  const target = parseFloat(numStr.replace(/,/g, '')) || 0;
  const decimals = numStr.includes('.')
    ? (numStr.split('.')[1]?.length ?? 0)
    : 0;

  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, target, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(v),
    });
    return () => controls.stop();
  }, [inView, target, duration]);

  if (!match || numStr === '') {
    return <span ref={ref}>{value}</span>;
  }

  return (
    <span ref={ref}>
      {prefix}
      {display.toLocaleString(undefined, {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}
      {suffix}
    </span>
  );
}
