import ProductFrame from "@/components/product/ProductFrame";
import Icon from "@/components/ui/Icon";

const MODULES = [
  ["People", "users", "bg-primary/10 text-primary"],
  ["Compensation", "coins", "bg-secondary/15 text-secondary-dark"],
  ["Payroll", "clock", "bg-violet/10 text-violet"],
  ["Reports", "chart", "bg-warning/15 text-[#b7791f]"],
];

const BARS = [42, 64, 52, 78, 60, 88, 70];

export default function OrganizationPortalShot({ showCaption = true }) {
  return (
    <ProductFrame
      title="Organization Portal"
      caption={showCaption ? "Replace with authentic PaytoRoll organization workspace screenshot" : null}
    >
      <div className="grid gap-2.5 sm:grid-cols-2">
        {MODULES.map(([item, icon, tone]) => (
          <div
            key={item}
            className="group/mod flex items-center gap-3 rounded-2xl border border-line bg-white px-3 py-3 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[var(--shadow-sm)]"
          >
            <span
              className={`grid h-9 w-9 place-items-center rounded-xl transition-transform duration-500 ease-[var(--ease-spring)] group-hover/mod:scale-110 ${tone}`}
            >
              <Icon name={icon} className="h-4 w-4" />
            </span>
            <span className="text-sm font-extrabold text-ink">{item}</span>
            <Icon name="arrow" className="ml-auto h-3.5 w-3.5 text-muted opacity-0 transition-opacity group-hover/mod:opacity-100" />
          </div>
        ))}
      </div>
      <div className="mt-3 rounded-2xl border border-line bg-page p-4">
        <div className="flex items-center justify-between">
          <span className="mono text-[0.6rem] uppercase tracking-[0.14em] text-muted">Workspace activity</span>
          <span className="h-2 w-2 rounded-full bg-success" />
        </div>
        <div className="mt-3 flex h-16 items-end gap-2">
          {BARS.map((height, index) => (
            <span
              key={index}
              className="flex-1 origin-bottom animate-[bar-rise_1.2s_var(--ease-out)_both] rounded-t-md bg-[linear-gradient(to_top,var(--primary),#d55bd3)] opacity-80"
              style={{ height: `${height}%`, animationDelay: `${index * 80}ms` }}
            />
          ))}
        </div>
      </div>
    </ProductFrame>
  );
}
