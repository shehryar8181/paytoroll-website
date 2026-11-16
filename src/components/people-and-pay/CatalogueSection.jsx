import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { CATALOGUE_ITEMS } from "@/content/people-and-pay";

const TOKENS = [
  ["Basic salary", "token"],
  ["÷", "op"],
  ["Working days", "token"],
  ["×", "op"],
  ["Overtime hours", "token"],
  ["×", "op"],
  ["1.5", "num"],
];

const TOKEN_STYLES = {
  token: "border border-primary/25 bg-primary/[0.06] text-primary",
  op: "text-muted",
  num: "border border-secondary/30 bg-secondary/10 text-secondary-dark",
};

function Badge({ icon }) {
  return (
    <span className="grid h-11 w-11 place-items-center rounded-xl bg-[linear-gradient(135deg,var(--primary-soft),var(--secondary-soft))] text-primary transition-all duration-500 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
      <Icon name={icon} className="h-5 w-5" />
    </span>
  );
}

export default function CatalogueSection() {
  const [payElements, formulas, leave, loans, benefits] = CATALOGUE_ITEMS;

  return (
    <Section
      wide
      eyebrow="Pay elements and policies"
      title="Establish the reusable elements behind payroll and employee services."
      aside={
        <p className="text-base leading-relaxed text-muted">
          Organizations need a consistent way to define the elements and policies
          used across their payroll and employee processes. The PaytoRoll
          Catalogue provides a library of reusable configurations.
        </p>
      }
    >
      <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <article className="surface group flex flex-col p-7">
          <Badge icon="coins" />
          <h3 className="mt-6 text-lg font-extrabold text-ink">{payElements.title}</h3>
          <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{payElements.body}</p>
          <div aria-hidden className="mt-auto grid grid-cols-2 gap-2 pt-6">
            <div className="rounded-xl bg-primary/[0.06] p-3">
              <p className="mono text-[0.56rem] uppercase tracking-[0.12em] text-primary">Earnings</p>
              <p className="mt-1 text-xl font-black text-ink">
                <span data-count="24">24</span>
              </p>
            </div>
            <div className="rounded-xl bg-secondary/10 p-3">
              <p className="mono text-[0.56rem] uppercase tracking-[0.12em] text-secondary-dark">Deductions</p>
              <p className="mt-1 text-xl font-black text-ink">
                <span data-count="11">11</span>
              </p>
            </div>
          </div>
        </article>

        <article className="surface group relative overflow-hidden p-7 md:p-9 lg:col-span-2">
          <div aria-hidden className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-violet/[0.07]" />
          <div className="relative grid items-center gap-8 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <Badge icon="sparkle" />
              <h3 className="mt-6 text-2xl font-extrabold text-ink">{formulas.title}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{formulas.body}</p>
            </div>
            <div aria-hidden className="rounded-2xl border border-line bg-white p-4 shadow-[var(--shadow-md)]">
              <div className="flex items-center justify-between">
                <span className="mono text-[0.6rem] uppercase tracking-[0.14em] text-muted">Formula · Overtime pay</span>
                <span className="mono rounded-full bg-success/15 px-2 py-0.5 text-[0.56rem] font-semibold text-success">Valid</span>
              </div>
              <div className="mono mt-4 flex flex-wrap items-center gap-1.5 rounded-xl bg-page p-3 text-[0.7rem] font-semibold">
                {TOKENS.map(([label, kind], index) => (
                  <span key={index} className={`rounded-lg px-2 py-1 ${TOKEN_STYLES[kind]}`}>
                    {label}
                  </span>
                ))}
                <span className="h-4 w-px animate-pulse bg-primary" />
              </div>
              <div className="mt-3 flex items-center gap-2 text-[0.72rem] font-bold text-muted">
                <Icon name="arrow" className="h-3.5 w-3.5 text-primary" />
                Maps to pay element
                <span className="rounded-full bg-ink px-2.5 py-0.5 text-[0.66rem] text-white">Overtime</span>
              </div>
            </div>
          </div>
        </article>

        <article className="surface group flex flex-col p-7">
          <Badge icon="calendar" />
          <h3 className="mt-6 text-lg font-extrabold text-ink">{leave.title}</h3>
          <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{leave.body}</p>
          <div aria-hidden className="mt-auto pt-6">
            <div className="mono flex justify-between text-[0.58rem] text-muted">
              <span>Annual leave</span>
              <span>18 / 25 days</span>
            </div>
            <div className="mt-1.5 flex h-2 gap-0.5 overflow-hidden rounded-full">
              <span className="w-[56%] bg-primary" />
              <span className="w-[16%] bg-violet" />
              <span className="flex-1 bg-ink/[0.07]" />
            </div>
          </div>
        </article>

        <article className="surface group p-7">
          <Badge icon="card" />
          <h3 className="mt-6 text-lg font-extrabold text-ink">{loans.title}</h3>
          <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{loans.body}</p>
        </article>

        <article className="surface group p-7">
          <Badge icon="shield" />
          <h3 className="mt-6 text-lg font-extrabold text-ink">{benefits.title}</h3>
          <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{benefits.body}</p>
        </article>
      </div>

      <p className="mt-8 max-w-3xl border-l-2 border-primary pl-5 text-[0.95rem] leading-relaxed text-muted">
        The catalogue provides a reusable library for the employee and payroll
        structures that rely on these elements.
      </p>
    </Section>
  );
}
