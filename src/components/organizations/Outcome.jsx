import Icon from "@/components/ui/Icon";

export default function Outcome({ children, label = "Outcome", className = "" }) {
  return (
    <div
      data-reveal
      className={`group relative mt-10 flex flex-col gap-4 overflow-hidden rounded-[1.5rem] border border-primary/15 bg-[linear-gradient(120deg,rgba(163,26,161,0.07),rgba(30,192,185,0.07))] p-6 sm:flex-row sm:items-center sm:gap-6 md:p-7 ${className}`}
    >
      <span className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-primary px-3.5 py-1.5 text-white shadow-[0_8px_20px_-8px_rgba(163,26,161,0.7)] sm:self-auto">
        <Icon name="check" className="h-3.5 w-3.5" strokeWidth={2.6} />
        <span className="mono text-[0.66rem] font-semibold uppercase tracking-[0.14em]">{label}</span>
      </span>
      <p className="text-base font-bold leading-relaxed text-ink md:text-lg">{children}</p>
      <span
        aria-hidden
        className="absolute inset-y-0 left-0 w-1/3 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-1000 ease-[var(--ease-out)] group-hover:translate-x-[400%]"
      />
    </div>
  );
}
