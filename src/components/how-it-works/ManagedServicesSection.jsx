import BulletList from "@/components/ui/BulletList";
import ButtonLink from "@/components/ui/ButtonLink";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import StepList from "@/components/ui/StepList";
import {
  MANAGED_HANDLES,
  MANAGED_RETAINS,
  MANAGED_TEAM,
} from "@/content/how-it-works";

const HANDLE_STEPS = MANAGED_HANDLES.map((item) => {
  const [, number, title] = item.title.match(/^(\d+)\.\s*(.*)$/) ?? [null, null, item.title];
  return { ...item, title, number: number ? number.padStart(2, "0") : undefined };
});

const ROLE_STYLES = [
  ["PA", "from-secondary to-secondary-dark"],
  ["PR", "from-violet to-secondary"],
  ["CA", "from-primary to-violet"],
  ["CP", "from-primary to-[#d03f9e]"],
  ["TX", "from-ink to-violet"],
];

export default function ManagedServicesSection() {
  return (
    <Section
      id="managed-services"
      tone="tint"
      wide
      eyebrow="Our specialists. Your control."
      title="Let our payroll team manage the processing."
      lead="Managing payroll takes time, specialist knowledge and coordination across employee data, payroll calculations, review, reporting, payment and statutory obligations."
      aside={
        <p className="border-l-2 border-primary pl-5 text-base leading-relaxed text-muted">
          With PaytoRoll Managed Services, your organization can entrust the
          payroll processing operation to our specialists while keeping its own
          approval responsibilities.
        </p>
      }
    >
      <div className="mt-14 flex items-center gap-4">
        <h3 className="text-xl font-extrabold text-ink md:text-2xl">What our payroll team handles</h3>
        <span aria-hidden className="h-px flex-1 bg-line" />
        <span aria-hidden className="mono text-xs text-muted">
          {String(HANDLE_STEPS.length).padStart(2, "0")} steps
        </span>
      </div>
      <StepList steps={HANDLE_STEPS} layout="grid" className="!mt-6" />

      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <div className="surface relative overflow-hidden p-7 md:p-9">
          <div aria-hidden className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-primary/10" />
          <div className="relative flex items-center gap-4">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primary text-white">
              <Icon name="shield" />
            </span>
            <h3 className="text-xl font-extrabold text-ink">Your organization retains control</h3>
          </div>
          <p className="relative mt-5 text-[0.95rem] leading-relaxed text-muted">
            Outsourcing processing does not transfer your approval authority or
            employer responsibilities. Your organization remains responsible for:
          </p>
          <div className="relative mt-5">
            <BulletList items={MANAGED_RETAINS} tone="primary" />
          </div>
        </div>

        <div className="surface relative overflow-hidden p-7 md:p-9">
          <div aria-hidden className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-secondary/10" />
          <div className="relative flex items-center gap-4">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-secondary text-white">
              <Icon name="users" />
            </span>
            <h3 className="text-xl font-extrabold text-ink">A team assigned to your payroll</h3>
          </div>
          <ul className="relative mt-6 grid gap-2.5">
            {MANAGED_TEAM.map((role, index) => {
              const [initials, gradient] = ROLE_STYLES[index];
              const optional = index === MANAGED_TEAM.length - 1;
              return (
                <li
                  key={role.title}
                  className={`group flex items-center gap-4 rounded-2xl border bg-page px-4 py-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-[var(--shadow-sm)] ${
                    optional ? "border-dashed border-violet/35" : "border-line"
                  }`}
                >
                  <span
                    aria-hidden
                    className={`grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br text-[0.65rem] font-black text-white ring-4 ring-white transition-transform duration-500 ease-[var(--ease-spring)] group-hover:scale-110 ${gradient}`}
                  >
                    {initials}
                  </span>
                  <div>
                    <p className="text-[0.95rem] font-extrabold text-ink">{role.title}</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-muted">{role.body}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <ButtonLink href="/solutions/managed-payroll" variant="ghost" className="mt-10">
        Discuss managed payroll services →
      </ButtonLink>
    </Section>
  );
}
