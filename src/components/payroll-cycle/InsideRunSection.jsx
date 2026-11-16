import InView from "@/components/motion/InView";
import ProductFrame from "@/components/product/ProductFrame";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { INSIDE_RUN } from "@/content/payroll-cycle";

const ICONS = ["coins", "chart", "layers", "shield"];

const BREAKDOWN = [
  ["Earnings", "4,850.00", 100, "bg-[image:var(--grad-brand)]"],
  ["Deductions", "−1,212.50", 25, "bg-primary/60"],
  ["Net pay", "3,637.50", 75, "bg-secondary"],
];

const VARIANCE = [
  ["Basic", 62, 64],
  ["Overtime", 30, 46],
  ["Allow.", 40, 38],
  ["Bonus", 0, 22],
  ["Tax", 48, 51],
];

export default function InsideRunSection() {
  return (
    <Section
      tone="dark"
      wide
      eyebrow="Payroll results"
      title="Understand the results behind each payroll period."
      lead="The payroll run is where the information prepared for a period comes together into payroll results and associated outputs. The designed PaytoRoll payroll experience brings several views of the payroll information together."
    >
      <div className="mt-14 grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <InView threshold={0.25}>
          <ProductFrame title="Payroll run · November 2026">
            <div className="grid grid-cols-3 gap-2">
              {[
                ["Headcount", "248"],
                ["Gross pay", "1.18M"],
                ["Net pay", "0.89M"],
              ].map(([label, value]) => (
                <div key={label} className="rounded-xl border border-line bg-page px-3 py-2.5">
                  <p className="mono text-[0.58rem] uppercase tracking-[0.12em] text-muted">{label}</p>
                  <p className="mt-0.5 text-lg font-black tracking-[-0.03em] text-ink">{value}</p>
                </div>
              ))}
            </div>

            <div className="mt-3 rounded-2xl border border-line bg-white p-3.5">
              <div className="flex items-center gap-3">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-violet/10 text-violet">
                  <Icon name="user" className="h-4 w-4" />
                </span>
                <div className="flex-1">
                  <p className="text-sm font-extrabold text-ink">Employee · E-1042</p>
                  <p className="mono text-[0.6rem] text-muted">Gross-to-net expanded</p>
                </div>
                <span className="mono rounded-full bg-warning/15 px-2 py-0.5 text-[0.58rem] font-semibold text-[#b7791f]">
                  2 changes
                </span>
              </div>
              <ul className="mt-3 grid gap-2">
                {BREAKDOWN.map(([label, amount, width, tone], index) => (
                  <li key={label} className="grid grid-cols-[5.5rem_1fr_4.5rem] items-center gap-3">
                    <span className="text-[0.72rem] font-bold text-muted">{label}</span>
                    <span className="h-2 overflow-hidden rounded-full bg-ink/[0.06]">
                      <span
                        className={`block h-full origin-left scale-x-0 rounded-full transition-transform duration-1000 ease-[var(--ease-out)] group-data-[inview=true]/inview:scale-x-100 ${tone}`}
                        style={{ width: `${width}%`, transitionDelay: `${300 + index * 200}ms` }}
                      />
                    </span>
                    <span className="mono text-right text-[0.7rem] font-semibold text-ink">{amount}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-3 rounded-2xl border border-line bg-page p-3.5">
              <div className="flex items-center justify-between">
                <span className="mono text-[0.6rem] uppercase tracking-[0.14em] text-muted">Variance vs previous</span>
                <span className="mono flex gap-3 text-[0.58rem] text-muted">
                  <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-sm bg-ink/20" />Oct</span>
                  <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-sm bg-primary" />Nov</span>
                </span>
              </div>
              <div className="mt-3 grid h-24 grid-cols-5 items-end gap-3">
                {VARIANCE.map(([label, previous, current], index) => (
                  <div key={label} className="flex h-full flex-col justify-end">
                    <div className="flex flex-1 items-end justify-center gap-1">
                      <span
                        className="w-2.5 origin-bottom scale-y-0 rounded-t bg-ink/20 transition-transform duration-700 ease-[var(--ease-out)] group-data-[inview=true]/inview:scale-y-100"
                        style={{ height: `${previous}%`, transitionDelay: `${600 + index * 90}ms` }}
                      />
                      <span
                        className={`w-2.5 origin-bottom scale-y-0 rounded-t transition-transform duration-700 ease-[var(--ease-out)] group-data-[inview=true]/inview:scale-y-100 ${
                          current - previous > 10 ? "bg-warning" : "bg-primary"
                        }`}
                        style={{ height: `${current}%`, transitionDelay: `${680 + index * 90}ms` }}
                      />
                    </div>
                    <span className="mono mt-1.5 text-center text-[0.55rem] text-muted">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </ProductFrame>
        </InView>

        <div>
          <ul className="grid gap-3">
            {INSIDE_RUN.map((item, index) => (
              <li key={item.title} className="surface group flex gap-4 p-5 md:p-6">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/[0.06] text-[#6fe3dd] transition-all duration-500 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                  <Icon name={ICONS[index]} className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-lg font-extrabold text-ink">{item.title}</h3>
                  <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted">{item.body}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-6 border-l-2 border-secondary pl-5 text-[0.95rem] leading-relaxed text-muted">
            Together, these views are designed to support a more detailed review
            of the payroll period rather than treating the result as one final
            number.
          </p>
        </div>
      </div>
    </Section>
  );
}
