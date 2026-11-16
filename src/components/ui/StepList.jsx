/**
 * Numbered process steps. Items: { number?, title, body }.
 * layout "timeline" draws a scroll-linked connector; "grid" lays steps out as cards.
 */
export default function StepList({ steps, layout = "timeline", className = "" }) {
  if (layout === "grid") {
    return (
      <ol className={`mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3 ${className}`}>
        {steps.map((step, index) => (
          <li key={step.title} className="surface group relative overflow-hidden p-6 md:p-7">
            <span
              aria-hidden
              className="pointer-events-none absolute -right-2 -top-6 select-none text-[6.5rem] font-black leading-none text-ink/[0.04] transition-colors duration-500 group-hover:text-primary/10"
            >
              {step.number ?? String(index + 1).padStart(2, "0")}
            </span>
            <span className="mono inline-flex h-8 min-w-8 items-center justify-center rounded-full bg-ink px-2.5 text-xs font-semibold text-white transition-colors duration-500 group-hover:bg-primary [.theme-dark_&]:bg-primary">
              {step.number ?? String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-5 text-lg font-extrabold text-ink">{step.title}</h3>
            {step.body ? (
              <p className="mt-2.5 text-[0.93rem] leading-relaxed text-muted">{step.body}</p>
            ) : null}
          </li>
        ))}
      </ol>
    );
  }

  return (
    <div data-draw-trigger className={`relative mt-12 ${className}`}>
      <div
        aria-hidden
        className="absolute bottom-6 left-[1.2rem] top-4 w-0.5 -translate-x-1/2 rounded-full bg-line"
      >
        <div
          data-grow
          className="h-full w-full origin-top rounded-full bg-[linear-gradient(to_bottom,var(--primary),var(--secondary))]"
        />
      </div>
      <ol className="relative grid gap-5">
        {steps.map((step, index) => (
          <li key={step.title} className="group grid grid-cols-[2.5rem_1fr] gap-5 md:gap-7">
            <span className="mono relative z-10 grid h-10 w-10 place-items-center rounded-full border border-line bg-white text-xs font-semibold text-[#341b4d] shadow-[var(--shadow-sm)] transition-all duration-500 group-hover:scale-110 group-hover:border-primary group-hover:bg-primary group-hover:text-white">
              {step.number ?? String(index + 1).padStart(2, "0")}
            </span>
            <div className="surface p-6 md:p-7" data-lift>
              <h3 className="text-lg font-extrabold text-ink">{step.title}</h3>
              {step.body ? (
                <p className="mt-2.5 text-[0.95rem] leading-relaxed text-muted">{step.body}</p>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
