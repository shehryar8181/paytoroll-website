import InView from "@/components/motion/InView";
import ButtonLink from "@/components/ui/ButtonLink";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { GLOBAL_CAPABILITIES, GLOBAL_SETTINGS } from "@/content/platform";

const CAPABILITY_ICONS = ["building", "users", "globe"];
const SETTING_ICONS = ["coins", "calendar", "file", "chart", "lock"];

export default function GlobalPortalSection() {
  return (
    <Section
      id="global-portal"
      tone="white"
      wide
      eyebrow="For payroll providers"
      title="Manage clients, entities and provider operations from one place."
      lead="The Global Portal is the provider’s central workspace for managing client organizations, legal entities, provider users and shared payroll configuration."
      aside={
        <p className="border-l-2 border-secondary pl-5 text-base leading-relaxed text-muted">
          Instead of treating every client as a separate operation, provider teams
          can manage their client relationships and organization access within one
          connected environment.
        </p>
      }
    >
      <div className="mt-14 grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="grid gap-4">
          {GLOBAL_CAPABILITIES.map((item, index) => (
            <article
              key={item.title}
              className="surface group grid gap-5 !bg-page p-6 sm:grid-cols-[auto_1fr] md:p-7"
            >
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[linear-gradient(135deg,var(--primary-soft),var(--secondary-soft))] text-primary transition-all duration-500 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                <Icon name={CAPABILITY_ICONS[index]} />
              </span>
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-lg font-extrabold text-ink">{item.title}</h3>
                  <span className="mono text-xs text-muted/60 transition-colors group-hover:text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="mt-2.5 text-[0.95rem] leading-relaxed text-muted">{item.body}</p>
              </div>
            </article>
          ))}
        </div>

        <InView
          threshold={0.3}
          className="surface relative overflow-hidden p-2 lg:sticky lg:top-28 lg:self-start"
        >
          <div aria-hidden className="orb -right-16 -top-16 h-56 w-56 bg-secondary/20" />
          <div className="relative px-5 pb-4 pt-5">
            <p className="mono text-[0.62rem] uppercase tracking-[0.14em] text-secondary-dark">
              Global settings
            </p>
            <h3 className="mt-2 text-xl font-extrabold text-ink">
              Maintain shared operational settings
            </h3>
            <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">
              Manage shared information and configuration used across organizations:
            </p>
          </div>
          <ul className="relative grid gap-1.5 rounded-[1.1rem] bg-page p-2.5">
            {GLOBAL_SETTINGS.map((setting, index) => (
              <li
                key={setting}
                className="group flex items-center gap-3 rounded-xl bg-white px-3 py-3 shadow-[var(--shadow-sm)] transition-transform duration-300 hover:translate-x-1"
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-secondary/12 text-secondary-dark transition-colors group-hover:bg-secondary group-hover:text-white">
                  <Icon name={SETTING_ICONS[index]} className="h-4 w-4" />
                </span>
                <span className="flex-1 text-sm font-bold leading-snug text-ink">{setting}</span>
                <span
                  aria-hidden
                  className="relative h-5 w-9 shrink-0 rounded-full bg-line transition-colors duration-500 group-data-[inview=true]/inview:bg-secondary"
                  style={{ transitionDelay: `${300 + index * 120}ms` }}
                >
                  <span
                    className="absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform duration-500 ease-[var(--ease-spring)] group-data-[inview=true]/inview:translate-x-4"
                    style={{ transitionDelay: `${300 + index * 120}ms` }}
                  />
                </span>
              </li>
            ))}
          </ul>
        </InView>
      </div>

      <ButtonLink href="/solutions/payroll-providers" variant="ghost" className="mt-10">
        Explore solutions for payroll providers →
      </ButtonLink>
    </Section>
  );
}
