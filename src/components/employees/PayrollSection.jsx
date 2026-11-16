import FloatChip from "@/components/employees/FloatChip";
import ModuleSection from "@/components/employees/ModuleSection";
import Phone from "@/components/employees/Phone";
import Icon from "@/components/ui/Icon";
import { PAYROLL_CAPABILITIES } from "@/content/employees";

const ICONS = ["file", "layers", "chart", "shield"];

const LINES = [
  ["Basic salary", 100, "bg-primary"],
  ["Allowances", 46, "bg-violet"],
  ["Overtime", 22, "bg-secondary"],
];

const DEDUCTIONS = [
  ["Tax", 30],
  ["Social security", 18],
];

function PayslipScreen() {
  return (
    <Phone title="Payroll">
      <div className="flex gap-1.5 overflow-hidden">
        {["Mar", "Feb", "Jan", "Dec"].map((month, index) => (
          <span
            key={month}
            className={`mono shrink-0 rounded-full px-3 py-1 text-[0.64rem] font-semibold ${
              index === 0 ? "bg-ink text-white" : "bg-page text-muted"
            }`}
          >
            {month}
          </span>
        ))}
      </div>

      <div className="mt-3 rounded-[1.25rem] border border-line p-4">
        <div className="flex items-center justify-between">
          <p className="mono text-[0.58rem] uppercase tracking-[0.14em] text-muted">Payslip</p>
          <span className="rounded-full bg-success/15 px-2 py-0.5 text-[0.6rem] font-bold text-success">Published</span>
        </div>

        <p className="mono mt-4 text-[0.58rem] uppercase tracking-[0.14em] text-secondary-dark">Earnings</p>
        <ul className="mt-2 grid gap-2">
          {LINES.map(([label, width, tone], index) => (
            <li key={label}>
              <div className="flex justify-between text-[0.68rem] font-bold text-ink">
                <span>{label}</span>
                <span className="mono text-muted">•••</span>
              </div>
              <span className="mt-1 block h-1.5 overflow-hidden rounded-full bg-page">
                <span
                  className={`block h-full origin-left animate-[bar-grow-x_1.3s_var(--ease-out)_both] rounded-full ${tone}`}
                  style={{ width: `${width}%`, animationDelay: `${index * 140}ms` }}
                />
              </span>
            </li>
          ))}
        </ul>

        <p className="mono mt-4 text-[0.58rem] uppercase tracking-[0.14em] text-primary">Deductions</p>
        <ul className="mt-2 grid gap-1.5">
          {DEDUCTIONS.map(([label, width]) => (
            <li key={label} className="flex items-center gap-2 text-[0.68rem] font-bold text-ink">
              <span className="flex-1">{label}</span>
              <span className="h-1.5 rounded-full bg-error/30" style={{ width: `${width}%` }} />
            </li>
          ))}
        </ul>

        <div className="mt-4 flex items-center justify-between rounded-xl bg-[image:var(--grad-brand)] px-3 py-2.5 text-white">
          <span className="text-xs font-extrabold">Net pay</span>
          <span className="mono text-sm font-semibold">•••• ••</span>
        </div>
      </div>

      <div className="mt-2 grid grid-cols-2 gap-2">
        <span className="flex items-center justify-center gap-1.5 rounded-xl border border-line py-2.5 text-[0.68rem] font-extrabold text-ink">
          <Icon name="chart" className="h-3.5 w-3.5 text-secondary-dark" />
          Year to date
        </span>
        <span className="flex items-center justify-center gap-1.5 rounded-xl bg-ink py-2.5 text-[0.68rem] font-extrabold text-white">
          <Icon name="upload" className="h-3.5 w-3.5 rotate-180" />
          Download
        </span>
      </div>
    </Phone>
  );
}

export default function PayrollSection() {
  return (
    <ModuleSection
      number={3}
      tone="dark"
      eyebrow="Pay information"
      title="Make payslips and payroll information easier to access."
      lead="Employees often need to retrieve previous payslips, understand their earnings or access tax-related documents. The Payroll area is designed to give employees a dedicated place for these records."
      items={PAYROLL_CAPABILITIES}
      icons={ICONS}
      note="Give employees a clearer view of their payroll records without requiring them to request every document from HR."
      visual={
        <>
          <PayslipScreen />
          <FloatChip
            icon="file"
            title="Tax certificate"
            sub="Ready to view"
            tone="bg-secondary text-white"
            position="-left-4 bottom-24"
            parallax={70}
          />
        </>
      }
    />
  );
}
