import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { LOCAL_RULE_ITEMS } from "@/content/tax-and-compliance";

const VISUALS = [
  {
    icon: "clock",
    accent: "bg-primary",
    rows: [
      ["Maternity leave", "Variables · 4", "Formula lines · 3"],
      ["Sick leave", "Variables · 3", "Formula lines · 2"],
    ],
  },
  {
    icon: "globe",
    accent: "bg-secondary",
    rows: [
      ["Regional rule A", "Variables · 2", "Formula lines · 2"],
      ["Regional rule B", "Variables · 3", "Formula lines · 1"],
      ["Local levy", "Variables · 1", "Formula lines · 1"],
    ],
  },
];

export default function LocalRulesSection() {
  return (
    <Section
      tone="dark"
      wide
      eyebrow="Local payroll requirements"
      title="Represent rules beyond standard tax components."
      lead="Not every jurisdictional payroll requirement belongs to an income-tax or social-insurance component. PaytoRoll’s regime model also includes structures for statutory leave and local rules."
    >
      <div className="mt-14 grid gap-4 lg:grid-cols-2">
        {LOCAL_RULE_ITEMS.map((item, index) => {
          const visual = VISUALS[index];
          return (
            <article key={item.title} className="surface group overflow-hidden p-7 md:p-9">
              <div className="flex items-start justify-between gap-4">
                <span className={`grid h-12 w-12 place-items-center rounded-2xl text-white transition-transform duration-500 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:scale-110 ${visual.accent}`}>
                  <Icon name={visual.icon} />
                </span>
                <span className="mono text-xs text-white/40">{String(index + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="mt-6 text-2xl font-extrabold text-ink">{item.title}</h3>
              <p className="mt-3 max-w-lg text-[0.95rem] leading-relaxed text-muted">{item.body}</p>

              <ul aria-hidden className="mt-7 grid gap-2 rounded-[1.25rem] bg-night/60 p-2.5">
                {visual.rows.map(([name, variables, formulas]) => (
                  <li
                    key={name}
                    className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-xl px-3 py-2.5 transition-colors duration-300 hover:bg-white/[0.05]"
                  >
                    <span className={`h-2 w-2 rounded-full ${visual.accent}`} />
                    <span className="flex-1 text-sm font-bold text-white/85">{name}</span>
                    <span className="mono rounded-md bg-white/[0.06] px-2 py-0.5 text-[0.6rem] text-white/60">{variables}</span>
                    <span className="mono rounded-md bg-white/[0.06] px-2 py-0.5 text-[0.6rem] text-white/60">{formulas}</span>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
      <p className="mt-10 max-w-3xl text-[0.95rem] leading-relaxed text-muted">
        This allows the regime to represent requirements that differ by local area
        or employment circumstances.
      </p>
    </Section>
  );
}
