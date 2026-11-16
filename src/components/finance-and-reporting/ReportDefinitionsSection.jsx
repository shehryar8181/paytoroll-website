import ProductFrame from "@/components/product/ProductFrame";
import Section from "@/components/ui/Section";
import { REPORT_DEFINITION_ITEMS } from "@/content/finance-and-reporting";

const FIELDS = [
  ["employee.number", "Employee no.", "Text", "01"],
  ["employee.name", "Employee", "Text", "02"],
  ["segment.cost_centre", "Cost centre", "Code", "03"],
  ["pay.gross", "Gross pay", "0,000.00", "04"],
  ["pay.net", "Net pay", "0,000.00", "05"],
];

function Marker({ n }) {
  return (
    <span className="mono grid h-4 w-4 shrink-0 place-items-center rounded-full bg-primary text-[0.5rem] font-semibold text-white">
      {n}
    </span>
  );
}

export default function ReportDefinitionsSection() {
  return (
    <Section
      tone="dark"
      wide
      eyebrow="Report configuration"
      title="Define the information your reports should contain."
      lead="Different teams need different views of organizational and payroll information. PaytoRoll’s reporting setup allows organizations to configure report definitions around selected information and presentation requirements."
    >
      <div className="mt-14 grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
        <div className="lg:sticky lg:top-28">
          <ProductFrame title="Reporting setup · Report definition">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="mono text-[0.6rem] uppercase tracking-[0.12em] text-muted">Report</p>
                <p className="text-base font-extrabold text-ink">Payroll cost by cost centre</p>
              </div>
              <span className="flex items-center gap-2 text-[0.7rem] font-bold text-ink">
                <Marker n={5} />
                Active
                <span className="relative h-5 w-9 rounded-full bg-success">
                  <span className="absolute left-0.5 top-0.5 h-4 w-4 translate-x-4 rounded-full bg-white shadow" />
                </span>
              </span>
            </div>

            <div className="mt-4 overflow-x-auto rounded-xl border border-line">
              <div className="min-w-[30rem]">
                <div className="mono grid grid-cols-[1.4rem_1.5fr_1.2fr_0.9fr_0.6fr] items-center gap-3 bg-page px-3 py-2.5 text-[0.58rem] uppercase tracking-[0.12em] text-muted">
                  <span />
                  <span className="flex items-center gap-1.5"><Marker n={1} />Field</span>
                  <span className="flex items-center gap-1.5"><Marker n={2} />Label</span>
                  <span className="flex items-center gap-1.5"><Marker n={3} />Format</span>
                  <span className="flex items-center gap-1.5"><Marker n={4} />Order</span>
                </div>
                {FIELDS.map(([field, labelText, format, order], index) => (
                  <div
                    key={field}
                    className={`grid grid-cols-[1.4rem_1.5fr_1.2fr_0.9fr_0.6fr] items-center gap-3 border-t border-line px-3 py-2.5 text-[0.74rem] transition-all duration-300 hover:bg-primary/[0.04] ${
                      index === 2 ? "relative z-10 -mx-1 rounded-lg bg-white shadow-[var(--shadow-md)] ring-1 ring-primary/30" : ""
                    }`}
                  >
                    <span className="grid grid-cols-2 gap-0.5 opacity-40">
                      {Array.from({ length: 6 }, (_, dot) => (
                        <span key={dot} className="h-1 w-1 rounded-full bg-ink" />
                      ))}
                    </span>
                    <span className="mono truncate text-muted">{field}</span>
                    <span className="truncate rounded-md border border-line bg-white px-2 py-1 font-bold text-ink">{labelText}</span>
                    <span className="mono truncate text-muted">{format}</span>
                    <span className="mono font-semibold text-ink">{order}</span>
                  </div>
                ))}
              </div>
            </div>
          </ProductFrame>
        </div>

        <div>
          <ol className="grid gap-3">
            {REPORT_DEFINITION_ITEMS.map((item, index) => (
              <li key={item.title} className="surface group flex gap-4 p-5 md:p-6">
                <span className="mono grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary text-xs font-semibold text-white transition-transform duration-500 ease-[var(--ease-spring)] group-hover:scale-110">
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-lg font-extrabold text-ink">{item.title}</h3>
                  <p className="mt-1 text-[0.93rem] leading-relaxed text-muted">{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-[0.95rem] leading-relaxed text-muted">
            This configuration provides a structured way to define the information
            and presentation of organizational reports.
          </p>
        </div>
      </div>
    </Section>
  );
}
