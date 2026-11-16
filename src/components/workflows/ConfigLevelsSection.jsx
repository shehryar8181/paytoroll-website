import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { CONFIG_LEVELS } from "@/content/workflows";

const PATTERNS = ["Forms", "Logics", "Workflows", "Triggers", "Uploads", "Field validation"];
const ORGS = ["Organization A", "Organization B", "Organization C"];
const ROUTE_COUNTS = [3, 2, 4];

export default function ConfigLevelsSection() {
  const [provider, organization] = CONFIG_LEVELS;

  return (
    <Section
      tone="white"
      wide
      eyebrow="Configuration at two levels"
      title="Shared configuration principles. Client-specific processes."
      lead="Payroll providers and organizations may need to configure workflows at different levels. PaytoRoll’s configuration model supports both provider-level and organization-level workflow structures."
    >
      <div data-draw-trigger className="mt-14 grid gap-4">
        <article className="surface overflow-hidden !bg-page p-7 md:p-9">
          <div aria-hidden className="orb -right-20 -top-24 h-64 w-64 bg-primary/15" />
          <div className="relative grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-center">
            <div>
              <div className="flex items-center gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primary text-white">
                  <Icon name="globe" />
                </span>
                <div>
                  <p className="mono text-[0.66rem] uppercase tracking-[0.14em] text-primary">Level 01 · Provider</p>
                  <h3 className="text-xl font-extrabold text-ink">{provider.title}</h3>
                </div>
              </div>
              <p className="mt-5 text-[0.95rem] leading-relaxed text-muted">{provider.body}</p>
            </div>
            <ul aria-hidden className="flex flex-wrap gap-2">
              {PATTERNS.map((pattern) => (
                <li
                  key={pattern}
                  className="flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-2 text-sm font-bold text-ink shadow-[var(--shadow-sm)] transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  {pattern}
                </li>
              ))}
            </ul>
          </div>
        </article>

        <div aria-hidden className="relative mx-auto grid h-14 w-full max-w-3xl grid-cols-3">
          {ORGS.map((org) => (
            <span key={org} className="relative mx-auto h-full w-0.5 bg-line">
              <span data-grow className="block h-full w-full origin-top bg-[linear-gradient(to_bottom,var(--primary),var(--secondary))]" />
            </span>
          ))}
        </div>

        <article className="surface overflow-hidden !bg-page p-7 md:p-9">
          <div aria-hidden className="orb -bottom-24 -left-20 h-64 w-64 bg-secondary/15" />
          <div className="relative grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-center">
            <div aria-hidden className="grid grid-cols-3 gap-2 lg:order-last">
              {ORGS.map((org, index) => (
                <div
                  key={org}
                  className="rounded-2xl border border-line bg-white p-3 shadow-[var(--shadow-sm)] transition-transform duration-500 ease-[var(--ease-spring)] hover:-translate-y-1"
                >
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-secondary/15 text-secondary-dark">
                    <Icon name="building" className="h-4 w-4" />
                  </span>
                  <p className="mt-2 truncate text-[0.72rem] font-extrabold text-ink">{org}</p>
                  <div className="mt-2 grid gap-1">
                    {Array.from({ length: ROUTE_COUNTS[index] }, (_, line) => (
                      <span key={line} className="flex items-center gap-1">
                        <span className="h-1 w-1 rounded-full bg-secondary" />
                        <span className="h-1 flex-1 rounded-full bg-ink/8" />
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div>
              <div className="flex items-center gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-secondary text-white">
                  <Icon name="building" />
                </span>
                <div>
                  <p className="mono text-[0.66rem] uppercase tracking-[0.14em] text-secondary-dark">Level 02 · Organization</p>
                  <h3 className="text-xl font-extrabold text-ink">{organization.title}</h3>
                </div>
              </div>
              <p className="mt-5 text-[0.95rem] leading-relaxed text-muted">{organization.body}</p>
            </div>
          </div>
        </article>
      </div>

      <p className="mt-8 flex max-w-4xl items-start gap-3 rounded-[1.5rem] border border-dashed border-line p-6 text-[0.95rem] font-semibold leading-relaxed text-ink">
        <Icon name="link" className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
        The provider can establish patterns, while the client manages its own
        relevant workflow arrangements.
      </p>
    </Section>
  );
}
