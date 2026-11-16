import BulletList from "@/components/ui/BulletList";
import ButtonLink from "@/components/ui/ButtonLink";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { WORKFLOW_ACTIVITIES } from "@/content/workflows";

export default function CycleVsWorkflowsSection() {
  return (
    <Section
      wide
      title="Two parts of the operation. Different responsibilities."
      lead="Not every business process belongs inside the payroll cycle. PaytoRoll separates the structured process of running payroll from the configurable approval routes used for other organizational activities."
    >
      <div className="relative mt-14 grid gap-4 lg:grid-cols-2 lg:gap-6">
        <div
          aria-hidden
          className="absolute left-1/2 top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 lg:block"
        >
          <span className="relative grid h-16 w-16 place-items-center rounded-full border-4 border-page bg-[image:var(--grad-brand)] text-white shadow-[var(--shadow-md)]">
            <span className="absolute inset-0 animate-ping rounded-full bg-primary/20 [animation-duration:2.6s]" />
            <Icon name="link" className="h-6 w-6" />
          </span>
        </div>

        <article className="surface flex flex-col overflow-hidden p-7 md:p-10">
          <div aria-hidden className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-secondary/10" />
          <div className="relative flex items-center gap-4">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-secondary text-white">
              <Icon name="clock" />
            </span>
            <div>
              <p className="mono text-[0.66rem] uppercase tracking-[0.14em] text-secondary-dark">Structured stages</p>
              <h3 className="text-xl font-extrabold text-ink">Payroll Cycle</h3>
            </div>
          </div>

          <div aria-hidden data-draw-trigger className="relative mt-8 flex items-center justify-between">
            <span className="absolute inset-x-1 top-1/2 h-0.5 -translate-y-1/2 bg-line">
              <span data-grow="x" className="block h-full origin-left bg-[linear-gradient(90deg,var(--secondary),var(--primary))]" />
            </span>
            {Array.from({ length: 10 }, (_, index) => (
              <span
                key={index}
                className="mono relative grid h-7 w-7 place-items-center rounded-full border border-line bg-white text-[0.58rem] font-semibold text-secondary-dark shadow-[var(--shadow-sm)]"
              >
                {index + 1}
              </span>
            ))}
          </div>

          <div className="relative mt-8 space-y-3 text-[0.95rem] leading-relaxed text-muted">
            <p>
              The payroll cycle defines the operational stages involved in
              processing payroll.
            </p>
            <p>
              It covers data preparation, payroll review, payment approval,
              disbursement, payslip distribution, reporting and statutory filing.
            </p>
            <p>Each applicable stage has its own activities and assigned ownership.</p>
          </div>
          <div className="relative mt-auto pt-7">
            <ButtonLink href="/payroll-cycle" variant="ghost">
              Explore the payroll cycle →
            </ButtonLink>
          </div>
        </article>

        <article className="surface overflow-hidden p-7 md:p-10">
          <div aria-hidden className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-primary/10" />
          <div className="relative flex items-center gap-4">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primary text-white">
              <Icon name="flow" />
            </span>
            <div>
              <p className="mono text-[0.66rem] uppercase tracking-[0.14em] text-primary">Configurable routes</p>
              <h3 className="text-xl font-extrabold text-ink">Workflows</h3>
            </div>
          </div>

          <svg aria-hidden viewBox="0 0 320 40" className="relative mt-8 w-full max-w-sm overflow-visible" fill="none">
            <path d="M6 20H110C140 20 150 6 180 6H314" stroke="var(--line)" strokeWidth="2" />
            <path d="M110 20C140 20 150 34 180 34H314" stroke="var(--line)" strokeWidth="2" />
            <path data-draw d="M6 20H110C140 20 150 6 180 6H314" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" />
            <circle cx="6" cy="20" r="5" fill="var(--primary)" />
            <circle cx="110" cy="20" r="5" fill="#fff" stroke="var(--violet)" strokeWidth="2" />
            <circle cx="314" cy="6" r="5" fill="var(--success)" />
            <circle cx="314" cy="34" r="5" fill="#fff" stroke="var(--line)" strokeWidth="2" />
          </svg>

          <div className="relative mt-8">
            <p className="text-[0.95rem] leading-relaxed text-muted">
              Workflows define how other business processes move between people and
              departments.
            </p>
            <p className="mt-5 text-sm font-extrabold text-ink">They can organize activities such as</p>
            <div className="mt-3">
              <BulletList items={WORKFLOW_ACTIVITIES} tone="primary" columns={2} />
            </div>
            <p className="mt-5 text-[0.95rem] leading-relaxed text-muted">
              A workflow determines who needs to act, which conditions apply, what
              happens at each step and how the process reaches completion.
            </p>
          </div>
        </article>
      </div>

      <p className="mt-8 flex max-w-4xl items-start gap-3 rounded-[1.5rem] border border-dashed border-line p-6 text-[0.95rem] font-semibold leading-relaxed text-ink">
        <Icon name="layers" className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
        The two work together: the payroll cycle manages the payroll operation,
        while workflows organize the approval routes around wider employee and
        business activities.
      </p>
    </Section>
  );
}
