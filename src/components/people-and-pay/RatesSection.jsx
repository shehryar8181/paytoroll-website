import InView from "@/components/motion/InView";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { RATE_ITEMS } from "@/content/people-and-pay";

const ICONS = ["coins", "layers", "building"];

const QUARTERS = ["Q1", "Q2", "Q3", "Q4"];

const RATES = [
  { name: "Hourly rate", type: "Base", value: "32.50", start: 0, span: 50, tone: "bg-ink/25" },
  { name: "Hourly rate", type: "Base", value: "34.00", start: 50, span: 50, tone: "bg-primary" },
  { name: "Sales incentive", type: "Incentive", value: "4%", start: 25, span: 50, tone: "bg-violet" },
  { name: "Shift premium", type: "Premium", value: "2.75", start: 10, span: 90, tone: "bg-secondary" },
];

export default function RatesSection() {
  return (
    <Section
      tone="white"
      wide
      eyebrow="Compensation structure"
      title="Organize employee pay rates with effective dates."
      lead="Compensation information needs to reflect the rates and arrangements associated with an employee. PaytoRoll’s Compensation area includes structures for maintaining employee rates and the definitions used by those rates."
    >
      <div className="mt-14 grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <ol className="grid gap-3">
            {RATE_ITEMS.map((item, index) => (
              <li key={item.title} className="card-soft group flex gap-5 p-5 transition-colors duration-500 hover:bg-white md:p-6">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[linear-gradient(135deg,var(--primary-soft),var(--secondary-soft))] text-primary transition-all duration-500 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                  <Icon name={ICONS[index]} className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-lg font-extrabold text-ink">{item.title}</h3>
                  <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted">{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-[0.95rem] leading-relaxed text-muted">
            This provides a defined structure for the rates and pay elements
            associated with employee compensation.
          </p>
        </div>

        <InView threshold={0.3} data-reveal="scale">
          <div className="shot-frame p-5 md:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="mono text-[0.6rem] uppercase tracking-[0.14em] text-muted">E-1042 · Compensation rates</p>
                <p className="text-base font-extrabold text-ink">2026 rate timeline</p>
              </div>
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary/10 text-primary">
                <Icon name="calendar" className="h-4 w-4" />
              </span>
            </div>

            <div className="mt-5 grid grid-cols-[7.5rem_1fr] gap-x-3">
              <span />
              <div className="mono grid grid-cols-4 text-[0.56rem] text-muted">
                {QUARTERS.map((quarter) => (
                  <span key={quarter} className="border-l border-line pl-1.5">
                    {quarter}
                  </span>
                ))}
              </div>
            </div>
            <ul className="mt-2 grid gap-2.5">
              {RATES.map((rate, index) => (
                <li key={`${rate.name}-${rate.value}`} className="grid grid-cols-[7.5rem_1fr] items-center gap-x-3">
                  <div className="min-w-0">
                    <p className="truncate text-[0.75rem] font-bold text-ink">{rate.name}</p>
                    <p className="mono text-[0.55rem] text-muted">{rate.type}</p>
                  </div>
                  <div className="relative h-7 rounded-lg bg-page">
                    <span
                      className={`absolute inset-y-1 flex origin-left scale-x-0 items-center rounded-md px-2 transition-transform duration-1000 ease-[var(--ease-out)] group-data-[inview=true]/inview:scale-x-100 ${rate.tone}`}
                      style={{ left: `${rate.start}%`, width: `${rate.span}%`, transitionDelay: `${300 + index * 180}ms` }}
                    >
                      <span className="mono text-[0.6rem] font-semibold text-white">{rate.value}</span>
                    </span>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-5 grid grid-cols-2 gap-2">
              <div className="rounded-xl border border-line bg-white px-3 py-2">
                <p className="mono text-[0.55rem] uppercase tracking-[0.12em] text-muted">Effective date</p>
                <p className="text-[0.8rem] font-extrabold text-ink">01 Jul 2026</p>
              </div>
              <div className="rounded-xl border border-dashed border-line bg-white px-3 py-2">
                <p className="mono text-[0.55rem] uppercase tracking-[0.12em] text-muted">Until date</p>
                <p className="text-[0.8rem] font-extrabold text-muted">Open-ended</p>
              </div>
            </div>
          </div>
        </InView>
      </div>
    </Section>
  );
}
