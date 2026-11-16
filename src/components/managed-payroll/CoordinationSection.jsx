import FeatureGrid from "@/components/managed-payroll/FeatureGrid";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { COORDINATION_ITEMS } from "@/content/managed-payroll";

const PEOPLE = [
  ["Associates", "PA", "from-secondary to-secondary-dark"],
  ["Approvers", "AP", "from-violet to-secondary"],
  ["Customer approvers", "CA", "from-primary to-violet"],
  ["Local partner", "LP", "from-[#d03f9e] to-primary"],
];

const ICONS = ["users", "calendar", "chart", "link", "globe", "file"];

function TeamStrip() {
  const left = PEOPLE.slice(0, 2);
  const right = PEOPLE.slice(2);

  const chip = ([label, initials, gradient]) => (
    <span
      key={label}
      className="glass flex items-center gap-2.5 rounded-full py-1.5 pl-1.5 pr-4 transition-transform duration-500 ease-[var(--ease-spring)] hover:-translate-y-1"
    >
      <span className={`grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br ${gradient} text-[0.62rem] font-black text-white`}>
        {initials}
      </span>
      <span className="whitespace-nowrap text-xs font-bold text-ink">{label}</span>
    </span>
  );

  const line = (reverse) => (
    <span className="relative hidden h-px flex-1 overflow-hidden bg-[repeating-linear-gradient(90deg,var(--line)_0_6px,transparent_6px_12px)] lg:block">
      <span
        className={`absolute inset-0 -translate-x-full animate-[shimmer_2.2s_linear_infinite] bg-[linear-gradient(90deg,transparent_35%,var(--primary)_50%,transparent_65%)] ${
          reverse ? "[animation-direction:reverse]" : ""
        }`}
      />
    </span>
  );

  return (
    <div aria-hidden data-reveal className="mt-14 flex flex-wrap items-center justify-center gap-3 lg:flex-nowrap">
      {chip(left[0])}
      {line(false)}
      {chip(left[1])}
      {line(false)}
      <span className="relative grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-[image:var(--grad-brand)] text-white shadow-[var(--shadow-md)]">
        <span className="absolute inset-0 animate-ping rounded-2xl bg-primary/20 [animation-duration:2.8s]" />
        <Icon name="layers" className="h-6 w-6" />
      </span>
      {line(true)}
      {chip(right[0])}
      {line(true)}
      {chip(right[1])}
    </div>
  );
}

export default function CoordinationSection() {
  return (
    <Section
      tone="white"
      wide
      eyebrow="Payroll operations and collaboration"
      title="Keep the people, tasks and information connected."
      lead="Managed payroll is an ongoing operation, not a single calculation each month. PaytoRoll’s operating model brings together the people, activities and information required to coordinate recurring payroll cycles."
    >
      <TeamStrip />
      <FeatureGrid
        items={COORDINATION_ITEMS.map((item, index) => ({ ...item, icon: ICONS[index] }))}
        surface={false}
      />
      <p className="mx-auto mt-14 max-w-3xl text-center text-[clamp(1.25rem,2.2vw,1.75rem)] font-bold leading-snug tracking-[-0.02em] text-ink">
        The goal is to give the processing team and the customer a{" "}
        <span className="text-gradient">shared view</span> of the work and the
        responsibilities involved.
      </p>
    </Section>
  );
}
