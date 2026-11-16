import ProductFrame from "@/components/product/ProductFrame";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { INTEGRATION_ITEMS } from "@/content/data-input";

const ICONS = ["plug", "link", "clock"];

const CONNECTION = [
  ["Host", "sftp.acme-hr.example"],
  ["Port", "22"],
  ["Credentials", "••••••••••"],
];

export default function IntegrationsSection() {
  const steps = INTEGRATION_ITEMS.slice(0, 3);
  const example = INTEGRATION_ITEMS[3];

  return (
    <Section
      wide
      eyebrow="Connected data sources"
      title="Configure how information is received from external systems."
      lead="Organizations may already maintain employee and payroll information in other business systems. PaytoRoll’s data-input configuration includes a vendor and plugin model for connecting external data sources."
    >
      <div className="mt-14 grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <ProductFrame title="Data input · Integrations">
          <div className="grid gap-3 sm:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-2xl border border-line bg-page p-3">
              <p className="mono px-1 text-[0.58rem] uppercase tracking-[0.14em] text-muted">Vendor</p>
              <ul className="mt-2 grid gap-1">
                {["Workday", "Generic SFTP", "Custom plugin"].map((vendor, index) => (
                  <li
                    key={vendor}
                    className={`flex items-center gap-2 rounded-xl px-2.5 py-2 text-[0.78rem] font-bold ${
                      index === 0 ? "bg-white text-ink shadow-[var(--shadow-sm)]" : "text-muted"
                    }`}
                  >
                    <span className={`h-2 w-2 rounded-full ${index === 0 ? "bg-violet" : "bg-ink/15"}`} />
                    {vendor}
                    {index === 0 ? <Icon name="check" className="ml-auto h-3.5 w-3.5 text-violet" strokeWidth={2.6} /> : null}
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid gap-2">
              {CONNECTION.map(([label, value]) => (
                <div key={label} className="rounded-xl border border-line bg-white px-3 py-2">
                  <p className="mono text-[0.55rem] uppercase tracking-[0.12em] text-muted">{label}</p>
                  <p className="mono truncate text-[0.75rem] font-semibold text-ink">{value}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-white p-3.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-secondary/15 text-secondary-dark">
              <Icon name="clock" className="h-4 w-4" />
            </span>
            <div className="flex-1">
              <p className="text-[0.8rem] font-extrabold text-ink">SFTP schedule</p>
              <p className="mono text-[0.58rem] text-muted">Weekdays · download 02:00 · import 02:15</p>
            </div>
            <span className="mono inline-flex items-center gap-1.5 rounded-full bg-success/15 px-2.5 py-1 text-[0.6rem] font-semibold text-success">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-success" />
              Active
            </span>
          </div>
        </ProductFrame>

        <div>
          <ol className="grid gap-5">
            {steps.map((item, index) => (
              <li key={item.title} className="group flex gap-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line bg-white text-primary shadow-[var(--shadow-sm)] transition-all duration-500 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:scale-110 group-hover:border-primary group-hover:bg-primary group-hover:text-white">
                  <Icon name={ICONS[index]} className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-lg font-extrabold text-ink">{item.title}</h3>
                  <p className="mt-1 text-[0.95rem] leading-relaxed text-muted">{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <article className="surface mt-8 overflow-hidden p-6 md:p-7">
            <div aria-hidden className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-violet/10" />
            <span className="mono relative rounded-full bg-violet/10 px-2.5 py-1 text-[0.62rem] uppercase tracking-[0.14em] text-violet">
              Example
            </span>
            <h3 className="relative mt-4 text-lg font-extrabold text-ink">{example.title}</h3>
            <p className="relative mt-2 text-[0.95rem] leading-relaxed text-muted">{example.body}</p>
          </article>
        </div>
      </div>
    </Section>
  );
}
