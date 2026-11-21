import ButtonLink from "@/components/ui/ButtonLink";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { COMPLIANCE_ITEMS } from "@/content/payroll-cycle";

const FILINGS = [
  ["Monthly tax return", "Oct 2026", "19 Nov", "—", "Due", "bg-warning/15 text-[#b7791f]"],
  ["Pension contributions", "Oct 2026", "22 Nov", "14 Nov", "Filed", "bg-success/15 text-success"],
  ["Apprenticeship levy", "Oct 2026", "22 Nov", "14 Nov", "Filed", "bg-success/15 text-success"],
  ["Employer declaration", "Q3 2026", "30 Nov", "—", "Draft", "bg-ink/[0.06] text-muted"],
];

const REGIME_PARTS = ["Components", "Formulas", "Certificates", "Declarations", "Obligations"];

export default function ComplianceSection() {
  const [regime, filingDesk, ...documents] = COMPLIANCE_ITEMS;

  return (
    <Section
      wide
      eyebrow="Statutory outputs"
      title="Keep filing obligations and payroll documents visible."
      lead="Payroll compliance involves both configuring the relevant jurisdictional rules and managing the outputs associated with each payroll period. PaytoRoll separates these two areas."
    >
      <div className="mt-14 grid gap-4 lg:grid-cols-[0.8fr_1.2fr]">
        <article className="theme-dark relative flex flex-col overflow-hidden rounded-[1.75rem] p-7 md:p-9">
          <div aria-hidden className="bg-grid mask-radial pointer-events-none absolute inset-0 opacity-60" />
          <div aria-hidden className="orb -right-16 -top-16 h-56 w-56 bg-primary/40" />
          <div className="relative">
            <span className="mono rounded-full bg-white/10 px-3 py-1 text-[0.62rem] uppercase tracking-[0.14em] text-[#c45bc2]">
              Rules
            </span>
            <span className="mt-6 grid h-12 w-12 place-items-center rounded-2xl bg-[linear-gradient(135deg,var(--primary),var(--violet))] text-white">
              <Icon name="globe" />
            </span>
            <h3 className="mt-5 text-2xl font-extrabold text-ink">{regime.title}</h3>
            <p className="mt-3 text-base leading-relaxed text-muted">{regime.body}</p>
          </div>
          <div aria-hidden className="relative mt-auto flex flex-wrap gap-2 pt-8">
            {REGIME_PARTS.map((part) => (
              <span
                key={part}
                className="rounded-full border border-white/15 bg-white/[0.05] px-3 py-1.5 text-xs font-bold text-white/75 transition-colors hover:border-[#c45bc2]/50 hover:text-white"
              >
                {part}
              </span>
            ))}
          </div>
        </article>

        <div className="grid gap-4">
          <article className="surface overflow-hidden p-6 md:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="max-w-xl">
                <span className="mono rounded-full bg-secondary/15 px-3 py-1 text-[0.62rem] uppercase tracking-[0.14em] text-secondary-dark">
                  Outputs
                </span>
                <h3 className="mt-4 text-xl font-extrabold text-ink">{filingDesk.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{filingDesk.body}</p>
              </div>
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary">
                <Icon name="calendar" className="h-5 w-5" />
              </span>
            </div>
            <div aria-hidden className="mt-6 overflow-x-auto rounded-2xl border border-line">
              <div className="min-w-[32rem]">
                <div className="mono grid grid-cols-[1.6fr_0.8fr_0.7fr_0.7fr_0.7fr] gap-3 bg-page px-4 py-2.5 text-[0.58rem] uppercase tracking-[0.12em] text-muted">
                  <span>Obligation</span>
                  <span>Period</span>
                  <span>Due</span>
                  <span>Filed</span>
                  <span>Status</span>
                </div>
                {FILINGS.map(([name, period, due, filed, status, tone]) => (
                  <div
                    key={name}
                    className="grid grid-cols-[1.6fr_0.8fr_0.7fr_0.7fr_0.7fr] items-center gap-3 border-t border-line px-4 py-2.5 text-[0.78rem] transition-colors hover:bg-primary/[0.03]"
                  >
                    <span className="font-bold text-ink">{name}</span>
                    <span className="mono text-[0.68rem] text-muted">{period}</span>
                    <span className="mono text-[0.68rem] text-muted">{due}</span>
                    <span className="mono text-[0.68rem] text-muted">{filed}</span>
                    <span className={`mono w-fit rounded-full px-2 py-0.5 text-[0.6rem] font-semibold ${tone}`}>{status}</span>
                  </div>
                ))}
              </div>
            </div>
          </article>

          <div className="grid gap-4 md:grid-cols-2">
            {documents.map((item, index) => (
              <article key={item.title} className="surface group p-6 md:p-7">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-[linear-gradient(135deg,var(--primary-soft),var(--secondary-soft))] text-primary transition-all duration-500 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                  <Icon name={index === 0 ? "file" : "check"} className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-lg font-extrabold text-ink">{item.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-col items-start justify-between gap-6 rounded-[1.5rem] border border-dashed border-line p-6 md:flex-row md:items-center">
        <p className="flex max-w-3xl items-start gap-3 text-[0.95rem] leading-relaxed text-muted">
          <Icon name="shield" className="mt-0.5 h-5 w-5 shrink-0 text-secondary-dark" />
          The filing and certificate experience provides a place to track the
          relevant obligations and outputs. Actual government submission
          arrangements depend on the jurisdiction and agreed operating model.
        </p>
        <ButtonLink href="/tax-and-compliance" variant="ghost" className="shrink-0">
          Explore tax and compliance →
        </ButtonLink>
      </div>
    </Section>
  );
}
