import InView from "@/components/motion/InView";
import FloatChip from "@/components/employees/FloatChip";
import ModuleSection from "@/components/employees/ModuleSection";
import Phone from "@/components/employees/Phone";
import Icon from "@/components/ui/Icon";
import { LOAN_CAPABILITIES } from "@/content/employees";

const ICONS = ["coins", "check", "calendar", "chart"];

const SCHEDULE = [
  ["Jan", "Paid"],
  ["Feb", "Paid"],
  ["Mar", "Paid"],
  ["Apr", "Scheduled"],
  ["May", "Scheduled"],
];

function LoanScreen() {
  return (
    <Phone title="Loans">
      <InView threshold={0.4} className="rounded-[1.25rem] bg-ink p-4 text-white">
        <p className="mono text-[0.58rem] uppercase tracking-[0.14em] text-white/55">Outstanding balance</p>
        <p className="mt-1 text-xl font-black tracking-[-0.02em]">•••• ••</p>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
          <span className="block h-full w-[60%] origin-left scale-x-0 rounded-full bg-[image:var(--grad-brand)] transition-transform delay-200 duration-[1600ms] ease-[var(--ease-out)] group-data-[inview=true]/inview:scale-x-100" />
        </div>
        <div className="mt-2 flex justify-between text-[0.6rem] font-bold text-white/60">
          <span>3 of 5 repaid</span>
          <span>60%</span>
        </div>
      </InView>

      <div className="mt-3 flex items-center gap-2.5 rounded-xl bg-success/10 px-3 py-2.5">
        <Icon name="check" className="h-4 w-4 text-success" strokeWidth={2.6} />
        <span className="flex-1 text-[0.68rem] font-bold text-ink">Eligible for salary advance</span>
      </div>

      <div className="mt-3 rounded-[1.25rem] border border-line p-3">
        <p className="mono px-1 text-[0.58rem] uppercase tracking-[0.14em] text-muted">Repayment schedule</p>
        <ul className="mt-2 grid gap-1">
          {SCHEDULE.map(([month, status]) => (
            <li key={month} className="flex items-center gap-3 rounded-lg px-2 py-1.5 transition-colors hover:bg-page">
              <span
                className={`grid h-5 w-5 place-items-center rounded-full ${
                  status === "Paid" ? "bg-secondary text-white" : "border border-line text-muted"
                }`}
              >
                {status === "Paid" ? <Icon name="check" className="h-2.5 w-2.5" strokeWidth={3} /> : null}
              </span>
              <span className="mono flex-1 text-[0.68rem] font-semibold text-ink">{month}</span>
              <span className={`text-[0.6rem] font-bold ${status === "Paid" ? "text-secondary-dark" : "text-muted"}`}>
                {status}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Phone>
  );
}

export default function LoansSection() {
  return (
    <ModuleSection
      number={7}
      tone="white"
      eyebrow="Loans and salary advances"
      title="Give employees visibility into loan information."
      lead="Where the organization provides employee loans or salary advances, employees need to understand their requests and repayment obligations. The Loans area is designed to bring relevant loan information into the employee experience."
      items={LOAN_CAPABILITIES}
      icons={ICONS}
      visual={
        <>
          <LoanScreen />
          <FloatChip
            icon="calendar"
            title="Next repayment"
            sub="Via payroll"
            tone="bg-violet text-white"
            position="-left-4 bottom-24"
            parallax={60}
          />
        </>
      }
    />
  );
}
