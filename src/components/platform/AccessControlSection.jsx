import InView from "@/components/motion/InView";
import ButtonLink from "@/components/ui/ButtonLink";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { ACCESS_CONTROLS } from "@/content/platform";

const CONTROL_ICONS = ["users", "layers", "user", "building", "link", "clock"];

const COLUMNS = ["People", "Pay", "Payroll", "Reports"];

const ROLES = [
  ["Provider admin", ["full", "full", "full", "full"]],
  ["Payroll team", ["part", "full", "full", "full"]],
  ["HR operations", ["full", "part", "none", "none"]],
  ["Finance", ["none", "none", "part", "full"]],
];

const CELL = {
  full: ["check", "bg-secondary text-white"],
  part: ["layers", "bg-warning/20 text-[#b7791f]"],
  none: ["lock", "bg-ink/[0.06] text-muted/70"],
};

function PermissionMatrix() {
  return (
    <InView threshold={0.3} aria-hidden className="surface overflow-hidden p-2" data-reveal="scale">
      <div className="flex items-center justify-between gap-3 px-4 py-3.5">
        <div>
          <p className="mono text-[0.6rem] uppercase tracking-[0.14em] text-muted">Role groups</p>
          <p className="text-base font-extrabold text-ink">Permission matrix</p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
          <Icon name="shield" className="h-3.5 w-3.5" />
          Scoped
        </span>
      </div>
      <div className="rounded-[1.1rem] bg-page p-3">
        <div className="grid grid-cols-[1.4fr_repeat(4,1fr)] gap-1.5 px-1 pb-2">
          <span />
          {COLUMNS.map((column) => (
            <span key={column} className="mono text-center text-[0.6rem] uppercase tracking-[0.1em] text-muted">
              {column}
            </span>
          ))}
        </div>
        <div className="grid gap-1.5">
          {ROLES.map(([role, cells], row) => (
            <div
              key={role}
              className="grid grid-cols-[1.4fr_repeat(4,1fr)] items-center gap-1.5 rounded-xl bg-white px-2 py-2 shadow-[var(--shadow-sm)]"
            >
              <span className="truncate pl-1 text-xs font-extrabold text-ink">{role}</span>
              {cells.map((cell, col) => {
                const [icon, tone] = CELL[cell];
                return (
                  <span key={col} className="flex justify-center">
                    <span
                      className={`grid h-7 w-7 scale-50 place-items-center rounded-lg opacity-0 transition-all duration-500 ease-[var(--ease-spring)] group-data-[inview=true]/inview:scale-100 group-data-[inview=true]/inview:opacity-100 ${tone}`}
                      style={{ transitionDelay: `${250 + (row * 4 + col) * 55}ms` }}
                    >
                      <Icon name={icon} className="h-3.5 w-3.5" strokeWidth={2.4} />
                    </span>
                  </span>
                );
              })}
            </div>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-dashed border-line px-1 pt-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[0.68rem] font-bold text-ink shadow-[var(--shadow-sm)]">
            <Icon name="plus" className="h-3 w-3 text-success" strokeWidth={2.6} />
            Override
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[0.68rem] font-bold text-ink shadow-[var(--shadow-sm)]">
            <Icon name="building" className="h-3 w-3 text-secondary-dark" />
            2 entities
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[0.68rem] font-bold text-ink shadow-[var(--shadow-sm)]">
            <Icon name="link" className="h-3 w-3 text-violet" />
            Delegate
          </span>
        </div>
      </div>
    </InView>
  );
}

export default function AccessControlSection() {
  return (
    <Section
      tone="white"
      wide
      eyebrow="Responsibility-based access"
      title="Give every user access to the work they are responsible for."
      lead="Different people need different levels of access. PaytoRoll provides controls to organize user permissions across provider and organization workspaces."
    >
      <div className="mt-14 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <PermissionMatrix />
        </div>
        <div>
          <ul data-stagger className="grid gap-3 sm:grid-cols-2">
            {ACCESS_CONTROLS.map((item, index) => (
              <li key={item.title} className="surface group !bg-page p-5 md:p-6" data-lift>
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-white text-primary shadow-[var(--shadow-sm)] transition-all duration-500 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                  <Icon name={CONTROL_ICONS[index]} className="h-[1.1rem] w-[1.1rem]" />
                </span>
                <h3 className="mt-4 text-base font-extrabold text-ink">{item.title}</h3>
                <p className="mt-2 text-[0.93rem] leading-relaxed text-muted">{item.body}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 flex max-w-2xl items-start gap-3 text-[0.95rem] leading-relaxed text-muted">
            <Icon name="shield" className="mt-0.5 h-5 w-5 shrink-0 text-secondary-dark" />
            These controls help organizations and payroll providers define access
            around the responsibilities of their teams.
          </p>
          <ButtonLink href="/security" variant="ghost" className="mt-6">
            Explore security and control →
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
