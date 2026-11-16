import Outcome from "@/components/organizations/Outcome";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import StepList from "@/components/ui/StepList";
import { ICP_CAPABILITIES } from "@/content/providers";

const LANES = [
  { label: "Processing team", owner: "Provider", icon: "users", tone: "border-line bg-page", badge: "bg-secondary text-white" },
  { label: "In-country partner", owner: "Optional", icon: "globe", tone: "border-dashed border-violet/50 bg-violet/[0.05]", badge: "bg-violet text-white" },
  { label: "Client approvers", owner: "Client", icon: "shield", tone: "border-line bg-page", badge: "bg-primary text-white" },
];

function PayGroupLanes() {
  return (
    <div aria-hidden data-reveal="scale" className="relative mt-14 rounded-[1.75rem] border border-line bg-white p-3 shadow-[var(--shadow-md)] md:p-4">
      <div className="flex items-center justify-between px-3 pb-3 pt-1">
        <span className="mono text-[0.62rem] uppercase tracking-[0.14em] text-muted">Pay group arrangement</span>
        <span className="flex items-center gap-1.5 text-xs font-bold text-success">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-success" />
          Live
        </span>
      </div>
      <div className="grid gap-2 md:grid-cols-3">
        {LANES.map((lane, index) => (
          <div
            key={lane.label}
            className={`group rounded-[1.25rem] border p-4 transition-transform duration-500 ease-[var(--ease-out)] hover:-translate-y-1 ${lane.tone} ${
              index === 1 ? "md:-translate-y-3 md:hover:-translate-y-4" : ""
            }`}
          >
            <div className="flex items-center gap-3">
              <span className={`grid h-10 w-10 place-items-center rounded-xl transition-transform duration-500 ease-[var(--ease-spring)] group-hover:rotate-6 group-hover:scale-110 ${lane.badge}`}>
                <Icon name={lane.icon} className="h-[1.1rem] w-[1.1rem]" />
              </span>
              <div>
                <p className="text-sm font-extrabold text-ink">{lane.label}</p>
                <p className="mono text-[0.6rem] uppercase tracking-[0.12em] text-muted">{lane.owner}</p>
              </div>
            </div>
            <div className="mt-4 flex gap-1.5">
              {Array.from({ length: index === 1 ? 2 : 3 }, (_, bar) => (
                <span key={bar} className="h-1.5 flex-1 rounded-full bg-ink/10" />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function InCountryPartnersSection() {
  return (
    <Section
      tone="white"
      wide
      eyebrow="Local partner coordination"
      title="Include local expertise in the relevant payroll arrangement."
      lead="Some client engagements require local tax or payroll support from an in-country partner. PaytoRoll’s provider model includes an optional In-Country Tax Partner (ICP) assignment at pay-group level."
    >
      <PayGroupLanes />
      <StepList steps={ICP_CAPABILITIES} layout="grid" />
      <Outcome>
        Local partners can be incorporated into the relevant payroll arrangement
        without losing visibility of the provider’s overall operating structure.
      </Outcome>
    </Section>
  );
}
