import InView from "@/components/motion/InView";
import FloatChip from "@/components/employees/FloatChip";
import ModuleSection from "@/components/employees/ModuleSection";
import Phone from "@/components/employees/Phone";
import Icon from "@/components/ui/Icon";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import { EXPENSE_CAPABILITIES } from "@/content/employees";

const ICONS = ["upload", "layers", "flow", "clock"];

const CATEGORIES = ["Travel", "Meals", "Supplies"];

const STATUS = ["Submitted", "Approved", "Reimbursed"];

function ExpenseScreen() {
  return (
    <Phone title="Expenses">
      <ImagePlaceholder label="Receipt photo" ratio="16 / 10" className="!rounded-[1.1rem]" />

      <div className="mt-3 flex gap-1.5">
        {CATEGORIES.map((category, index) => (
          <span
            key={category}
            className={`rounded-full px-3 py-1 text-[0.64rem] font-bold ${
              index === 0 ? "bg-primary text-white" : "border border-line text-muted"
            }`}
          >
            {category}
          </span>
        ))}
      </div>

      <div className="mt-3 rounded-xl border border-line px-3 py-2.5">
        <p className="text-[0.6rem] font-bold text-muted">Amount</p>
        <p className="mono mt-0.5 text-sm font-semibold text-ink">
          ••• ••
          <span className="ml-0.5 inline-block h-3.5 w-px translate-y-0.5 animate-pulse bg-primary" />
        </p>
      </div>

      <InView threshold={0.5} className="mt-3 rounded-[1.25rem] bg-page p-3">
        <p className="mono px-1 text-[0.58rem] uppercase tracking-[0.14em] text-muted">Claim status</p>
        <ol className="relative mt-3 flex justify-between px-2">
          <span className="absolute left-5 right-5 top-3 h-0.5 bg-line" />
          <span className="absolute left-5 right-5 top-3 h-0.5 origin-left scale-x-0 bg-[image:var(--grad-brand)] transition-transform delay-300 duration-[1400ms] ease-[var(--ease-out)] group-data-[inview=true]/inview:scale-x-50" />
          {STATUS.map((status, index) => (
            <li key={status} className="relative flex flex-col items-center gap-1.5">
              <span
                className={`grid h-6 w-6 place-items-center rounded-full border-2 border-white transition-colors duration-500 ${
                  index < 2 ? "bg-line group-data-[inview=true]/inview:bg-primary" : "bg-line"
                } text-white`}
                style={{ transitionDelay: `${300 + index * 600}ms` }}
              >
                <Icon name="check" className="h-3 w-3" strokeWidth={3} />
              </span>
              <span className="text-[0.58rem] font-bold text-muted">{status}</span>
            </li>
          ))}
        </ol>
      </InView>
    </Phone>
  );
}

export default function ExpensesSection() {
  return (
    <ModuleSection
      number={6}
      reverse
      eyebrow="Employee expenses"
      title="Keep expense requests organized."
      lead="Employees may need to submit expenses incurred as part of their work. The Expense area is designed to help employees create and follow expense claims."
      items={EXPENSE_CAPABILITIES}
      icons={ICONS}
      note="Keep expense submissions and their status accessible rather than relying on disconnected messages and documents."
      visual={
        <>
          <ExpenseScreen />
          <FloatChip
            icon="upload"
            title="Receipt attached"
            sub="Claim ready"
            tone="bg-secondary text-white"
            position="-right-4 top-28"
            parallax={70}
          />
        </>
      }
    />
  );
}
