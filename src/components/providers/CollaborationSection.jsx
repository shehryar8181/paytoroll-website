import ButtonLink from "@/components/ui/ButtonLink";
import Icon from "@/components/ui/Icon";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import Section from "@/components/ui/Section";
import { COLLABORATION } from "@/content/providers";

const TEAMS = [
  { icon: "users", badge: "bg-secondary text-white", label: "Processes", card: "surface !bg-page" },
  { icon: "globe", badge: "bg-violet text-white", label: "Optional", card: "surface !border-dashed !border-violet/40 !bg-violet/[0.04]" },
  { icon: "shield", badge: "bg-primary text-white", label: "Approves", card: "surface !bg-page" },
];

export default function CollaborationSection() {
  const teams = COLLABORATION.slice(0, 3);
  const employees = COLLABORATION[3];

  return (
    <Section
      tone="white"
      wide
      eyebrow="Provider and client collaboration"
      title="Your team processes payroll. Your clients retain their responsibilities."
      lead="A payroll service works best when processing responsibilities and customer approvals are clearly defined. PaytoRoll separates the provider’s processing team from the client’s approval team at the pay-group level."
    >
      <div data-draw-trigger className="relative mt-14">
        <div aria-hidden className="absolute left-[16%] right-[16%] top-[3.25rem] hidden h-0.5 rounded-full bg-line md:block">
          <div
            data-grow="x"
            className="h-full w-full origin-left rounded-full bg-[linear-gradient(90deg,var(--secondary),var(--violet)_50%,var(--primary))]"
          />
        </div>
        <div className="relative grid gap-4 md:grid-cols-3">
          {teams.map((item, index) => {
            const team = TEAMS[index];
            return (
              <article key={item.title} className={`group flex flex-col p-6 md:p-7 ${team.card}`}>
                <div className="flex items-center justify-between">
                  <span
                    className={`grid h-12 w-12 place-items-center rounded-2xl shadow-[var(--shadow-sm)] transition-transform duration-500 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:scale-110 ${team.badge}`}
                  >
                    <Icon name={team.icon} />
                  </span>
                  <span className="mono text-[0.62rem] uppercase tracking-[0.14em] text-muted">{team.label}</span>
                </div>
                <h3 className="mt-6 text-lg font-extrabold text-ink">{item.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{item.body}</p>
              </article>
            );
          })}
        </div>
      </div>

      <article className="surface group mt-4 grid items-center gap-8 overflow-hidden p-6 md:grid-cols-[1.2fr_0.8fr] md:p-9">
        <div>
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[image:var(--grad-brand)] text-white transition-transform duration-500 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:scale-110">
            <Icon name="user" />
          </span>
          <h3 className="mt-6 text-2xl font-extrabold text-ink">{employees.title}</h3>
          <p className="mt-2.5 max-w-xl text-base leading-relaxed text-muted">{employees.body}</p>
          <ButtonLink href="/how-it-works" variant="ghost" className="mt-7">
            Explore how payroll teams work together →
          </ButtonLink>
        </div>
        <ImagePlaceholder label="Employee Self-Service connected to provider and organization" ratio="16 / 10" />
      </article>
    </Section>
  );
}
