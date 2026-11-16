import InView from "@/components/motion/InView";
import ProductFrame from "@/components/product/ProductFrame";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { COMPLIANCE_CALENDAR_ITEMS } from "@/content/tax-and-compliance";

const KINDS = {
  tax: { label: "Tax filing", dot: "bg-primary", cell: "bg-primary text-white" },
  pension: { label: "Pension filing", dot: "bg-secondary", cell: "bg-secondary text-white" },
  levy: { label: "Levy filing", dot: "bg-violet", cell: "bg-violet text-white" },
  statutory: { label: "Statutory filing", dot: "bg-warning", cell: "bg-warning text-white" },
};

const DUE = { 7: "statutory", 14: "pension", 19: "tax", 22: "levy", 30: "tax" };
const OFFSET = 2;
const DAYS = Array.from({ length: 35 }, (_, index) => index - OFFSET + 1);
const ITEM_ICONS = ["file", "calendar", "building"];

export default function ComplianceCalendarsSection() {
  return (
    <Section
      wide
      eyebrow="Statutory obligations"
      title="Define the filing obligations associated with each regime."
      lead="A jurisdiction’s payroll requirements can include different filing obligations and reporting periods. The Compliance area of the regime provides a place to maintain those obligations and their associated due periods."
    >
      <div className="mt-14 grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <ol className="grid gap-3">
            {COMPLIANCE_CALENDAR_ITEMS.map((item, index) => (
              <li key={item.title} className="surface group flex gap-5 p-5 md:p-6" data-lift>
                <span className="relative grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[linear-gradient(135deg,var(--primary-soft),var(--secondary-soft))] text-primary transition-all duration-500 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:bg-primary group-hover:text-white">
                  <Icon name={ITEM_ICONS[index]} className="h-5 w-5" />
                  <span className="mono absolute -right-1.5 -top-1.5 grid h-5 w-5 place-items-center rounded-full bg-ink text-[0.55rem] font-semibold text-white">
                    {index + 1}
                  </span>
                </span>
                <div>
                  <h3 className="text-lg font-extrabold text-ink">{item.title}</h3>
                  <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted">{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-[0.95rem] leading-relaxed text-muted">
            The configured regime provides the reference structure for the relevant
            compliance requirements associated with the organization.
          </p>
        </div>

        <InView threshold={0.35}>
          <ProductFrame title="Compliance · Filing calendar">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="mono text-[0.62rem] uppercase tracking-[0.14em] text-muted">Reporting period</p>
                <p className="text-base font-extrabold text-ink">Period 06 · Monthly</p>
              </div>
              <div className="flex gap-1.5" aria-hidden>
                {["‹", "›"].map((arrow) => (
                  <span key={arrow} className="grid h-7 w-7 place-items-center rounded-lg border border-line text-sm text-muted">
                    {arrow}
                  </span>
                ))}
              </div>
            </div>

            <div aria-hidden className="mt-4 grid grid-cols-7 gap-1.5">
              {["M", "T", "W", "T", "F", "S", "S"].map((day, index) => (
                <span key={index} className="mono pb-1 text-center text-[0.6rem] text-muted">
                  {day}
                </span>
              ))}
              {DAYS.map((day, index) => {
                const kind = DUE[day];
                const valid = day > 0 && day <= 30;
                const delay = `${400 + Object.keys(DUE).indexOf(String(day)) * 160}ms`;
                return (
                  <span
                    key={index}
                    className={`relative grid aspect-square place-items-center rounded-lg text-[0.7rem] font-bold ${
                      !valid ? "opacity-0" : kind ? "text-ink" : "bg-page text-muted"
                    }`}
                  >
                    {kind ? (
                      <span
                        className={`absolute inset-0 scale-50 rounded-lg opacity-0 transition-all duration-500 ease-[var(--ease-spring)] group-data-[inview=true]/inview:scale-100 group-data-[inview=true]/inview:opacity-100 ${KINDS[kind].cell}`}
                        style={{ transitionDelay: delay }}
                      />
                    ) : null}
                    <span
                      className={`relative ${kind ? "transition-colors duration-300 group-data-[inview=true]/inview:text-white" : ""}`}
                      style={kind ? { transitionDelay: delay } : undefined}
                    >
                      {valid ? day : ""}
                    </span>
                  </span>
                );
              })}
            </div>

            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 border-t border-line pt-4">
              {Object.entries(KINDS).map(([key, kind]) => (
                <span key={key} className="flex items-center gap-1.5 text-[0.68rem] font-bold text-muted">
                  <span className={`h-2 w-2 rounded-full ${kind.dot}`} />
                  {kind.label}
                </span>
              ))}
            </div>
          </ProductFrame>
        </InView>
      </div>
    </Section>
  );
}
