import * as React from 'react';
import { cn } from '@/lib/utils';

export function Badge({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-electric-600',
        className
      )}
      {...props}
    >
      <span aria-hidden className="h-px w-7 bg-current opacity-60" />
      {children}
    </span>
  );
}
