import ProductFrame from "@/components/product/ProductFrame";
import Icon from "@/components/ui/Icon";

const CARDS = [
  ["Net pay", "Latest payslip ready", "card", "bg-primary text-white"],
  ["Next payday", "On the calendar", "calendar", "bg-secondary/15 text-secondary-dark"],
  ["Leave", "Balances by type", "clock", "bg-violet/10 text-violet"],
  ["Approvals", "Items waiting on you", "check", "bg-warning/15 text-[#b7791f]"],
];

export default function EmployeeShot({ showCaption = true }) {
  return (
    <ProductFrame
      title="Employee Self-Service"
      caption={showCaption ? "Replace with authentic employee home and payslip screenshots" : null}
    >
      <div className="grid gap-2.5 sm:grid-cols-2">
        {CARDS.map(([title, body, icon, tone]) => (
          <div
            key={title}
            className="group/card rounded-2xl border border-line bg-white p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[var(--shadow-sm)]"
          >
            <span
              className={`grid h-9 w-9 place-items-center rounded-xl transition-transform duration-500 ease-[var(--ease-spring)] group-hover/card:-rotate-6 group-hover/card:scale-110 ${tone}`}
            >
              <Icon name={icon} className="h-4 w-4" />
            </span>
            <p className="mt-3 text-sm font-extrabold text-ink">{title}</p>
            <p className="mt-0.5 text-xs text-muted">{body}</p>
          </div>
        ))}
      </div>
    </ProductFrame>
  );
}
