export function EmergingTag({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-block rounded-full border border-white/40 px-2 py-px align-middle text-[11px] font-normal not-italic leading-normal tracking-wide text-muted ${className}`}
    >
      Emerging
    </span>
  );
}
