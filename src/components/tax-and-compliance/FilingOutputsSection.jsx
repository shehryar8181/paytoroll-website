import ProductFrame from "@/components/product/ProductFrame";
import ButtonLink from "@/components/ui/ButtonLink";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { FILING_OUTPUTS } from "@/content/tax-and-compliance";

const STATUS = {
  Filed: "bg-success/12 text-success",
  Submitted: "bg-secondary/15 text-secondary-dark",
  Due: "bg-warning/15 text-[#b45309]",
  Draft: "bg-ink/6 text-muted",
};

const FILINGS = [
  ["Tax filing", "P06", "19 Jul", "Filed"],
  ["Pension filing", "P06", "22 Jul", "Submitted"],
  ["Levy filing", "P06", "25 Jul", "Due"],
  ["Statutory filing", "P06", "30 Jul", "Draft"],
];

const ITEM_ICONS = ["calendar", "file", "chart", "shield", "check", "flow"];

export default function FilingOutputsSection() {
  return (
    <Section
      tone="white"
      wide
      eyebrow="Payroll cycle compliance"
      title="Follow filing activities and documents through payroll operations."
      lead="Tax-regime configuration defines the rule structures. The payroll cycle provides the separate area for handling associated filing activities and outputs."
    >
      <div className="mt-14 grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <div className="lg:sticky lg:top-28">
          <ProductFrame title="Payroll cycle · Compliance">
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-xl bg-page p-3.5">
                <p className="mono text-[0.6rem] uppercase tracking-[0.12em] text-muted">Certificates generated</p>
                <p className="mt-1 text-2xl font-black tracking-tight text-ink" data-count="248">248</p>
              </div>
              <div className="rounded-xl bg-page p-3.5">
                <p className="mono text-[0.6rem] uppercase tracking-[0.12em] text-muted">Published</p>
                <p className="mt-1 text-2xl font-black tracking-tight text-primary" data-count="241">241</p>
              </div>
            </div>

            <div className="mt-4 overflow-hidden rounded-xl border border-line">
              <div className="mono grid grid-cols-[1.5fr_0.6fr_0.8fr_1fr] gap-3 bg-page px-4 py-2.5 text-[0.6rem] uppercase tracking-[0.12em] text-muted">
                <span>Obligation</span>
                <span>Period</span>
                <span>Due</span>
                <span className="text-right">Status</span>
              </div>
              {FILINGS.map(([name, period, due, status]) => (
                <div
                  key={name}
                  className="grid grid-cols-[1.5fr_0.6fr_0.8fr_1fr] items-center gap-3 border-t border-line px-4 py-3 text-[0.8rem] transition-colors duration-300 hover:bg-page"
                >
                  <span className="font-bold text-ink">{name}</span>
                  <span className="mono text-muted">{period}</span>
                  <span className="mono text-muted">{due}</span>
                  <span className="text-right">
                    <span className={`inline-flex rounded-full px-2.5 py-1 text-[0.66rem] font-bold ${STATUS[status]}`}>
                      {status}
                    </span>
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4">
              <div className="flex items-center justify-between text-[0.7rem] font-bold text-muted">
                <span>Submission tracking</span>
                <span className="mono">2 / 4</span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-ink/5">
                <div data-grow="x" className="h-full w-1/2 origin-left rounded-full bg-[image:var(--grad-brand)]" />
              </div>
            </div>
          </ProductFrame>
        </div>

        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          {FILING_OUTPUTS.map((item, index) => (
            <li key={item.title} className="surface group !bg-page p-5 md:p-6" data-lift>
              <div className="flex items-center justify-between">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-white text-primary shadow-[var(--shadow-sm)] transition-all duration-500 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:bg-primary group-hover:text-white">
                  <Icon name={ITEM_ICONS[index]} className="h-5 w-5" />
                </span>
                <span className="mono text-xs text-muted/60">{String(index + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="mt-5 text-lg font-extrabold leading-snug text-ink">{item.title}</h3>
              <p className="mt-2 text-[0.93rem] leading-relaxed text-muted">{item.body}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-[1.5rem] border border-dashed border-line p-6 md:flex-row md:items-center">
        <p className="flex max-w-3xl items-start gap-3 text-[0.95rem] text-muted">
          <Icon name="globe" className="mt-0.5 h-5 w-5 shrink-0 text-secondary-dark" />
          Actual government submission arrangements depend on the jurisdiction and
          the agreed operating model.
        </p>
        <ButtonLink href="/payroll-cycle" variant="ghost" className="shrink-0">
          Explore the payroll cycle →
        </ButtonLink>
      </div>
    </Section>
  );
}
