import InView from "@/components/motion/InView";
import Outcome from "@/components/organizations/Outcome";
import ProductFrame from "@/components/product/ProductFrame";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import StepList from "@/components/ui/StepList";
import { PAYROLL_CAPABILITIES } from "@/content/organizations";

const FIELDS = [
  ["Pay period", "Monthly"],
  ["Currency", "Local"],
  ["Country", "Configured"],
];

const ROLES = [
  ["PA", "Payroll Associate", "from-secondary to-secondary-dark"],
  ["AP", "Payroll Approver", "from-primary to-violet"],
];

const CALENDARS = ["Regular", "Off-cycle", "Bonus"];

const CHECKS = ["Logical validation", "Variance check"];

function PayGroupMock() {
  return (
    <ProductFrame title="Pay group · Configuration" caption="Replace with authentic pay-group configuration screenshot">
      <InView threshold={0.4} className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="mono text-[0.6rem] uppercase tracking-[0.14em] text-muted">Pay group</p>
            <p className="text-base font-extrabold text-ink">Head office · Monthly</p>
          </div>
          <span className="flex items-center gap-1.5 rounded-full bg-success/15 px-3 py-1 text-xs font-bold text-success">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-success" />
            Active
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {FIELDS.map(([label, value]) => (
            <div key={label} className="rounded-xl border border-line bg-page px-3 py-2">
              <p className="mono text-[0.56rem] uppercase tracking-[0.12em] text-muted">{label}</p>
              <p className="text-sm font-extrabold text-ink">{value}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-2 sm:grid-cols-2">
          {ROLES.map(([initials, role, gradient]) => (
            <div key={role} className="flex items-center gap-2.5 rounded-xl border border-line bg-white px-3 py-2">
              <span className={`grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br ${gradient} text-[0.6rem] font-black text-white`}>
                {initials}
              </span>
              <span className="text-xs font-bold text-ink">{role}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <Icon name="calendar" className="h-4 w-4 text-muted" />
          {CALENDARS.map((calendar, index) => (
            <span
              key={calendar}
              className={`rounded-full px-2.5 py-1 text-[0.7rem] font-bold ${
                index === 0 ? "bg-ink text-white" : "border border-line bg-white text-muted"
              }`}
            >
              {calendar}
            </span>
          ))}
        </div>

        <ul className="grid gap-1.5 rounded-xl bg-page p-2">
          {CHECKS.map((check, index) => (
            <li key={check} className="flex items-center gap-3 rounded-lg bg-white px-3 py-2">
              <Icon name="shield" className="h-4 w-4 text-secondary-dark" />
              <span className="flex-1 text-xs font-bold text-ink">{check}</span>
              <span
                className="relative h-5 w-9 rounded-full bg-line transition-colors duration-500 group-data-[inview=true]/inview:bg-secondary"
                style={{ transitionDelay: `${400 + index * 200}ms` }}
              >
                <span
                  className="absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform duration-500 ease-[var(--ease-spring)] group-data-[inview=true]/inview:translate-x-4"
                  style={{ transitionDelay: `${400 + index * 200}ms` }}
                />
              </span>
            </li>
          ))}
        </ul>
      </InView>
    </ProductFrame>
  );
}

export default function PayrollOpsSection() {
  return (
    <Section tone="white" wide>
      <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <p className="eyebrow">Payroll management</p>
          <h2 className="section-title mt-5">
            Organize payroll around your people, pay groups and responsibilities.
          </h2>
          <p className="section-lead">
            Every organization has its own payroll populations, calendars and
            approval requirements. PaytoRoll’s pay-group model is designed to
            organize employees into groups paid together on a common schedule
            and define how each group’s payroll operation is managed.
          </p>
          <div className="mt-10">
            <PayGroupMock />
          </div>
        </div>
        <StepList steps={PAYROLL_CAPABILITIES} className="lg:mt-0" />
      </div>
      <Outcome>
        A defined payroll structure in which processing responsibilities,
        checks and approvals are organized around the relevant employee
        population.
      </Outcome>
    </Section>
  );
}
