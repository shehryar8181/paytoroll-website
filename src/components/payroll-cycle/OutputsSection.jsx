import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { OUTPUTS } from "@/content/payroll-cycle";

const ICONS = ["chart", "card", "file", "coins", "layers", "clock"];

const PACK = [
  ["Payroll register", "PDF", "bg-primary/10 text-primary"],
  ["Gross-to-net summary", "XLSX", "bg-secondary/15 text-secondary-dark"],
  ["Cost-centre analysis", "XLSX", "bg-violet/10 text-violet"],
  ["Headcount movements", "PDF", "bg-warning/15 text-[#b7791f]"],
];

export default function OutputsSection() {
  const [featured, ...rest] = OUTPUTS;

  return (
    <Section
      tone="tint"
      wide
      eyebrow="Reports and payroll documents"
      title="Bring the outputs of payroll into the same process."
      lead="Payroll processing produces information for different users and purposes. PaytoRoll’s designed payroll cycle brings together the main outputs associated with the payroll operation."
    >
      <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <article className="surface group relative overflow-hidden p-7 md:col-span-2 md:p-9 lg:row-span-2">
          <div aria-hidden className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/[0.07]" />
          <div className="relative grid h-full gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[linear-gradient(135deg,var(--primary),var(--violet))] text-white transition-transform duration-500 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:scale-110">
                <Icon name={ICONS[0]} />
              </span>
              <h3 className="mt-6 text-2xl font-extrabold text-ink">{featured.title}</h3>
              <p className="mt-3 text-base leading-relaxed text-muted">{featured.body}</p>
            </div>
            <div aria-hidden className="relative">
              <div className="absolute inset-x-6 -top-3 h-full rounded-2xl border border-line bg-white/60" />
              <div className="absolute inset-x-3 -top-1.5 h-full rounded-2xl border border-line bg-white/80" />
              <div className="relative rounded-2xl border border-line bg-white p-4 shadow-[var(--shadow-md)]">
                <div className="flex items-center justify-between">
                  <span className="mono text-[0.6rem] uppercase tracking-[0.14em] text-muted">Report pack · Nov</span>
                  <span className="mono rounded-full bg-success/15 px-2 py-0.5 text-[0.58rem] font-semibold text-success">Ready</span>
                </div>
                <ul className="mt-3 grid gap-1.5">
                  {PACK.map(([name, format, tone]) => (
                    <li
                      key={name}
                      className="group/doc flex items-center gap-2.5 rounded-xl bg-page px-2.5 py-2 transition-all duration-300 hover:translate-x-1 hover:bg-primary/5"
                    >
                      <span className={`mono grid h-7 w-10 place-items-center rounded-lg text-[0.55rem] font-semibold ${tone}`}>
                        {format}
                      </span>
                      <span className="flex-1 text-[0.75rem] font-bold text-ink">{name}</span>
                      <Icon name="arrowUp" className="h-3.5 w-3.5 rotate-180 text-muted transition-colors group-hover/doc:text-primary" />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </article>

        {rest.map((item, index) => (
          <article key={item.title} className="surface group flex flex-col p-6 md:p-7">
            <div className="flex items-center justify-between">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-[linear-gradient(135deg,var(--primary-soft),var(--secondary-soft))] text-primary transition-all duration-500 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                <Icon name={ICONS[index + 1]} className="h-5 w-5" />
              </span>
              <span className="mono text-xs text-muted/60 transition-colors group-hover:text-primary">
                {String(index + 2).padStart(2, "0")}
              </span>
            </div>
            <h3 className="mt-6 text-lg font-extrabold text-ink">{item.title}</h3>
            <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{item.body}</p>
          </article>
        ))}
      </div>

      <p className="mt-8 flex max-w-3xl items-start gap-3 text-[0.95rem] leading-relaxed text-muted">
        <Icon name="settings" className="mt-0.5 h-5 w-5 shrink-0 text-secondary-dark" />
        The broader reporting setup also provides organization-level report
        definitions, payslip templates and KPI definitions.
      </p>
    </Section>
  );
}
