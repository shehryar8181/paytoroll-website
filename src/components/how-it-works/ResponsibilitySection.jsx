import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import {
  PAYMENT_PROCESS,
  RESPONSIBILITY_AREAS,
} from "@/content/how-it-works";

const AREA_THEMES = [
  ["settings", "bg-secondary/15 text-secondary-dark"],
  ["check", "bg-primary/10 text-primary"],
  ["shield", "bg-violet/10 text-violet"],
  ["coins", "bg-success/15 text-[#0b8a62]"],
];

const PAYMENT_ICONS = ["file", "check", "shield", "upload", "chart", "sparkle"];

export default function ResponsibilitySection() {
  return (
    <Section
      wide
      eyebrow="Clear responsibilities"
      title="Processing and approval are not the same thing."
      lead="A well-organized payroll operation separates the people who prepare and process payroll from the people authorized to approve payroll results and payment instructions."
      aside={
        <p className="border-l-2 border-primary pl-5 text-base leading-relaxed text-muted">
          PaytoRoll supports distinct responsibilities so that processing, payroll
          approval and payment authorization are not treated as one decision.
        </p>
      }
    >
      <ol className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {RESPONSIBILITY_AREAS.map((item, index) => {
          const [icon, tone] = AREA_THEMES[index];
          return (
            <li key={item.title} className="relative">
              <article className="surface group flex h-full flex-col p-6 md:p-7">
                <div className="flex items-center justify-between">
                  <span
                    className={`grid h-11 w-11 place-items-center rounded-xl transition-transform duration-500 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:scale-110 ${tone}`}
                  >
                    <Icon name={icon} className="h-5 w-5" strokeWidth={2} />
                  </span>
                  <span className="mono text-xs text-muted/60">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-6 text-lg font-extrabold text-ink">{item.title}</h3>
                <p className="mt-2.5 text-[0.95rem] leading-relaxed text-muted">{item.body}</p>
              </article>
              {index < RESPONSIBILITY_AREAS.length - 1 ? (
                <span
                  aria-hidden
                  className="absolute -right-[1.15rem] top-1/2 z-10 hidden h-8 w-8 -translate-y-1/2 place-items-center rounded-full border border-line bg-white text-primary shadow-[var(--shadow-sm)] xl:grid"
                >
                  <Icon name="arrow" className="h-3.5 w-3.5" strokeWidth={2.4} />
                </span>
              ) : null}
            </li>
          );
        })}
      </ol>

      <div className="surface mt-14 overflow-hidden p-6 md:p-10">
        <div aria-hidden className="bg-dots mask-radial pointer-events-none absolute inset-0 opacity-40" />
        <div className="relative flex flex-wrap items-center justify-between gap-4">
          <h3 className="text-xl font-extrabold text-ink md:text-2xl">Payment process</h3>
          <span aria-hidden className="mono inline-flex items-center gap-2 rounded-full bg-secondary/15 px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-secondary-dark">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-secondary" />
            Tracked
          </span>
        </div>

        <div data-draw-trigger className="relative mt-10">
          <div
            aria-hidden
            className="absolute left-[8%] right-[8%] top-5 hidden h-0.5 rounded-full bg-line xl:block"
          >
            <div
              data-grow="x"
              className="h-full w-full origin-left rounded-full bg-[linear-gradient(to_right,var(--primary),var(--violet),var(--secondary))]"
            />
          </div>
          <ol className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 xl:gap-4">
            {PAYMENT_PROCESS.map((step, index) => (
              <li key={step.number} className="group flex gap-4 xl:flex-col xl:items-center xl:text-center">
                <span className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line bg-white text-primary shadow-[var(--shadow-sm)] transition-all duration-500 ease-[var(--ease-spring)] group-hover:scale-110 group-hover:border-primary group-hover:bg-primary group-hover:text-white">
                  <Icon name={PAYMENT_ICONS[index]} className="h-4 w-4" />
                </span>
                <div>
                  <p className="mono text-[0.68rem] font-semibold text-secondary-dark">
                    {step.number.padStart(2, "0")}
                  </p>
                  <h4 className="mt-1 text-base font-extrabold text-ink">{step.title}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <p className="relative mt-10 flex items-start gap-3 rounded-2xl border border-primary/15 bg-[linear-gradient(120deg,rgba(163,26,161,0.07),rgba(30,192,185,0.07))] p-5 text-[0.95rem] font-bold leading-relaxed text-ink md:p-6 md:text-base">
          <Icon name="lock" className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
          Your organization retains control of its funding, bank mandate and
          payment approval.
        </p>
      </div>
    </Section>
  );
}
