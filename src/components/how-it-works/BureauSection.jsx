import GlobalPortalShot from "@/components/product/GlobalPortalShot";
import ButtonLink from "@/components/ui/ButtonLink";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { BUREAU_CAPABILITIES } from "@/content/how-it-works";

const CAPABILITY_ICONS = ["building", "link", "users", "globe", "shield"];

export default function BureauSection() {
  return (
    <Section
      id="bureau"
      tone="white"
      wide
      eyebrow="Built for payroll service providers"
      title="Run payroll for your clients with one connected platform."
      lead="Payroll bureaus manage multiple organizations, employees, payroll calendars and processing responsibilities."
      aside={
        <div className="space-y-3 border-l-2 border-secondary pl-5 text-base leading-relaxed text-muted">
          <p>
            PaytoRoll gives bureaus a connected platform for managing those client
            operations without treating every organization as an isolated system.
          </p>
          <p>
            Your bureau subscribes to PaytoRoll and operates payroll using its own
            team.
          </p>
        </div>
      }
    >
      <div className="mt-14 grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <GlobalPortalShot showCaption={false} />
        </div>

        <ul data-stagger className="grid gap-3">
          {BUREAU_CAPABILITIES.map((item, index) => (
            <li
              key={item.title}
              className="surface group grid gap-4 !bg-page p-5 sm:grid-cols-[auto_1fr_auto] sm:items-center md:p-6"
              data-lift
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-white text-primary shadow-[var(--shadow-sm)] transition-all duration-500 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                <Icon name={CAPABILITY_ICONS[index]} className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-base font-extrabold text-ink md:text-lg">{item.title}</h3>
                <p className="mt-1.5 text-[0.93rem] leading-relaxed text-muted">{item.body}</p>
              </div>
              <span aria-hidden className="mono hidden text-xs text-muted/50 transition-colors group-hover:text-primary sm:block">
                {String(index + 1).padStart(2, "0")}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-10 grid overflow-hidden rounded-[1.5rem] border border-line text-base font-extrabold leading-snug md:grid-cols-2 md:text-lg">
        <span className="flex items-center gap-4 bg-secondary/10 p-6 text-ink md:p-7">
          <span aria-hidden className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-secondary text-white">
            <Icon name="users" className="h-5 w-5" />
          </span>
          Your bureau performs the processing work.
        </span>{" "}
        <span className="flex items-center gap-4 bg-primary/[0.07] p-6 text-ink md:p-7">
          <span aria-hidden className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary text-white">
            <Icon name="shield" className="h-5 w-5" />
          </span>
          The client retains its assigned approval responsibilities.
        </span>
      </p>

      <ButtonLink href="/solutions/payroll-providers" variant="ghost" className="mt-8">
        Explore PaytoRoll for payroll bureaus →
      </ButtonLink>
    </Section>
  );
}
