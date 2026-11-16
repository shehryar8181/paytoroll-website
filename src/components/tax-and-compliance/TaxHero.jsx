import ProductFrame from "@/components/product/ProductFrame";
import ButtonLink from "@/components/ui/ButtonLink";
import Icon from "@/components/ui/Icon";
import PageHero from "@/components/ui/PageHero";

const TABS = ["Business", "Taxes", "Rates", "Certificates", "Compliance"];

const COMPONENTS = [
  ["coins", "Income tax", "Formula lines · 6", 92],
  ["shield", "Social insurance", "Formula lines · 4", 74],
  ["layers", "Pension", "Formula lines · 3", 58],
  ["sparkle", "Statutory levy", "Formula lines · 2", 40],
];

export default function TaxHero() {
  return (
    <PageHero
      eyebrow="Tax configuration & compliance"
      title="Configure payroll around the rules of each jurisdiction."
      actions={
        <>
          <ButtonLink href="/request-a-demo">Request a demo</ButtonLink>
          <ButtonLink href="/payroll-cycle" variant="secondary">
            Explore the payroll cycle
          </ButtonLink>
        </>
      }
      visual={
        <div className="relative lg:pl-6">
          <div data-parallax="-24">
            <ProductFrame
              title="Tax regime · Configuration"
              caption="Replace with authentic PaytoRoll tax-regime screenshot"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="mono text-[0.62rem] uppercase tracking-[0.14em] text-muted">Tax regime</p>
                  <p className="text-base font-extrabold text-ink">Jurisdiction rulebook</p>
                </div>
                <span className="rounded-full bg-secondary/15 px-2.5 py-1 text-[0.68rem] font-bold text-secondary-dark">
                  Configurable
                </span>
              </div>

              <div className="mt-4 flex gap-1 rounded-full bg-page p-1">
                {TABS.map((tab, index) => (
                  <span
                    key={tab}
                    className={`min-w-0 flex-1 truncate rounded-full px-2 py-1.5 text-center text-[0.64rem] font-bold ${
                      index === 1 ? "bg-white text-primary shadow-[var(--shadow-sm)]" : "text-muted"
                    }`}
                  >
                    {tab}
                  </span>
                ))}
              </div>

              <ul className="mt-3 grid gap-2">
                {COMPONENTS.map(([icon, label, meta, fill], index) => (
                  <li
                    key={label}
                    className="flex items-center gap-3 rounded-xl border border-line bg-white px-3 py-2.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[var(--shadow-sm)]"
                  >
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                      <Icon name={icon} className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[0.8rem] font-extrabold text-ink">{label}</p>
                      <p className="mono text-[0.6rem] text-muted">{meta}</p>
                    </div>
                    <span className="h-1.5 w-16 overflow-hidden rounded-full bg-ink/5">
                      <span
                        className="block h-full origin-left animate-[bar-grow-x_1.6s_var(--ease-out)_both] rounded-full bg-[image:var(--grad-brand)]"
                        style={{ width: `${fill}%`, animationDelay: `${1.2 + index * 0.15}s` }}
                      />
                    </span>
                  </li>
                ))}
              </ul>
            </ProductFrame>
          </div>

          <div data-parallax="40" className="absolute -left-4 -top-8 hidden md:block lg:-left-8">
            <div className="glass flex w-60 animate-[float-y_6s_ease-in-out_infinite] items-center gap-3 rounded-2xl p-3.5">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                <Icon name="file" className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-extrabold text-ink">Year-end certificate</p>
                <p className="mono text-[0.62rem] text-muted">Generated · Published</p>
              </div>
            </div>
          </div>

          <div data-parallax="64" className="absolute -bottom-14 right-2 hidden md:block lg:-right-10">
            <div className="glass flex animate-[float-y_7s_ease-in-out_infinite_reverse] items-center gap-3 rounded-2xl px-4 py-3">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-secondary/15 text-secondary-dark">
                <Icon name="calendar" className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-extrabold text-ink">Tax filing</p>
                <p className="mono text-[0.62rem] text-muted">Due period · Monthly</p>
              </div>
            </div>
          </div>
        </div>
      }
    >
      <p>
        Payroll requirements differ between countries, employers and employee
        populations. Tax components, social insurance, pension contributions,
        statutory leave and filing obligations all need to be represented
        within the payroll environment.
      </p>
      <p>
        PaytoRoll is designed around configurable tax regimes that organize
        jurisdiction-specific rules, employer information, employee variables,
        formulas, certificates, declarations and compliance obligations.
      </p>
      <p>
        Give your payroll operation a structured place for the rules that apply
        to each configured jurisdiction.
      </p>
    </PageHero>
  );
}
