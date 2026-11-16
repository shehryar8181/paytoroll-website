import ProductFrame from "@/components/product/ProductFrame";
import Icon from "@/components/ui/Icon";

const GROUPS = [
  { name: "UK Salaried", meta: "Monthly · GBP", team: "Client-run", people: 248, tone: "bg-primary", next: "28 Nov" },
  { name: "US Hourly", meta: "Bi-weekly · USD", team: "Provider-run", people: 412, tone: "bg-violet", next: "21 Nov" },
  { name: "UAE Staff", meta: "Monthly · AED", team: "Provider-run", people: 86, tone: "bg-secondary", next: "27 Nov" },
  { name: "Warehouse", meta: "Weekly · GBP", team: "Client-run", people: 137, tone: "bg-warning", next: "20 Nov" },
];

export default function PayGroupsVisual() {
  return (
    <div className="relative lg:pl-6">
      <div data-parallax="-24">
        <ProductFrame title="Organization · Pay groups" caption="Replace with authentic PaytoRoll pay-group list screenshot">
          <div className="flex items-center justify-between px-1 pb-3">
            <div>
              <p className="mono text-[0.6rem] uppercase tracking-[0.14em] text-muted">Acme Group Ltd</p>
              <p className="text-base font-extrabold text-ink">4 pay groups</p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-[0.7rem] font-extrabold text-white">
              <Icon name="plus" className="h-3 w-3" strokeWidth={2.6} />
              New pay group
            </span>
          </div>
          <ul className="grid gap-2">
            {GROUPS.map((group) => (
              <li
                key={group.name}
                className="group/pg flex items-center gap-3 rounded-2xl border border-line bg-white px-3.5 py-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[var(--shadow-sm)]"
              >
                <span className={`h-9 w-1.5 shrink-0 rounded-full ${group.tone}`} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-extrabold text-ink">{group.name}</p>
                  <p className="mono text-[0.62rem] text-muted">{group.meta}</p>
                </div>
                <span
                  className={`mono hidden rounded-full px-2 py-0.5 text-[0.58rem] font-semibold sm:inline ${
                    group.team === "Client-run" ? "bg-secondary/15 text-secondary-dark" : "bg-primary/10 text-primary"
                  }`}
                >
                  {group.team}
                </span>
                <span className="flex items-center gap-1 text-[0.72rem] font-bold text-muted">
                  <Icon name="users" className="h-3.5 w-3.5" />
                  {group.people}
                </span>
                <Icon name="arrow" className="h-3.5 w-3.5 text-muted opacity-0 transition-all group-hover/pg:translate-x-0.5 group-hover/pg:opacity-100" />
              </li>
            ))}
          </ul>
        </ProductFrame>
      </div>

      <div data-parallax="44" className="absolute -left-4 -top-8 hidden md:block lg:-left-8">
        <div className="glass flex animate-[float-y_6s_ease-in-out_infinite] items-center gap-3 rounded-2xl px-4 py-3">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-secondary/15 text-secondary-dark">
            <Icon name="calendar" className="h-4 w-4" />
          </span>
          <div>
            <p className="text-xs font-extrabold text-ink">Next pay day</p>
            <p className="mono text-[0.62rem] text-muted">Warehouse · 20 Nov</p>
          </div>
        </div>
      </div>

      <div data-parallax="70" className="absolute -bottom-14 right-2 hidden md:block lg:-right-10">
        <div className="glass w-52 animate-[float-y_7s_ease-in-out_infinite_reverse] rounded-2xl p-3.5">
          <p className="mono text-[0.6rem] uppercase tracking-[0.14em] text-muted">Data checks</p>
          <div className="mt-2 flex gap-1.5">
            <span className="mono rounded-full bg-secondary/15 px-2 py-0.5 text-[0.6rem] font-semibold text-secondary-dark">4 info</span>
            <span className="mono rounded-full bg-warning/15 px-2 py-0.5 text-[0.6rem] font-semibold text-[#b7791f]">2 warn</span>
            <span className="mono rounded-full bg-error/10 px-2 py-0.5 text-[0.6rem] font-semibold text-error">0 err</span>
          </div>
        </div>
      </div>
    </div>
  );
}
