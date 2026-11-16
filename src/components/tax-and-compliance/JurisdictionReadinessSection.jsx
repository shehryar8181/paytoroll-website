import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { EXAMPLE_JURISDICTIONS } from "@/content/tax-and-compliance";

const CODES = ["GB", "IE", "DE", "AE", "SA", "MY"];

export default function JurisdictionReadinessSection() {
  return (
    <Section
      tone="tint"
      wide
      eyebrow="Multi-jurisdiction design"
      title="A framework for configuring payroll across jurisdictions."
      aside={
        <div className="space-y-4 text-base leading-relaxed text-muted">
          <p>
            PaytoRoll is built as a multi-country, multi-jurisdiction payroll
            platform.
          </p>
          <p>
            Its configurable regime model provides structures for representing
            different tax, statutory and local requirements.
          </p>
        </div>
      }
    >
      <div className="mt-14 grid items-start gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="surface relative overflow-hidden p-7 md:p-9">
          <div aria-hidden className="bg-dots mask-radial absolute inset-0 opacity-70" />
          <div className="relative">
            <h3 className="max-w-xl text-xl font-extrabold text-ink">
              The product prototypes and examples have included jurisdictions such as
            </h3>
            <ul className="mt-7 grid grid-cols-2 gap-3 md:grid-cols-3">
              {EXAMPLE_JURISDICTIONS.map((name, index) => (
                <li
                  key={name}
                  className="group relative overflow-hidden rounded-2xl border border-line bg-white p-4 transition-all duration-500 ease-[var(--ease-out)] hover:-translate-y-1 hover:border-primary/30 hover:shadow-[var(--shadow-md)]"
                >
                  <span
                    aria-hidden
                    className="block text-3xl font-black tracking-[-0.04em] text-ink/15 transition-colors duration-500 group-hover:text-primary"
                  >
                    {CODES[index]}
                  </span>
                  <span className="mt-2 block text-[0.92rem] font-bold leading-snug text-ink">{name}</span>
                  <span aria-hidden className="mono mt-3 inline-flex rounded-full bg-page px-2 py-0.5 text-[0.58rem] uppercase tracking-[0.1em] text-muted">
                    Example
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-7 text-[0.95rem] leading-relaxed text-muted">
              Examples within the product include UK-style PAYE, National Insurance
              and year-end or leaver certificates, as well as Malaysian statutory
              filing references.
            </p>
          </div>
        </div>

        <div className="grid gap-4">
          <p className="flex items-start gap-3 rounded-[1.35rem] border border-dashed border-primary/35 bg-white/70 p-6 text-[0.95rem] font-semibold leading-relaxed text-ink">
            <Icon name="shield" className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
            These examples demonstrate the types of jurisdictional information the
            product is designed to represent. They are not a confirmed list of
            countries where PaytoRoll currently provides fully operational managed
            payroll services.
          </p>
          <p className="flex items-start gap-3 rounded-[1.35rem] border border-line bg-white/70 p-6 text-[0.95rem] leading-relaxed text-muted">
            <Icon name="settings" className="mt-0.5 h-5 w-5 shrink-0 text-secondary-dark" />
            Each jurisdiction’s regime, calculations, filing requirements and
            operational arrangements need to be configured and validated for the
            relevant engagement.
          </p>
        </div>
      </div>
    </Section>
  );
}
