import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import StepList from "@/components/ui/StepList";
import { FINANCE_FLOW_STEPS } from "@/content/finance-and-reporting";

const LAYERS = [
  ["layers", "Accounts", "bg-primary"],
  ["coins", "Segments", "bg-violet"],
  ["users", "Groups", "bg-secondary"],
  ["chart", "Reports", "bg-primary"],
  ["file", "Payslips", "bg-violet"],
  ["sparkle", "KPIs", "bg-secondary"],
];

export default function FinanceFlowSection() {
  return (
    <Section
      wide
      title="Organize the financial information behind payroll."
      lead="PaytoRoll brings together the structures used to organize payroll information and the configurations used to present it."
    >
      <div className="grid items-start gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14">
        <StepList steps={FINANCE_FLOW_STEPS} />

        <div className="surface overflow-hidden p-7 md:p-8 lg:sticky lg:top-28 lg:mt-12">
          <div aria-hidden className="orb -right-16 -top-16 h-48 w-48 bg-primary/15" />
          <div aria-hidden className="relative grid gap-1.5">
            {LAYERS.map(([icon, label, tone], index) => (
              <div
                key={label}
                className="flex items-center gap-3 rounded-xl border border-line bg-page px-3 py-2 transition-transform duration-500 ease-[var(--ease-spring)] hover:translate-x-1.5"
                style={{ marginLeft: `${index * 0.45}rem` }}
              >
                <span className={`grid h-7 w-7 place-items-center rounded-lg text-white ${tone}`}>
                  <Icon name={icon} className="h-3.5 w-3.5" />
                </span>
                <span className="text-[0.8rem] font-bold text-ink">{label}</span>
              </div>
            ))}
            <div className="mt-1 flex items-center gap-3 rounded-xl bg-[image:var(--grad-brand)] px-3 py-2.5 text-white" style={{ marginLeft: "2.7rem" }}>
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-white/20">
                <Icon name="link" className="h-3.5 w-3.5" />
              </span>
              <span className="text-[0.8rem] font-extrabold">Payroll operations</span>
            </div>
          </div>
          <p className="relative mt-7 border-t border-dashed border-line pt-6 text-[0.95rem] font-semibold leading-relaxed text-ink">
            The result is a more structured relationship between payroll operations,
            accounting configuration and financial reporting.
          </p>
        </div>
      </div>
    </Section>
  );
}
