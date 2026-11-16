import ProductFrame from "@/components/product/ProductFrame";
import Icon from "@/components/ui/Icon";

const TENANTS = [
  ["Northwind Holdings", "3 entities", true, "from-primary to-violet"],
  ["Cedar People Ops", "1 entity", false, "from-secondary to-secondary-dark"],
  ["Atlas EOR Partners", "5 entities", true, "from-violet to-secondary"],
];

const SIDEBAR = ["building", "users", "globe", "settings"];

export default function GlobalPortalShot({ showCaption = true }) {
  return (
    <ProductFrame
      title="Global Portal · Tenant Manager"
      caption={
        showCaption
          ? "Replace with authentic PaytoRoll screenshot: tenant list and Connect"
          : null
      }
    >
      <div className="flex gap-4">
        <div className="hidden flex-col items-center gap-2 rounded-2xl bg-ink p-2 sm:flex">
          {SIDEBAR.map((name, index) => (
            <span
              key={name}
              className={`grid h-9 w-9 place-items-center rounded-xl ${
                index === 0 ? "bg-primary text-white" : "text-white/50"
              }`}
            >
              <Icon name={name} className="h-4 w-4" />
            </span>
          ))}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="mono text-[0.6rem] uppercase tracking-[0.14em] text-muted">Clients</p>
              <p className="text-base font-extrabold text-ink">Tenant Manager</p>
            </div>
            <span className="hidden items-center gap-2 rounded-full border border-line bg-page px-3 py-1.5 text-xs text-muted md:flex">
              <Icon name="sparkle" className="h-3.5 w-3.5" />
              Search clients
            </span>
          </div>

          <div className="mt-4 space-y-2.5">
            {TENANTS.map(([name, meta, connected, gradient]) => (
              <div
                key={name}
                className="group/row flex items-center justify-between gap-3 rounded-2xl border border-line bg-white px-3 py-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-[var(--shadow-sm)]"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span
                    className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${gradient} text-xs font-black text-white`}
                  >
                    {name
                      .split(" ")
                      .map((word) => word[0])
                      .slice(0, 2)
                      .join("")}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-extrabold text-ink">{name}</p>
                    <p className="mono text-[0.68rem] text-muted">{meta}</p>
                  </div>
                </div>
                <span
                  className={`relative inline-flex shrink-0 items-center gap-1.5 overflow-hidden rounded-full px-3 py-1.5 text-xs font-bold ${
                    connected
                      ? "bg-secondary/15 text-secondary-dark"
                      : "border border-line bg-white text-muted"
                  }`}
                >
                  {connected ? (
                    <>
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-secondary" />
                      Connect
                      <span className="absolute inset-0 -translate-x-full animate-[shimmer_2.8s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-white/70 to-transparent" />
                    </>
                  ) : (
                    "Ready"
                  )}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ProductFrame>
  );
}
