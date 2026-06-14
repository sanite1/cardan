import { useRef, type ReactNode, type MouseEvent } from 'react';

type TiltCardProps = {
  children: ReactNode;
  className?: string;
  /** Maximum tilt in degrees. */
  max?: number;
};

/**
 * Wraps content in a card that tilts toward the cursor in 3D and exposes
 * `--glare-x/y/o` CSS variables (inherited by descendants) so a child can
 * render a cursor-following highlight. Pointer-based only — touch devices get
 * the static card.
 */
export default function TiltCard({
  children,
  className = '',
  max = 7,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  function handleMove(e: MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = ((0.5 - py) * max * 2).toFixed(2);
    const ry = ((px - 0.5) * max * 2).toFixed(2);
    el.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    el.style.setProperty('--glare-x', `${(px * 100).toFixed(1)}%`);
    el.style.setProperty('--glare-y', `${(py * 100).toFixed(1)}%`);
    el.style.setProperty('--glare-o', '1');
  }

  function reset() {
    const el = ref.current;
    if (!el) return;
    el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
    el.style.setProperty('--glare-o', '0');
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ transition: 'transform 0.25s ease-out' }}
      className={className}
    >
      {children}
    </div>
  );
}
