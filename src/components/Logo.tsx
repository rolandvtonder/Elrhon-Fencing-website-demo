/**
 * The Elrhon mark, redrawn from the flyer: a run of palisade pales rising left
 * to right, the last one in signal blue, beside the ELRHON / — FENCING —
 * wordmark. `mono` draws everything in currentColor (for the fixed header,
 * which sits over photos with mix-blend-difference).
 */
export function LogoMark({mono = false, className = ''}: {mono?: boolean; className?: string}) {
  const tops = [22, 17, 12, 7, 2];
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden focusable="false">
      {tops.map((t, i) => {
        const x = 3 + i * 9;
        const fill = mono ? 'currentColor' : i === tops.length - 1 ? 'var(--color-blue)' : 'var(--color-navy)';
        return <path key={i} d={`M${x} ${t + 5}L${x + 3} ${t}L${x + 6} ${t + 5}V46H${x}Z`} fill={fill} />;
      })}
    </svg>
  );
}

export function Logo({mono = false, className = ''}: {mono?: boolean; className?: string}) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark mono={mono} className="h-[1.9em] w-[1.9em] shrink-0" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.25em] font-bold tracking-[0.06em]">ELRHON</span>
        <span className="mt-[0.18em] flex items-center gap-[0.35em] font-display text-[0.5em] font-semibold tracking-[0.42em]">
          <span className="h-px w-[0.9em] bg-current" />
          FENCING
          <span className="-ml-[0.3em] h-px w-[0.9em] bg-current" />
        </span>
      </span>
    </span>
  );
}
