import InView from "@/components/motion/InView";
import ButtonLink from "@/components/ui/ButtonLink";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";

const REGIME_PARTS = [
  ["layers", "Tax components"],
  ["users", "Employer and employee variables"],
  ["sparkle", "Formulas"],
  ["chart", "Rate-table structures"],
  ["file", "Certificates"],
  ["check", "Declarations"],
  ["calendar", "Filing calendars"],
  ["clock", "Statutory leave"],
  ["globe", "Local rules"],
];

export default function TaxConfigSection() {
  return (
    <Section tone="dark" wide className="mt-15 py-15 md:!mt-[6vw] md:py-[6vw]">
      <div className="grid items-center gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <div>
          <p className="eyebrow">Tax configuration</p>
          <h2 className="section-title mt-5">
            Configure payroll around jurisdiction-specific rules.
          </h2>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-muted md:text-lg">
            <p>
              Payroll rules differ between jurisdictions. PaytoRoll is built around a
              configurable tax-regime model rather than one fixed set of payroll
              rules.
            </p>
            <p>
              A regime can hold tax components, employer and employee variables,
              formulas, rate-table structures, certificates, declarations, filing
              calendars, statutory leave and local rules.
            </p>
            <p>
              This gives the payroll operation a structured place for the rules and
              information needed by each configured jurisdiction. It does not mean
              every jurisdiction already has a completed, operational tax package.
            </p>
          </div>
          <p className="mt-6 flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-[0.95rem] font-semibold text-white">
            <Icon name="shield" className="mt-0.5 h-5 w-5 shrink-0 text-[#6fe3dd]" />
            Actual payroll service availability and statutory readiness are
            confirmed for the relevant jurisdiction and engagement.
          </p>
          <ButtonLink href="/tax-and-compliance" variant="ghost" className="mt-8">
            Explore tax and compliance
          </ButtonLink>
        </div>

        <InView
          threshold={0.3}
          data-reveal="scale"
          className="relative rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-2"
        >
          <div className="flex items-center justify-between rounded-t-[1.35rem] px-5 py-4">
            <div>
              <p className="mono text-[0.62rem] uppercase tracking-[0.14em] text-white/45">Tax regime</p>
              <p className="text-lg font-medium tracking-[-0.03em] text-white">Jurisdiction configuration</p>
            </div>
            <span className="rounded-full bg-secondary/15 px-3 py-1 text-xs font-bold text-[#6fe3dd]">
              Configurable
            </span>
          </div>
          <ul className="grid gap-1.5 rounded-[1.35rem] bg-night/60 p-2.5">
            {REGIME_PARTS.map(([icon, label], index) => (
              <li
                key={label}
                className="group flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors duration-300 hover:bg-white/[0.05]"
              >
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-white/[0.06] text-white/70 transition-colors group-hover:text-white">
                  <Icon name={icon} className="h-4 w-4" />
                </span>
                <span className="flex-1 text-sm font-bold text-white/80">{label}</span>
                <span
                  className="relative h-5 w-9 rounded-full bg-white/10 transition-colors duration-500 group-data-[inview=true]/inview:bg-secondary"
                  style={{ transitionDelay: `${300 + index * 120}ms` }}
                >
                  <span
                    className="absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform duration-500 ease-[var(--ease-spring)] group-data-[inview=true]/inview:translate-x-4"
                    style={{ transitionDelay: `${300 + index * 120}ms` }}
                  />
                </span>
              </li>
            ))}
          </ul>
        </InView>
      </div>
    </Section>
  );
}
