import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { SERVICES_TEAM } from "@/content/managed-payroll";

const PANELS = [
  {
    label: "Processing team",
    owner: "PaytoRoll",
    tone: "text-secondary-dark",
    badge: "bg-secondary text-white",
    icons: ["users", "check"],
    items: [0, 1],
  },
  {
    label: "Approval team",
    owner: "Your organization",
    tone: "text-primary",
    badge: "bg-primary text-white",
    icons: ["shield", "card"],
    items: [2, 3],
  },
];

function RoleCard({ item, icon, badge }) {
  return (
    <article className="surface group p-5 md:p-[1.667vw]">
      <div className="flex items-center gap-3.5">
        <span
          className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl transition-transform duration-500 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:scale-110 ${badge}`}
        >
          <Icon name={icon} className="h-[1.1rem] w-[1.1rem]" />
        </span>
        <h3 className="text-lg font-extrabold leading-snug text-ink">{item.title}</h3>
      </div>
      <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{item.body}</p>
    </article>
  );
}

export default function ServicesTeamSection() {
  const partner = SERVICES_TEAM[4];

  return (
    <Section
      wide
      eyebrow="People behind your payroll"
      title="A defined team, with responsibilities at every stage."
      lead="Managed payroll requires coordination between the people preparing payroll and the people approving it. PaytoRoll’s pay-group model separates the processing team from the customer’s approval team."
    >
      <div className="mt-14 grid items-stretch gap-4 lg:grid-cols-[1fr_5rem_1fr]">
        {PANELS.map((panel, panelIndex) => (
          <div
            key={panel.label}
            className={`card-soft flex flex-col gap-3 p-3 md:p-[1.111vw] ${panelIndex === 1 ? "lg:col-start-3" : ""}`}
          >
            <div className="flex items-center justify-between px-2 pt-1">
              <p className={`mono text-[0.66rem] font-semibold uppercase tracking-[0.14em] ${panel.tone}`}>
                {panel.label}
              </p>
              <span className="text-xs font-bold text-muted">{panel.owner}</span>
            </div>
            {panel.items.map((itemIndex, index) => (
              <RoleCard
                key={SERVICES_TEAM[itemIndex].title}
                item={SERVICES_TEAM[itemIndex]}
                icon={panel.icons[index]}
                badge={panel.badge}
              />
            ))}
          </div>
        ))}

        <div
          aria-hidden
          className="relative hidden items-center justify-center lg:col-start-2 lg:row-start-1 lg:flex"
        >
          <div className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 overflow-hidden rounded-full bg-line">
            <span className="absolute inset-y-0 left-0 w-1/2 -translate-x-full animate-[shimmer_2.4s_ease-in-out_infinite] bg-[linear-gradient(90deg,transparent,var(--primary),transparent)]" />
          </div>
          <span className="relative grid h-14 w-14 place-items-center rounded-full border-4 border-page bg-[image:var(--grad-brand)] text-white shadow-[var(--shadow-md)]">
            <Icon name="arrow" className="h-5 w-5" />
          </span>
          <span className="mono absolute top-[calc(50%+2.4rem)] text-[0.6rem] uppercase tracking-[0.14em] text-muted">
            Handoff
          </span>
        </div>
      </div>

      <article className="group relative mt-4 flex flex-col gap-5 overflow-hidden rounded-[1.35rem] border border-dashed border-violet/40 bg-violet/[0.04] p-6 transition-colors duration-500 hover:border-violet md:flex-row md:items-center md:p-[1.944vw]">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-violet/10 text-violet transition-transform duration-500 ease-[var(--ease-spring)] group-hover:rotate-12 group-hover:scale-110">
          <Icon name="globe" />
        </span>
        <div className="flex-1">
          <h3 className="text-lg font-extrabold text-ink">{partner.title}</h3>
          <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted">{partner.body}</p>
        </div>
      </article>

      <p className="mt-8 flex max-w-3xl items-start gap-2.5 text-sm text-muted">
        <span className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-secondary" />
        The exact team composition is established for the relevant pay group
        and engagement.
      </p>
    </Section>
  );
}
