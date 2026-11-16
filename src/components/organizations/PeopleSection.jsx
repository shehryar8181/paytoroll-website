import InView from "@/components/motion/InView";
import CapabilityList from "@/components/organizations/CapabilityList";
import Outcome from "@/components/organizations/Outcome";
import ProductFrame from "@/components/product/ProductFrame";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { PEOPLE_CAPABILITIES } from "@/content/organizations";

const ICONS = ["users", "plus", "user", "layers", "file", "arrowUp"];

const ONBOARDING = [
  ["Personal information", "user"],
  ["Work location and worker type", "globe"],
  ["Job role", "building"],
  ["Compensation", "coins"],
];

function OnboardingMock() {
  return (
    <ProductFrame title="Organization Portal · People" caption="Replace with authentic employee onboarding screenshot">
      <InView threshold={0.4}>
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="mono text-[0.6rem] uppercase tracking-[0.14em] text-muted">New employee</p>
            <p className="text-base font-extrabold text-ink">Onboarding</p>
          </div>
          <span className="rounded-full bg-warning/15 px-3 py-1 text-xs font-bold text-[#b7791f]">Draft saved</span>
        </div>

        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-page">
          <span className="block h-full w-full origin-left scale-x-0 rounded-full bg-[image:var(--grad-brand)] transition-transform duration-[1800ms] ease-[var(--ease-out)] group-data-[inview=true]/inview:scale-x-100" />
        </div>

        <ol className="mt-4 grid gap-2">
          {ONBOARDING.map(([label, icon], index) => (
            <li
              key={label}
              className="flex items-center gap-3 rounded-2xl border border-line bg-white px-3 py-2.5"
            >
              <span
                className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-page text-muted transition-colors duration-500 group-data-[inview=true]/inview:bg-primary group-data-[inview=true]/inview:text-white"
                style={{ transitionDelay: `${300 + index * 380}ms` }}
              >
                <Icon name={icon} className="h-3.5 w-3.5" />
              </span>
              <span className="flex-1 text-sm font-bold text-ink">{label}</span>
              <span
                className="mono text-[0.62rem] uppercase tracking-[0.12em] text-muted/60 transition-colors duration-500 group-data-[inview=true]/inview:text-success"
                style={{ transitionDelay: `${300 + index * 380}ms` }}
              >
                Step {index + 1}
              </span>
            </li>
          ))}
        </ol>
      </InView>
    </ProductFrame>
  );
}

export default function PeopleSection() {
  return (
    <Section
      tone="white"
      wide
      eyebrow="People and employment information"
      title="Keep employee information organized throughout the employment journey."
      lead="Payroll depends on accurate employee information. HR teams need more than a spreadsheet of names and salaries. They need records that reflect each person’s details, employment information and changes over time."
      aside={
        <p className="flex items-start gap-3 rounded-[1.35rem] border border-line bg-page p-5 text-base leading-relaxed text-muted">
          <Icon name="users" className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
          PaytoRoll’s People area brings these records together within the
          Organization Portal.
        </p>
      }
    >
      <div className="mt-14 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <OnboardingMock />
        </div>
        <CapabilityList items={PEOPLE_CAPABILITIES} icons={ICONS} soft />
      </div>
      <Outcome>
        Employee and employment information is organized in a structured
        record that supports the wider payroll operation.
      </Outcome>
    </Section>
  );
}
