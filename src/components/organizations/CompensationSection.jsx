import Outcome from "@/components/organizations/Outcome";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { COMPENSATION_CAPABILITIES } from "@/content/organizations";

const ICONS = ["layers", "chart", "sparkle", "calendar", "coins", "clock"];

const PERIODS = ["Jan", "Feb", "Mar", "Apr", "May"];

const INPUTS = [
  ["Basic salary", "Rate", "bg-primary"],
  ["Housing allowance", "Fixed", "bg-secondary"],
  ["Overtime", "Formula", "bg-violet"],
];

function PeriodMock() {
  return (
    <div aria-hidden className="mt-7 rounded-[1.25rem] border border-line bg-page p-4">
      <div className="flex items-center justify-between gap-3">
        <span className="mono text-[0.6rem] uppercase tracking-[0.14em] text-muted">Compensation inputs</span>
        <span className="flex items-center gap-1.5 rounded-full border border-line bg-white px-2.5 py-1 text-[0.68rem] font-bold text-muted">
          <Icon name="clock" className="h-3 w-3" />
          History
        </span>
      </div>
      <div className="mt-3 flex gap-1.5">
        {PERIODS.map((period, index) => (
          <span
            key={period}
            className={`mono flex-1 rounded-lg py-1.5 text-center text-[0.68rem] font-semibold transition-colors ${
              index === 2 ? "bg-ink text-white" : "bg-white text-muted hover:text-ink"
            }`}
          >
            {period}
          </span>
        ))}
      </div>
      <ul className="mt-3 grid gap-1.5">
        {INPUTS.map(([label, type, dot], index) => (
          <li key={label} className="flex items-center gap-3 rounded-xl bg-white px-3 py-2.5">
            <span className={`h-2 w-2 rounded-full ${dot}`} />
            <span className="flex-1 text-sm font-bold text-ink">{label}</span>
            <span className="mono rounded-full bg-page px-2 py-0.5 text-[0.62rem] text-muted">{type}</span>
            <span className="relative h-1.5 w-16 overflow-hidden rounded-full bg-page">
              <span
                className="absolute inset-y-0 left-0 origin-left animate-[bar-grow-x_1.4s_var(--ease-out)_both] rounded-full bg-[image:var(--grad-brand)]"
                style={{ width: `${[82, 46, 64][index]}%`, animationDelay: `${index * 160}ms` }}
              />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function CompensationSection() {
  const last = COMPENSATION_CAPABILITIES.length - 1;

  return (
    <Section
      wide
      eyebrow="Compensation management"
      title="Bring the information behind employee pay into one place."
      lead="Employee compensation is made up of more than a basic salary. Organizations may need to manage different pay rates, earnings, deductions, formulas, benefits and other compensation inputs."
      aside={
        <p className="border-l-2 border-primary pl-5 text-lg font-bold leading-relaxed text-ink">
          PaytoRoll provides a catalogue and compensation structure for
          organizing these elements.
        </p>
      }
    >
      <div className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-flow-dense xl:grid-cols-3">
        {COMPENSATION_CAPABILITIES.map((item, index) => {
          const featured = index === last;
          return (
            <article
              key={item.title}
              className={`surface group flex flex-col p-6 md:p-7 ${
                featured ? "md:col-span-2 xl:col-start-1 xl:row-span-2 xl:row-start-1 md:p-9" : ""
              }`}
            >
              <div className="flex items-center justify-between gap-4">
                <span
                  className={`grid place-items-center rounded-xl transition-all duration-500 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:scale-110 ${
                    featured
                      ? "h-12 w-12 bg-[image:var(--grad-brand)] text-white"
                      : "h-11 w-11 bg-[linear-gradient(135deg,var(--primary-soft),var(--secondary-soft))] text-primary group-hover:bg-primary group-hover:text-white"
                  }`}
                >
                  <Icon name={ICONS[index]} className="h-5 w-5" />
                </span>
                <span className="mono text-xs text-muted/60 transition-colors group-hover:text-primary">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h3
                className={`mt-6 font-extrabold leading-snug text-ink ${
                  featured ? "text-[clamp(1.5rem,2.4vw,2rem)] tracking-[-0.025em]" : "text-lg"
                }`}
              >
                {item.title}
              </h3>
              <p className={`mt-2.5 leading-relaxed text-muted ${featured ? "max-w-xl text-base" : "text-[0.93rem]"}`}>
                {item.body}
              </p>
              {featured ? <PeriodMock /> : null}
            </article>
          );
        })}
      </div>
      <Outcome>
        Organize the pay elements and compensation information that contribute
        to payroll.
      </Outcome>
    </Section>
  );
}
