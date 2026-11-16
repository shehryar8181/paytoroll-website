import ProductFrame from "@/components/product/ProductFrame";
import Icon from "@/components/ui/Icon";

const LANES = [
  {
    title: "Processing team",
    body: "Provider or customer associates & approvers",
    icon: "users",
    tone: "bg-secondary/15 text-secondary-dark",
    people: ["PA", "PA", "PR"],
    status: "Stage 02",
    statusTone: "bg-secondary/15 text-secondary-dark",
  },
  {
    title: "In-country partner",
    body: "Optional tax vendor",
    icon: "globe",
    tone: "bg-violet/10 text-violet",
    people: ["TX"],
    status: "Optional",
    statusTone: "border border-dashed border-violet/40 text-violet",
    optional: true,
  },
  {
    title: "Client approvers",
    body: "Payroll & payment sign-off",
    icon: "shield",
    tone: "bg-primary/10 text-primary",
    people: ["AM", "PM"],
    status: "Approved",
    statusTone: "bg-success/15 text-[#0b8a62]",
  },
];

const AVATAR_TONES = [
  "from-primary to-violet",
  "from-secondary to-secondary-dark",
  "from-violet to-secondary",
];

export function ServicesTeamVisual() {
  return (
    <ProductFrame title="Pay group · Services team">
      <div className="flex items-center justify-between gap-3 rounded-2xl bg-ink px-4 py-3 text-white">
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary">
            <Icon name="calendar" className="h-4 w-4" />
          </span>
          <div>
            <p className="mono text-[0.58rem] uppercase tracking-[0.14em] text-white/55">Pay group</p>
            <p className="text-sm font-extrabold">Monthly · Head office</p>
          </div>
        </div>
        <span className="mono hidden items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[0.62rem] sm:inline-flex">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-secondary" />
          Cycle open
        </span>
      </div>

      <div className="relative mt-3">
        <div
          aria-hidden
          className="absolute bottom-8 left-[1.94rem] top-8 w-0.5 -translate-x-1/2 rounded-full bg-[linear-gradient(to_bottom,var(--secondary),var(--violet),var(--primary))] opacity-50"
        />

        <ul className="relative grid gap-2.5">
          {LANES.map((lane) => (
            <li
              key={lane.title}
              className={`group/lane flex items-center gap-3 rounded-2xl border bg-white px-3 py-3 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[var(--shadow-sm)] ${
                lane.optional ? "border-dashed border-violet/30" : "border-line"
              }`}
            >
              <span
                className={`relative grid h-9 w-9 shrink-0 place-items-center rounded-xl ring-4 ring-white transition-transform duration-500 ease-[var(--ease-spring)] group-hover/lane:scale-110 ${lane.tone}`}
              >
                <Icon name={lane.icon} className="h-4 w-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-extrabold text-ink">{lane.title}</p>
                <p className="truncate text-xs text-muted">{lane.body}</p>
              </div>
              <div className="hidden -space-x-2 sm:flex">
                {lane.people.map((initials, index) => (
                  <span
                    key={`${initials}-${index}`}
                    className={`grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br text-[0.55rem] font-black text-white ring-2 ring-white ${AVATAR_TONES[index % AVATAR_TONES.length]}`}
                  >
                    {initials}
                  </span>
                ))}
              </div>
              <span className={`mono shrink-0 rounded-full px-2.5 py-1 text-[0.6rem] font-semibold ${lane.statusTone}`}>
                {lane.status}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-3 rounded-2xl border border-line bg-page p-3.5">
        <div className="flex items-center justify-between">
          <span className="mono text-[0.6rem] uppercase tracking-[0.14em] text-muted">Cycle progress</span>
          <span className="mono text-[0.6rem] font-semibold text-primary">3 / 10</span>
        </div>
        <div className="mt-2.5 grid grid-cols-10 gap-1">
          {Array.from({ length: 10 }, (_, index) => (
            <span
              key={index}
              className={`h-1.5 origin-left animate-[bar-grow-x_0.9s_var(--ease-out)_both] rounded-full ${
                index < 3 ? "bg-[image:var(--grad-brand)]" : "bg-line"
              }`}
              style={{ animationDelay: `${300 + index * 70}ms` }}
            />
          ))}
        </div>
      </div>
    </ProductFrame>
  );
}
