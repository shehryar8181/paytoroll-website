import InView from "@/components/motion/InView";
import Section from "@/components/ui/Section";
import { VARIABLE_ITEMS } from "@/content/tax-and-compliance";

const TOKENS = {
  entity: "bg-secondary/15 text-[#c45bc2] ring-secondary/30",
  employee: "bg-primary/20 text-[#c45bc2] ring-primary/40",
  table: "bg-violet/25 text-[#e8b6e6] ring-violet/40",
  result: "bg-white/10 text-white ring-white/15",
};

const LINES = [
  [["result", "taxable_pay"], "=", ["employee", "gross_pay"], "−", ["entity", "relief_limit"]],
  [["result", "band_amount"], "=", "rate(", ["table", "tax_slabs"], ",", ["result", "taxable_pay"], ")"],
  [["result", "component_due"], "=", ["result", "band_amount"], "×", ["entity", "period_factor"]],
];

const LEGEND = [
  ["entity", "Entity variable"],
  ["employee", "Employee variable"],
  ["table", "Rate table"],
];

const ITEM_DOTS = ["bg-secondary", "bg-primary", "bg-white", "bg-violet"];

export default function VariablesSection() {
  return (
    <Section
      tone="dark"
      wide
      eyebrow="Configurable calculation structures"
      title="Organize the information and formulas behind payroll rules."
      lead="Payroll calculations can depend on different information at employer and employee level. PaytoRoll’s regime model provides structures for maintaining the variables and formulas associated with tax components and local rules."
    >
      <div className="mt-14 grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        <InView
          threshold={0.35}
          data-reveal="scale"
          aria-hidden
          className="relative rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-2"
        >
          <div className="flex items-center justify-between gap-4 px-5 py-4">
            <div>
              <p className="mono text-[0.62rem] uppercase tracking-[0.14em] text-white/45">Formula lines</p>
              <p className="text-lg font-extrabold text-white">Income tax component</p>
            </div>
            <span className="mono rounded-full bg-white/[0.06] px-3 py-1 text-[0.66rem] text-white/60">3 lines</span>
          </div>
          <div className="rounded-[1.35rem] bg-night/70 p-4 md:p-5">
            <ol className="grid gap-2">
              {LINES.map((line, row) => (
                <li
                  key={row}
                  className="flex translate-y-3 items-center gap-3 rounded-xl px-2 py-2.5 opacity-0 transition-all duration-700 ease-[var(--ease-out)] hover:bg-white/[0.04] group-data-[inview=true]/inview:translate-y-0 group-data-[inview=true]/inview:opacity-100"
                  style={{ transitionDelay: `${250 + row * 220}ms` }}
                >
                  <span className="mono w-5 shrink-0 text-right text-[0.66rem] text-white/30">{row + 1}</span>
                  <span className="mono flex flex-wrap items-center gap-1.5 text-[0.72rem] text-white/55 md:text-[0.78rem]">
                    {line.map((part, index) =>
                      Array.isArray(part) ? (
                        <span key={index} className={`rounded-md px-1.5 py-0.5 ring-1 ${TOKENS[part[0]]}`}>
                          {part[1]}
                        </span>
                      ) : (
                        <span key={index}>{part}</span>
                      ),
                    )}
                    {row === LINES.length - 1 ? (
                      <span className="ml-0.5 h-4 w-0.5 animate-pulse bg-[#c45bc2]" />
                    ) : null}
                  </span>
                </li>
              ))}
            </ol>
            <div className="mt-4 flex flex-wrap gap-2 border-t border-white/10 pt-4">
              {LEGEND.map(([kind, label]) => (
                <span key={kind} className={`mono rounded-full px-2.5 py-1 text-[0.62rem] ring-1 ${TOKENS[kind]}`}>
                  {label}
                </span>
              ))}
            </div>
          </div>
        </InView>

        <ul className="grid gap-3">
          {VARIABLE_ITEMS.map((item, index) => (
            <li key={item.title} className="surface group flex gap-4 p-5 md:p-6" data-lift>
              <span className="mt-2 flex h-2.5 w-2.5 shrink-0 items-center justify-center">
                <span
                  className={`h-2.5 w-2.5 rounded-full transition-transform duration-500 ease-[var(--ease-spring)] group-hover:scale-150 ${ITEM_DOTS[index]}`}
                />
              </span>
              <div>
                <h3 className="text-lg font-extrabold text-ink">{item.title}</h3>
                <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted">{item.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-12 max-w-3xl text-[0.95rem] leading-relaxed text-muted">
        The purpose is to provide a configurable structure for representing
        jurisdictional payroll rules within the platform.
      </p>
    </Section>
  );
}
