import ButtonLink from "@/components/ui/ButtonLink";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { CYCLE_REPORTING_ITEMS } from "@/content/finance-and-reporting";

const STAGES = [
  "Pre-payroll",
  "Data",
  "Approval",
  "Reporting",
  "Payment",
  "Disburse",
  "Payslips",
  "Documents",
  "Post",
  "Filing",
];

const HIGHLIGHT = { 3: "During payroll", 8: "After close" };
const ITEM_ICONS = ["chart", "layers", "file", "settings", "calendar"];

export default function CycleReportingSection() {
  return (
    <Section
      tone="white"
      wide
      eyebrow="Payroll reporting"
      title="Keep reporting connected to payroll operations."
      lead="Payroll reporting is not limited to the end of a payroll run. Different outputs are associated with different points in the payroll process. PaytoRoll’s designed payroll-cycle experience includes reporting activities during and after payroll processing."
    >
      <div aria-hidden data-draw-trigger className="relative mt-14 overflow-x-auto pb-2">
        <div className="relative min-w-[44rem] px-2 pt-8">
          <span className="absolute left-6 right-6 top-[3.1rem] h-0.5 bg-line">
            <span data-grow="x" className="block h-full origin-left bg-[image:var(--grad-brand)]" />
          </span>
          <div className="relative grid grid-cols-10">
            {STAGES.map((stage, index) => {
              const label = HIGHLIGHT[index];
              return (
                <div key={stage} className="relative flex flex-col items-center gap-2">
                  {label ? (
                    <span className="mono absolute -top-8 whitespace-nowrap rounded-full bg-primary px-2.5 py-1 text-[0.58rem] font-semibold uppercase tracking-[0.1em] text-white">
                      {label}
                    </span>
                  ) : null}
                  <span
                    className={`mono relative grid h-9 w-9 place-items-center rounded-full border text-[0.66rem] font-semibold ${
                      label
                        ? "border-primary bg-primary text-white shadow-[0_10px_24px_-8px_rgba(163,26,161,0.7)]"
                        : "border-line bg-white text-muted"
                    }`}
                  >
                    {label ? <span className="absolute inset-0 animate-ping rounded-full bg-primary/25 [animation-duration:2.4s]" /> : null}
                    {index + 1}
                  </span>
                  <span className={`text-[0.7rem] font-bold ${label ? "text-ink" : "text-muted"}`}>{stage}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-6">
        {CYCLE_REPORTING_ITEMS.map((item, index) => (
          <article
            key={item.title}
            className={`surface group flex flex-col !bg-page p-6 md:p-7 ${index < 3 ? "md:col-span-2" : "md:col-span-3"}`}
          >
            <div className="flex items-center justify-between">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-white text-primary shadow-[var(--shadow-sm)] transition-all duration-500 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                <Icon name={ITEM_ICONS[index]} className="h-5 w-5" />
              </span>
              <span className="mono text-xs text-muted/60">{String(index + 1).padStart(2, "0")}</span>
            </div>
            <h3 className="mt-6 text-lg font-extrabold text-ink">{item.title}</h3>
            <p className="mt-2.5 text-[0.93rem] leading-relaxed text-muted">{item.body}</p>
          </article>
        ))}
      </div>

      <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-[1.5rem] border border-dashed border-line p-6 md:flex-row md:items-center">
        <p className="flex max-w-3xl items-start gap-3 text-[0.95rem] font-semibold text-ink">
          <Icon name="shield" className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
          These capabilities are part of the documented reporting design and
          should not be presented as a fully live automated reporting scheduler.
        </p>
        <ButtonLink href="/payroll-cycle" variant="ghost" className="shrink-0">
          Explore the payroll cycle →
        </ButtonLink>
      </div>
    </Section>
  );
}
