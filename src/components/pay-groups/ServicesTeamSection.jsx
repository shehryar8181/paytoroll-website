import ButtonLink from "@/components/ui/ButtonLink";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { CLIENT_RUN_ROLES, PROVIDER_RUN_ROLES } from "@/content/pay-groups";

const PROVIDER_LANES = [
  { label: "Provider team", tone: "bg-violet/20 text-[#c3a8ff]", icon: "users", roles: PROVIDER_RUN_ROLES.slice(0, 2) },
  { label: "Your approvers", tone: "bg-primary/25 text-[#c45bc2]", icon: "shield", roles: PROVIDER_RUN_ROLES.slice(2, 4) },
  { label: "Optional", tone: "bg-white/10 text-white/70", icon: "globe", roles: PROVIDER_RUN_ROLES.slice(4), dashed: true },
];

function Role({ role, icon, dashed }) {
  return (
    <li
      className={`group flex gap-3 rounded-2xl border p-4 transition-colors duration-300 hover:bg-white/[0.06] ${
        dashed ? "border-dashed border-white/20" : "border-white/10 bg-white/[0.03]"
      }`}
    >
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/[0.07] text-white/70 transition-all duration-500 ease-[var(--ease-spring)] group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
        <Icon name={icon} className="h-4 w-4" />
      </span>
      <div>
        <p className="text-[0.95rem] font-extrabold text-white">{role.title}</p>
        <p className="mt-0.5 text-sm leading-relaxed text-muted">{role.body}</p>
      </div>
    </li>
  );
}

export default function ServicesTeamSection() {
  return (
    <Section
      tone="dark"
      wide
      eyebrow="Processing responsibilities"
      title="Decide who operates this payroll group."
      lead="PaytoRoll supports two pay-group services arrangements: client-run and provider-run. The payroll operation can use the same broader platform while assigning processing and approval responsibilities to different teams."
    >
      <div className="relative mt-14 grid gap-4 lg:grid-cols-[0.85fr_1.15fr] lg:gap-6">
        <div aria-hidden className="absolute left-[42.5%] top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 lg:block">
          <span className="mono grid h-12 w-12 place-items-center rounded-full border-4 border-night bg-[image:var(--grad-brand)] text-xs font-semibold text-white shadow-[var(--shadow-md)]">
            or
          </span>
        </div>

        <article className="surface flex flex-col p-7 md:p-9">
          <div className="flex items-center gap-4">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-secondary text-white">
              <Icon name="building" />
            </span>
            <div>
              <p className="mono text-[0.66rem] uppercase tracking-[0.14em] text-[#c45bc2]">Arrangement A</p>
              <h3 className="text-2xl font-extrabold text-ink">Client-run</h3>
            </div>
          </div>
          <p className="mt-6 text-lg font-bold text-white">Your organization processes and approves payroll.</p>
          <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">
            In this arrangement, the tenant’s own users are assigned to the
            payroll operation.
          </p>
          <ul className="mt-6 grid gap-2.5">
            {CLIENT_RUN_ROLES.map((role, index) => (
              <Role key={role.title} role={role} icon={index === 0 ? "user" : "check"} />
            ))}
          </ul>
          <div className="mt-auto pt-6">
            <p className="border-l-2 border-secondary pl-4 text-[0.95rem] leading-relaxed text-muted">
              This arrangement suits organizations that want to operate their own
              payroll without a bureau or PaytoRoll processing team in the middle.
            </p>
          </div>
        </article>

        <article className="surface flex flex-col p-7 md:p-9">
          <div className="flex items-center gap-4">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primary text-white">
              <Icon name="link" />
            </span>
            <div>
              <p className="mono text-[0.66rem] uppercase tracking-[0.14em] text-[#c45bc2]">Arrangement B</p>
              <h3 className="text-2xl font-extrabold text-ink">Provider-run</h3>
            </div>
          </div>
          <p className="mt-6 text-lg font-bold text-white">
            A provider processes payroll with your organization’s approval team.
          </p>
          <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">
            This arrangement separates the processing team from the customer
            approval team.
          </p>
          <div className="mt-6 grid gap-5">
            {PROVIDER_LANES.map((lane) => (
              <div key={lane.label}>
                <span className={`mono inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.62rem] uppercase tracking-[0.12em] ${lane.tone}`}>
                  <Icon name={lane.icon} className="h-3 w-3" strokeWidth={2.4} />
                  {lane.label}
                </span>
                <ul className={`mt-2.5 grid gap-2.5 ${lane.roles.length > 1 ? "md:grid-cols-2" : ""}`}>
                  {lane.roles.map((role) => (
                    <Role key={role.title} role={role} icon={lane.icon} dashed={lane.dashed} />
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-6 border-l-2 border-primary pl-4 text-[0.95rem] leading-relaxed text-muted">
            The provider-run arrangement allows the processing work, local
            partner involvement and customer approvals to be represented
            separately within the same pay group.
          </p>
        </article>
      </div>

      <ButtonLink href="/how-it-works" variant="ghost" className="mt-8">
        Compare operating models →
      </ButtonLink>
    </Section>
  );
}
