import ProductFrame from "@/components/product/ProductFrame";
import ButtonLink from "@/components/ui/ButtonLink";
import Icon from "@/components/ui/Icon";
import PageHero from "@/components/ui/PageHero";

const BARS = [
  ["Ops", 82],
  ["Sales", 64],
  ["Tech", 96],
  ["HR", 38],
  ["Finance", 52],
];

const TREE = [
  ["5000", "Payroll expenses", 0],
  ["5100", "Salaries and wages", 1],
  ["5110", "Basic pay", 2],
  ["5200", "Employer contributions", 1],
];

export default function FinanceHero() {
  return (
    <PageHero
      eyebrow="Finance and payroll reporting"
      title="Connect payroll information with your financial structure."
      actions={
        <>
          <ButtonLink href="/request-a-demo">Request a demo</ButtonLink>
          <ButtonLink href="/platform" variant="secondary">
            Explore the PaytoRoll platform
          </ButtonLink>
        </>
      }
      visual={
        <div className="relative lg:pl-6">
          <div data-parallax="-24">
            <ProductFrame
              title="Organization · Finance & reporting"
              caption="Replace with authentic PaytoRoll reporting screenshot"
            >
              <div className="flex items-end justify-between gap-3">
                <div>
                  <p className="mono text-[0.62rem] uppercase tracking-[0.14em] text-muted">Payroll cost by department</p>
                  <p className="text-2xl font-black tracking-tight text-ink">412,860</p>
                </div>
                <span className="rounded-full bg-success/12 px-2.5 py-1 text-[0.66rem] font-bold text-success">Period 06</span>
              </div>

              <div className="mt-4 flex h-32 items-end gap-3 rounded-xl bg-page px-4 pb-3 pt-4">
                {BARS.map(([label, height], index) => (
                  <div key={label} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
                    <span
                      className={`w-full origin-bottom animate-[bar-rise_1.2s_var(--ease-out)_both] rounded-t-md ${
                        index === 2 ? "bg-[image:var(--grad-brand)]" : "bg-primary/25"
                      }`}
                      style={{ height: `${height}%`, animationDelay: `${1.1 + index * 0.1}s` }}
                    />
                    <span className="mono text-[0.56rem] text-muted">{label}</span>
                  </div>
                ))}
              </div>

              <div className="mt-3 rounded-xl border border-line p-2">
                {TREE.map(([code, name, depth]) => (
                  <div
                    key={code}
                    className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-[0.72rem] transition-colors hover:bg-page"
                    style={{ paddingLeft: `${0.5 + depth * 1.1}rem` }}
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${depth === 0 ? "bg-primary" : depth === 1 ? "bg-violet" : "bg-secondary"}`} />
                    <span className="mono text-muted">{code}</span>
                    <span className="font-bold text-ink">{name}</span>
                  </div>
                ))}
              </div>
            </ProductFrame>
          </div>

          <div data-parallax="40" className="absolute -left-4 -top-8 hidden md:block lg:-left-8">
            <div className="glass flex w-56 animate-[float-y_6s_ease-in-out_infinite] items-center gap-3 rounded-2xl p-3.5">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                <Icon name="layers" className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-extrabold text-ink">Cost centre · CC-104</p>
                <p className="mono text-[0.62rem] text-muted">Reporting segment</p>
              </div>
            </div>
          </div>

          <div data-parallax="64" className="absolute -bottom-14 right-2 hidden md:block lg:-right-10">
            <div className="glass flex animate-[float-y_7s_ease-in-out_infinite_reverse] items-center gap-3 rounded-2xl px-4 py-3">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-success/15 text-success">
                <Icon name="check" className="h-4 w-4" strokeWidth={2.6} />
              </span>
              <div>
                <p className="text-xs font-extrabold text-ink">Payroll results mapped</p>
                <p className="mono text-[0.62rem] text-muted">General ledger</p>
              </div>
            </div>
          </div>
        </div>
      }
    >
      <p>
        Payroll generates information that matters beyond salary payments.
        Finance teams need to understand how payroll costs are organized, how
        they relate to business units and how the resulting information is
        presented.
      </p>
      <p>
        PaytoRoll provides configurable accounting structures, reporting
        segments, employee groups, report definitions, payslip templates and
        KPI definitions within the organization workspace.
      </p>
      <p>
        Bring payroll and financial reporting structures into the same
        operating environment.
      </p>
    </PageHero>
  );
}
