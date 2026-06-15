type Props = {
  index: string;
  label: string;
  right?: string;
};

/** Technical "drawing-sheet" eyebrow used across the dark sections. */
export default function SectionLabel({ index, label, right }: Props) {
  return (
    <div className="flex items-center justify-between gap-4 text-[11px] font-semibold uppercase tracking-[0.25em] text-steel-500">
      <span className="flex items-center gap-3">
        <span aria-hidden className="size-1.5 bg-electric-500" />
        Index {index} · {label}
      </span>
      {right && <span className="hidden shrink-0 sm:block">{right}</span>}
    </div>
  );
}
