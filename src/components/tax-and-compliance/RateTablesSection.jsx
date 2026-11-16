import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import RateTableExplorer from "@/components/tax-and-compliance/RateTableExplorer";
import { RATE_TABLE_TYPES } from "@/content/tax-and-compliance";

export default function RateTablesSection() {
  return (
    <Section
      tone="tint"
      wide
      eyebrow="Rate and threshold configuration"
      title="Make room for the rate tables a jurisdiction requires."
      aside={
        <div className="space-y-4 text-base leading-relaxed text-muted">
          <p>
            Different tax regimes rely on different types of rates, bands,
            thresholds and percentages.
          </p>
          <p>
            PaytoRoll’s tax-regime model includes structures for the kinds of
            tables that may be required by a jurisdiction.
          </p>
        </div>
      }
    >
      <RateTableExplorer types={RATE_TABLE_TYPES} heading="These include table types for" />

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <p className="card-soft !bg-white/70 p-6 text-[0.95rem] leading-relaxed text-muted">
          The relevant rate-table structures depend on the jurisdiction and the
          regime being configured.
        </p>
        <p className="flex items-start gap-3 rounded-[1.25rem] border border-dashed border-primary/35 bg-primary/[0.05] p-6 text-[0.95rem] font-semibold leading-relaxed text-ink">
          <Icon name="shield" className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
          A table structure provides a place for the required information. It
          does not, by itself, establish that a country’s complete statutory rates
          or payroll calculations have been validated.
        </p>
      </div>
    </Section>
  );
}
