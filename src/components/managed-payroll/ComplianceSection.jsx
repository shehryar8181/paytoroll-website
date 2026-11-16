import InView from "@/components/motion/InView";
import FeatureGrid from "@/components/managed-payroll/FeatureGrid";
import ProductFrame from "@/components/product/ProductFrame";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { COMPLIANCE_ITEMS } from "@/content/managed-payroll";

const OBLIGATIONS = [
  ["Tax remittance", "Monthly", "Filed", "bg-success/15 text-success"],
  ["Pension contribution", "Monthly", "Filed", "bg-success/15 text-success"],
  ["Statutory levy", "Quarterly", "Due", "bg-warning/15 text-[#b7791f]"],
  ["Year-end certificates", "Annual", "Tracked", "bg-violet/10 text-violet"],
];

const DAYS = Array.from({ length: 28 }, (_, index) => index + 1);
const DUE = [10, 15, 28];

function ComplianceMock() {
  return (
    <ProductFrame title="Compliance · Filing obligations" caption="Replace with authentic compliance calendar screenshot">
      <InView threshold={0.4}>
        <div className="grid grid-cols-7 gap-1">
          {DAYS.map((day) => {
            const due = DUE.includes(day);
            return (
              <span
                key={day}
                className={`mono grid aspect-square place-items-center rounded-md text-[0.6rem] ${
                  due ? "bg-primary font-bold text-white" : "bg-page text-muted"
                }`}
              >
                {day}
              </span>
            );
          })}
        </div>
        <ul className="mt-3 grid gap-1.5">
          {OBLIGATIONS.map(([name, period, status, tone], index) => (
            <li key={name} className="flex items-center gap-3 rounded-xl border border-line bg-white px-3 py-2.5">
              <Icon name="calendar" className="h-4 w-4 text-muted" />
              <span className="flex-1 text-xs font-bold text-ink">{name}</span>
              <span className="mono hidden text-[0.6rem] text-muted sm:inline">{period}</span>
              <span
                className={`scale-75 rounded-full px-2.5 py-0.5 text-[0.66rem] font-bold opacity-0 transition-all duration-500 ease-[var(--ease-spring)] group-data-[inview=true]/inview:scale-100 group-data-[inview=true]/inview:opacity-100 ${tone}`}
                style={{ transitionDelay: `${300 + index * 200}ms` }}
              >
                {status}
              </span>
            </li>
          ))}
        </ul>
      </InView>
    </ProductFrame>
  );
}

export default function ComplianceSection() {
  return (
    <Section
      wide
      eyebrow="Filing and compliance coordination"
      title="Keep filing obligations visible throughout the payroll cycle."
      lead="Payroll obligations do not end when salaries are processed. Organizations also need to prepare statutory information, meet relevant due dates and maintain records of filing activity. PaytoRoll’s managed payroll operating model includes the preparation and coordination of statutory outputs and filing activities."
    >
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
        <div className="lg:sticky lg:top-32 lg:mt-12 lg:self-start">
          <ComplianceMock />
        </div>
        <div>
          <FeatureGrid items={COMPLIANCE_ITEMS} cols="2" />
          <p className="mt-6 flex items-start gap-2.5 text-sm leading-relaxed text-muted">
            <span className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-secondary" />
            The actual filing responsibility, local partner involvement and
            submission arrangement are established for each jurisdiction and
            engagement.
          </p>
        </div>
      </div>
    </Section>
  );
}
