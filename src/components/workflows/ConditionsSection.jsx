import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import SalaryRouteToggle from "@/components/workflows/SalaryRouteToggle";
import { CONDITION_EXAMPLES } from "@/content/workflows";

const SALARY_OPTIONS = [
  {
    title: "Smaller increase",
    body: "A request that meets a configured lower-value condition can follow an automatic approval route.",
  },
  {
    title: "Larger increase",
    body: "A request exceeding that condition can be sent to the department head for additional approval.",
  },
];

const RULES = [
  ["Salary-increase percentage", "is greater than", "5 %"],
  ["Basic salary", "is greater than", "50,000"],
];

function Pill({ children, tone = "bg-white text-ink" }) {
  return (
    <span className={`mono inline-flex items-center gap-1.5 rounded-lg border border-line px-2.5 py-1.5 text-[0.68rem] font-semibold ${tone}`}>
      {children}
    </span>
  );
}

export default function ConditionsSection() {
  return (
    <Section
      tone="white"
      wide
      eyebrow="Rule-based decisions"
      title="Let relevant information determine the approval route."
      aside={
        <div className="space-y-4 text-base leading-relaxed text-muted">
          <p>Not every request needs to follow the same approval chain.</p>
          <p>
            Some activities may be straightforward, while others need additional
            review depending on their value or impact.
          </p>
          <p>
            PaytoRoll’s workflow model is designed to support conditional branches
            based on configured information.
          </p>
        </div>
      }
    >
      <div className="mt-14 grid items-start gap-6 lg:grid-cols-2 lg:gap-8">
        <div className="surface !bg-page p-7 md:p-9">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-violet text-white">
              <Icon name="flow" className="h-5 w-5" />
            </span>
            <h3 className="text-xl font-extrabold text-ink">Available condition examples</h3>
          </div>
          <p className="mt-5 text-[0.95rem] leading-relaxed text-muted">
            Conditions can evaluate information such as:
          </p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {CONDITION_EXAMPLES.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-2 text-sm font-bold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-violet/40 hover:text-violet"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-violet" />
                {item}
              </li>
            ))}
          </ul>

          <div aria-hidden className="mt-7 rounded-[1.25rem] border border-line bg-white p-4 shadow-[var(--shadow-sm)]">
            <div className="flex items-center justify-between">
              <p className="mono text-[0.6rem] uppercase tracking-[0.14em] text-muted">Branch condition</p>
              <span className="mono rounded-full bg-violet/10 px-2 py-0.5 text-[0.58rem] font-semibold text-violet">Route B</span>
            </div>
            <div className="mt-3 grid gap-2">
              {RULES.map(([field, operator, value], index) => (
                <div key={field}>
                  {index > 0 ? (
                    <span className="mono my-1.5 ml-3 inline-flex rounded-md bg-ink px-2 py-0.5 text-[0.58rem] font-semibold text-white">
                      AND
                    </span>
                  ) : null}
                  <div className="flex flex-wrap items-center gap-1.5">
                    <Pill tone="bg-violet/[0.07] text-violet">{field}</Pill>
                    <Pill tone="bg-page text-muted">{operator}</Pill>
                    <Pill>{value}</Pill>
                  </div>
                </div>
              ))}
            </div>
            <span className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-dashed border-line px-2.5 py-1.5 text-[0.68rem] font-bold text-muted">
              <Icon name="plus" className="h-3 w-3" />
              Add condition
            </span>
          </div>

          <p className="mt-6 text-[0.95rem] leading-relaxed text-muted">
            Conditions can compare the relevant information against defined
            values, and multiple conditions can be joined using AND logic.
          </p>
        </div>

        <div className="surface p-7 md:p-9">
          <h3 className="text-xl font-extrabold text-ink">Example — Salary increase approval</h3>
          <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">
            Consider a salary-increase request.
          </p>
          <div className="mt-6">
            <SalaryRouteToggle options={SALARY_OPTIONS} />
          </div>
        </div>
      </div>

      <p className="mt-8 flex max-w-4xl items-start gap-3 rounded-[1.5rem] border border-dashed border-primary/30 bg-primary/[0.04] p-6 text-[0.95rem] font-semibold leading-relaxed text-ink">
        <Icon name="sparkle" className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
        The workflow can therefore distinguish between different types of
        requests instead of sending every salary change through an identical
        approval chain.
      </p>
    </Section>
  );
}
