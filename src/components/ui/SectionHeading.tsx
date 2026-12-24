interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
}

/**
 * Header bagian yang konsisten di seluruh halaman dengan nomor indeks monospace.
 */
export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mb-12 max-w-2xl">
      <div className="mb-3 inline-flex items-center gap-2.5">
        <span className="font-mono text-xs font-medium tracking-widest text-emerald-400">
          {index}
        </span>
        <span className="h-px w-6 bg-emerald-500/40" aria-hidden="true" />
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-slate-400">
          {eyebrow}
        </span>
      </div>
      <h2 className="font-display text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-base leading-relaxed text-slate-400 sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
