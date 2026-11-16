import OrganizationPortalShot from "@/components/product/OrganizationPortalShot";
import ButtonLink from "@/components/ui/ButtonLink";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { ORG_CAPABILITIES } from "@/content/platform";

const MODULES = [
  ["users", "bg-primary/10 text-primary"],
  ["coins", "bg-secondary/15 text-secondary-dark"],
  ["clock", "bg-violet/10 text-violet"],
  ["chart", "bg-warning/15 text-[#b7791f]"],
  ["settings", "bg-ink/8 text-ink"],
];

export default function OrganizationPortalSection() {
  return (
    <Section id="organization-portal" wide>
      <div className="grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow eyebrow-primary">For organizations and payroll teams</p>
          <h2 className="section-title mt-5">
            Everything the organization needs to manage people and pay.
          </h2>
          <p className="section-lead">
            The Organization Portal is the workspace for client HR, payroll and
            finance teams. It is also where provider users work when they connect
            into a client’s business.
          </p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
            It brings everyday employee and payroll administration together with the
            configuration needed to manage an organization’s payroll operations.
          </p>
          <div className="mt-10">
            <OrganizationPortalShot />
          </div>
          <ButtonLink href="/solutions/organizations" variant="ghost" className="mt-10">
            Explore solutions for organizations →
          </ButtonLink>
        </div>

        <div data-draw-trigger className="relative">
          <div
            aria-hidden
            className="absolute bottom-10 left-[2.75rem] top-10 hidden w-0.5 -translate-x-1/2 bg-line sm:block md:left-[3rem]"
          >
            <div
              data-grow
              className="h-full w-full origin-top bg-[linear-gradient(to_bottom,var(--primary),var(--violet),var(--secondary))]"
            />
          </div>
          <div className="relative grid gap-4">
            {ORG_CAPABILITIES.map((item, index) => {
              const [icon, tone] = MODULES[index];
              return (
                <article
                  key={item.title}
                  className="surface group grid gap-5 p-6 sm:grid-cols-[auto_1fr] md:p-7"
                >
                  <span
                    className={`relative grid h-10 w-10 place-items-center rounded-xl ring-4 ring-white transition-transform duration-500 ease-[var(--ease-spring)] group-hover:scale-110 group-hover:-rotate-6 ${tone}`}
                  >
                    <Icon name={icon} className="h-[1.1rem] w-[1.1rem]" />
                  </span>
                  <div>
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="text-lg font-extrabold text-ink">{item.title}</h3>
                      <span className="mono text-xs text-muted/60 transition-colors group-hover:text-primary">
                        Module {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <p className="mt-2.5 text-[0.95rem] leading-relaxed text-muted">{item.body}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </Section>
  );
}
