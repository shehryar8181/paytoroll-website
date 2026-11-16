import CycleShot from "@/components/product/CycleShot";
import ButtonLink from "@/components/ui/ButtonLink";
import Section from "@/components/ui/Section";
import { LIFECYCLE_STAGES } from "@/content/how-it-works";

export default function LifecycleSection() {
  return (
    <Section
      wide
      title="Different teams. A connected payroll process."
      lead="Whether payroll is managed by your organization, PaytoRoll’s specialists or a payroll bureau, the operating process can be organized around the same ten stages."
    >
      <div className="mt-14 grid items-start gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <div data-draw-trigger className="relative">
          <div aria-hidden className="absolute bottom-5 left-5 top-5 w-0.5 -translate-x-1/2 rounded-full bg-line">
            <div
              data-grow
              className="h-full w-full origin-top rounded-full bg-[linear-gradient(to_bottom,var(--primary),var(--violet),var(--secondary))]"
            />
          </div>
          <ol data-stagger className="relative grid gap-2">
            {LIFECYCLE_STAGES.map((stage, index) => (
              <li key={stage} className="group flex items-center gap-4">
                <span className="mono relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line bg-white text-xs font-semibold text-ink shadow-[var(--shadow-sm)] transition-all duration-500 ease-[var(--ease-spring)] group-hover:scale-110 group-hover:border-primary group-hover:bg-primary group-hover:text-white">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="surface flex-1 px-5 py-3.5 text-[0.95rem] font-extrabold text-ink transition-transform duration-500 group-hover:translate-x-1.5">
                  {stage}
                </span>
              </li>
            ))}
          </ol>
        </div>

        <div className="lg:sticky lg:top-28">
          <CycleShot />
          <div className="mt-10 space-y-3 text-[0.95rem] leading-relaxed text-muted">
            <p>
              What changes between the operating models is the team assigned to the
              work and the responsibility attached to each task.
            </p>
            <p className="font-bold text-ink">
              The payroll cycle, its stages and its configured checks bring the
              operation together.
            </p>
          </div>
          <ButtonLink href="/payroll-cycle" variant="ghost" className="mt-6">
            Explore the ten-stage payroll cycle →
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
