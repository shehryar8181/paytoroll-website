import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import StepList from "@/components/ui/StepList";
import { FLOW_STEPS } from "@/content/pay-groups";

const INPUTS = [
  ["users", "Population"],
  ["user", "Services team"],
  ["flow", "Process"],
  ["calendar", "Calendar"],
  ["shield", "Checks"],
];

export default function FlowSection() {
  return (
    <Section
      tone="white"
      wide
      align="center"
      title="The pay group defines how each payroll cycle operates."
      lead="Once a pay group has its employee population, services team, process, calendar and checks defined, those settings provide the structure for its payroll cycles."
    >
      <div aria-hidden data-draw-trigger className="mx-auto mt-12 flex max-w-4xl flex-wrap items-center justify-center gap-2">
        {INPUTS.map(([icon, label]) => (
          <span key={label} className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-extrabold text-ink">
            <Icon name={icon} className="h-3.5 w-3.5 text-primary" />
            {label}
          </span>
        ))}
        <span className="relative mx-1 hidden h-0.5 w-12 overflow-hidden rounded-full bg-line sm:block">
          <span data-grow="x" className="block h-full w-full origin-left bg-[image:var(--grad-brand)]" />
        </span>
        <span className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-xs font-extrabold text-white shadow-[var(--shadow-md)]">
          <Icon name="clock" className="h-3.5 w-3.5 text-[#c45bc2]" />
          Payroll cycle
        </span>
      </div>

      <StepList steps={FLOW_STEPS} layout="grid" />

      <p className="mx-auto mt-10 max-w-2xl text-center text-[0.95rem] leading-relaxed text-muted">
        The cycle, its activities and the people responsible for the work are
        organized around the specific payroll population.
      </p>
    </Section>
  );
}
