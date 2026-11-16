import InView from "@/components/motion/InView";
import Outcome from "@/components/organizations/Outcome";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { CONTROL_ITEMS } from "@/content/organizations";

const OWNED_ICONS = ["users", "check", "card", "coins", "building"];

const MATRIX = [
  ["People", true, true],
  ["Bank details", true, false],
  ["Payroll", true, true],
];

const AUDIT = [
  ["Bank account", "•••• 4021", "•••• 7735"],
  ["Job role", "Analyst", "Senior analyst"],
];

function AccessMock() {
  return (
    <div aria-hidden className="mt-6 overflow-hidden rounded-2xl border border-line bg-page text-xs">
      <div className="grid grid-cols-[1fr_4.5rem_4.5rem] gap-2 border-b border-line px-4 py-2.5">
        <span className="mono text-[0.6rem] uppercase tracking-[0.12em] text-muted">Section</span>
        <span className="mono text-center text-[0.6rem] uppercase tracking-[0.12em] text-muted">Admin</span>
        <span className="mono text-center text-[0.6rem] uppercase tracking-[0.12em] text-muted">HR</span>
      </div>
      {MATRIX.map(([section, ...cells]) => (
        <div key={section} className="grid grid-cols-[1fr_4.5rem_4.5rem] items-center gap-2 px-4 py-2">
          <span className="font-bold text-ink">{section}</span>
          {cells.map((allowed, index) => (
            <span
              key={index}
              className={`mx-auto grid h-6 w-6 place-items-center rounded-lg ${
                allowed ? "bg-secondary/15 text-secondary-dark" : "bg-error/10 text-error"
              }`}
            >
              <Icon name={allowed ? "check" : "lock"} className="h-3 w-3" strokeWidth={2.4} />
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

function AuditMock() {
  return (
    <div aria-hidden className="mt-6 grid gap-2">
      {AUDIT.map(([field, before, after]) => (
        <div key={field} className="rounded-2xl border border-line bg-page px-4 py-3 text-xs">
          <p className="mono text-[0.6rem] uppercase tracking-[0.12em] text-muted">{field}</p>
          <div className="mt-1.5 flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-error/10 px-2 py-0.5 font-bold text-error line-through">{before}</span>
            <Icon name="arrow" className="h-3.5 w-3.5 text-muted" />
            <span className="rounded-md bg-success/15 px-2 py-0.5 font-bold text-success">{after}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function ControlSection() {
  const owned = CONTROL_ITEMS.slice(0, 5);
  const [access, audit] = CONTROL_ITEMS.slice(5);

  return (
    <Section
      tone="white"
      wide
      eyebrow="Organizational control"
      title="Get operational support without giving up ownership."
      lead="Whether your own team operates payroll or PaytoRoll specialists handle processing, your organization retains important responsibilities. PaytoRoll supports a distinction between the work performed by the payroll processing team and the decisions that remain with the employer."
    >
      <div className="mt-14 grid gap-4 lg:grid-cols-[1.25fr_1fr]">
        <InView threshold={0.25} className="surface !bg-page p-3 md:p-4">
          <div className="flex items-center justify-between px-3 pb-3 pt-2">
            <p className="mono text-[0.66rem] uppercase tracking-[0.14em] text-primary">Employer-owned</p>
            <span className="grid h-8 w-8 place-items-center rounded-full bg-primary text-white">
              <Icon name="lock" className="h-4 w-4" />
            </span>
          </div>
          <ul className="grid gap-2">
            {owned.map((item, index) => (
              <li
                key={item.title}
                className="group flex gap-4 rounded-[1.1rem] border border-line bg-white p-4 transition-all duration-500 hover:-translate-y-0.5 hover:shadow-[var(--shadow-sm)] md:p-5"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary transition-all duration-500 ease-[var(--ease-spring)] group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                  <Icon name={OWNED_ICONS[index]} className="h-5 w-5" />
                </span>
                <div className="flex-1">
                  <h3 className="text-lg font-extrabold leading-snug text-ink">{item.title}</h3>
                  <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted">{item.body}</p>
                </div>
                <span
                  aria-hidden
                  className="relative mt-1 h-5 w-9 shrink-0 rounded-full bg-line transition-colors duration-500 group-data-[inview=true]/inview:bg-primary"
                  style={{ transitionDelay: `${300 + index * 140}ms` }}
                >
                  <span
                    className="absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform duration-500 ease-[var(--ease-spring)] group-data-[inview=true]/inview:translate-x-4"
                    style={{ transitionDelay: `${300 + index * 140}ms` }}
                  />
                </span>
              </li>
            ))}
          </ul>
        </InView>

        <div className="grid gap-4">
          {[
            [access, "shield", <AccessMock key="access" />],
            [audit, "clock", <AuditMock key="audit" />],
          ].map(([item, icon, mock]) => (
            <article key={item.title} className="surface group flex flex-col p-6 md:p-7">
              <div className="flex items-center gap-3.5">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-[linear-gradient(135deg,var(--primary-soft),var(--secondary-soft))] text-primary transition-all duration-500 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                  <Icon name={icon} className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-extrabold text-ink">{item.title}</h3>
              </div>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{item.body}</p>
              {mock}
            </article>
          ))}
        </div>
      </div>
      <Outcome>
        Your organization maintains control over its employee information,
        payroll sign-off, payment authorization and employer responsibilities.
      </Outcome>
    </Section>
  );
}
