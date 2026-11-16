import InView from "@/components/motion/InView";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";

const PARTS = [
  ["layers", "Tax components"],
  ["sparkle", "Formulas"],
  ["users", "Employer and employee variables"],
  ["chart", "Rate-table types"],
  ["file", "Certificates"],
  ["check", "Declarations"],
  ["calendar", "Compliance calendars"],
  ["clock", "Statutory leave"],
  ["globe", "Local rules"],
];

const VALIDATION = ["Payroll rules", "Calculations", "Filing processes", "Operating arrangements"];

function RegimePanel() {
  return (
    <InView threshold={0.3} data-reveal="scale" className="relative">
      <div aria-hidden className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-[radial-gradient(60%_60%_at_70%_20%,rgba(30,192,185,0.2),transparent_70%),radial-gradient(60%_60%_at_20%_90%,rgba(163,26,161,0.18),transparent_70%)] [mask-image:radial-gradient(closest-side,#000_55%,transparent)]" />
      <div className="shot-frame p-2">
        <div className="flex items-center justify-between px-4 py-3.5">
          <div>
            <p className="mono text-[0.6rem] uppercase tracking-[0.14em] text-muted">Global Taxation</p>
            <p className="text-lg font-extrabold text-ink">Jurisdiction model</p>
          </div>
          <span className="grid h-10 w-10 animate-[spin-slow_18s_linear_infinite] place-items-center rounded-full bg-secondary/15 text-secondary-dark">
            <Icon name="globe" className="h-5 w-5" />
          </span>
        </div>
        <ul className="grid gap-1 rounded-[1rem] bg-page p-2 sm:grid-cols-2">
          {PARTS.map(([icon, label], index) => (
            <li
              key={label}
              className={`group flex items-center gap-2.5 rounded-xl px-2.5 py-2 transition-colors duration-300 hover:bg-white ${
                index === PARTS.length - 1 ? "sm:col-span-2" : ""
              }`}
            >
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-white text-muted transition-colors group-hover:text-primary">
                <Icon name={icon} className="h-3.5 w-3.5" />
              </span>
              <span className="flex-1 text-xs font-bold text-ink">{label}</span>
              <span
                aria-hidden
                className="relative h-4 w-7 shrink-0 rounded-full bg-line transition-colors duration-500 group-data-[inview=true]/inview:bg-secondary"
                style={{ transitionDelay: `${250 + index * 100}ms` }}
              >
                <span
                  className="absolute left-0.5 top-0.5 h-3 w-3 rounded-full bg-white shadow transition-transform duration-500 ease-[var(--ease-spring)] group-data-[inview=true]/inview:translate-x-3"
                  style={{ transitionDelay: `${250 + index * 100}ms` }}
                />
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-2 rounded-[1rem] border border-dashed border-line p-3">
          <p className="mono px-1 text-[0.6rem] uppercase tracking-[0.14em] text-primary">Before service delivery</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {VALIDATION.map((item, index) => (
              <span
                key={item}
                className="flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[0.7rem] font-bold text-muted transition-colors duration-500 group-data-[inview=true]/inview:text-ink"
                style={{ transitionDelay: `${1200 + index * 180}ms` }}
              >
                <span
                  className="grid h-4 w-4 place-items-center rounded-full bg-line text-white transition-colors duration-500 group-data-[inview=true]/inview:bg-success"
                  style={{ transitionDelay: `${1200 + index * 180}ms` }}
                >
                  <Icon name="check" className="h-2.5 w-2.5" strokeWidth={3} />
                </span>
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </InView>
  );
}

export default function JurisdictionSection() {
  return (
    <Section wide>
      <div className="grid items-center gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <div>
          <p className="eyebrow">Configurable payroll framework</p>
          <h2 className="section-title mt-5">
            Payroll configured around the requirements of each jurisdiction.
          </h2>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-muted md:text-lg">
            <p>
              PaytoRoll is designed as a multi-country, multi-jurisdiction
              payroll platform.
            </p>
            <p>
              Its Global Taxation model provides structures for configuring
              country-specific tax components, formulas, employer and employee
              variables, rate-table types, certificates, declarations,
              compliance calendars, statutory leave and local rules.
            </p>
            <p>
              For a managed payroll engagement, the relevant jurisdiction must
              have its payroll rules, calculations, filing processes and
              operating arrangements configured and validated before service
              delivery.
            </p>
          </div>
          <p className="mt-6 flex items-start gap-3 rounded-2xl border border-primary/15 bg-[linear-gradient(120deg,rgba(163,26,161,0.07),rgba(30,192,185,0.07))] p-5 text-[0.95rem] font-semibold text-ink">
            <Icon name="shield" className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
            The actual countries and obligations included in a managed payroll
            engagement are confirmed individually.
          </p>
        </div>
        <RegimePanel />
      </div>
    </Section>
  );
}
