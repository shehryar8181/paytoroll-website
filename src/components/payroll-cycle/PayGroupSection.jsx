import ProductFrame from "@/components/product/ProductFrame";
import ButtonLink from "@/components/ui/ButtonLink";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import StepList from "@/components/ui/StepList";
import { PAY_GROUP_ITEMS } from "@/content/payroll-cycle";

const FIELDS = [
  ["Pay group", "UK Salaried"],
  ["Pay period", "Monthly"],
  ["Currency · Country", "GBP · United Kingdom"],
  ["Start date", "01 Jan 2026"],
];

const OWNERS = [
  ["01", "Pre-payroll", "AK"],
  ["02", "Data preparation", "JM"],
  ["03", "Payroll approval", "RS"],
  ["05", "Payment approval", "LT"],
];

const CHECKS = [
  ["Info", "bg-secondary/15 text-secondary-dark"],
  ["Warning", "bg-warning/15 text-[#b7791f]"],
  ["Error", "bg-error/10 text-error"],
];

export default function PayGroupSection() {
  return (
    <Section
      wide
      eyebrow="Pay-group operations"
      title="Define how each payroll population is processed."
      aside={
        <p className="text-base leading-relaxed text-muted">
          A pay group is a group of employees paid together on the same
          schedule. Different employee populations may need different calendars,
          processing responsibilities and validation rules. PaytoRoll’s
          pay-group model is designed to organize these differences.
        </p>
      }
    >
      <div className="mt-14 grid items-start gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <div className="lg:sticky lg:top-28">
          <ProductFrame title="Pay groups · New pay group">
            <div className="grid gap-2 sm:grid-cols-2">
              {FIELDS.map(([label, value]) => (
                <div key={label} className="rounded-xl border border-line bg-white px-3 py-2.5">
                  <p className="mono text-[0.58rem] uppercase tracking-[0.12em] text-muted">{label}</p>
                  <p className="mt-0.5 text-sm font-extrabold text-ink">{value}</p>
                </div>
              ))}
            </div>
            <div className="mt-2 flex items-center justify-between rounded-xl border border-line bg-white px-3 py-2.5">
              <div className="flex items-center gap-2">
                <Icon name="users" className="h-4 w-4 text-primary" />
                <span className="text-sm font-extrabold text-ink">Employees included</span>
              </div>
              <div className="flex -space-x-2" aria-hidden>
                {["bg-primary", "bg-violet", "bg-secondary", "bg-warning"].map((tone) => (
                  <span key={tone} className={`h-6 w-6 rounded-full border-2 border-white ${tone}`} />
                ))}
                <span className="mono grid h-6 place-items-center rounded-full border-2 border-white bg-ink px-1.5 text-[0.55rem] text-white">
                  +244
                </span>
              </div>
            </div>

            <p className="mono mt-4 text-[0.6rem] uppercase tracking-[0.14em] text-muted">Stage owners</p>
            <ul className="mt-2 grid gap-1.5">
              {OWNERS.map(([number, stage, initials]) => (
                <li
                  key={stage}
                  className="group/own flex items-center gap-3 rounded-xl bg-page px-3 py-2 transition-colors hover:bg-primary/5"
                >
                  <span className="mono text-[0.62rem] text-secondary-dark">{number}</span>
                  <span className="flex-1 text-[0.8rem] font-bold text-ink">{stage}</span>
                  <span className="mono grid h-6 w-6 place-items-center rounded-full bg-ink text-[0.55rem] text-white transition-colors group-hover/own:bg-primary">
                    {initials}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              <span className="mono mr-1 text-[0.6rem] uppercase tracking-[0.14em] text-muted">Checks</span>
              {CHECKS.map(([label, tone]) => (
                <span key={label} className={`mono rounded-full px-2 py-0.5 text-[0.6rem] font-semibold ${tone}`}>
                  {label}
                </span>
              ))}
              <span className="mono rounded-full border border-dashed border-line px-2 py-0.5 text-[0.6rem] text-muted">
                AND IF
              </span>
            </div>
          </ProductFrame>
        </div>

        <StepList steps={PAY_GROUP_ITEMS} className="lg:mt-0" />
      </div>

      <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-[1.5rem] border border-primary/15 bg-[linear-gradient(120deg,rgba(163,26,161,0.06),rgba(30,192,185,0.06))] p-6 md:flex-row md:items-center md:p-8">
        <p className="max-w-3xl text-lg font-bold leading-relaxed text-ink">
          The result is a payroll process configured around each employee
          population instead of one generic checklist for every payroll run.
        </p>
        <ButtonLink href="/pay-groups" variant="ghost" className="shrink-0">
          Explore pay groups →
        </ButtonLink>
      </div>
    </Section>
  );
}
