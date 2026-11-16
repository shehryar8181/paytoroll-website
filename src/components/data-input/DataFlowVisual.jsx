import ProductFrame from "@/components/product/ProductFrame";
import Icon from "@/components/ui/Icon";

const SOURCES = [
  { icon: "plug", label: "Workday", meta: "SFTP · 02:00 daily", tone: "bg-violet/10 text-violet", dot: "bg-violet" },
  { icon: "upload", label: "salary_changes.xlsx", meta: "Template · Compensation", tone: "bg-secondary/15 text-secondary-dark", dot: "bg-secondary" },
  { icon: "user", label: "Manual entry", meta: "Overtime · 3 records", tone: "bg-primary/10 text-primary", dot: "bg-primary" },
];

export default function DataFlowVisual() {
  return (
    <div className="relative lg:pl-6">
      <div data-parallax="-24">
        <ProductFrame title="Organization · Data input" caption="Replace with authentic PaytoRoll data-input screenshot">
          <div className="grid items-center gap-4 sm:grid-cols-[1fr_auto_0.8fr]">
            <ul className="grid gap-2">
              {SOURCES.map((source) => (
                <li
                  key={source.label}
                  className="group/src flex items-center gap-3 rounded-2xl border border-line bg-white px-3 py-2.5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[var(--shadow-sm)]"
                >
                  <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl transition-transform duration-500 ease-[var(--ease-spring)] group-hover/src:scale-110 ${source.tone}`}>
                    <Icon name={source.icon} className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[0.8rem] font-extrabold text-ink">{source.label}</p>
                    <p className="mono truncate text-[0.58rem] text-muted">{source.meta}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div aria-hidden className="relative hidden h-40 w-14 sm:block">
              {SOURCES.map((source, index) => (
                <span key={source.label} className="absolute left-0 right-0 h-px bg-line" style={{ top: `${18 + index * 32}%` }}>
                  <span
                    className="absolute inset-0"
                    style={{ animation: `marquee-dot 2.4s ${index * 0.5}s linear infinite` }}
                  >
                    <span className={`absolute left-0 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full ${source.dot}`} />
                  </span>
                </span>
              ))}
            </div>

            <div className="rounded-2xl border border-primary/30 bg-[linear-gradient(160deg,rgba(163,26,161,0.06),rgba(30,192,185,0.08))] p-4 text-center">
              <span className="mx-auto grid h-11 w-11 place-items-center rounded-2xl bg-[image:var(--grad-brand)] text-white shadow-[var(--shadow-md)]">
                <Icon name="layers" className="h-5 w-5" />
              </span>
              <p className="mt-3 text-sm font-extrabold text-ink">Staging</p>
              <p className="mono text-[0.58rem] text-muted">Review before commit</p>
              <div className="mt-3 grid gap-1">
                {[92, 74, 58].map((width, index) => (
                  <span key={width} className="h-1.5 overflow-hidden rounded-full bg-ink/[0.06]">
                    <span
                      className="block h-full origin-left animate-[bar-grow-x_1.6s_var(--ease-out)_both] rounded-full bg-[image:var(--grad-brand)]"
                      style={{ width: `${width}%`, animationDelay: `${1.2 + index * 0.2}s` }}
                    />
                  </span>
                ))}
              </div>
            </div>
          </div>
          <style>{`@keyframes marquee-dot{0%{transform:translateX(0);opacity:0}15%{opacity:1}85%{opacity:1}100%{transform:translateX(100%);opacity:0}}`}</style>
        </ProductFrame>
      </div>

      <div data-parallax="44" className="absolute -left-4 -top-8 hidden md:block lg:-left-8">
        <div className="glass flex animate-[float-y_6s_ease-in-out_infinite] items-center gap-3 rounded-2xl px-4 py-3">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-success/15 text-success">
            <Icon name="check" className="h-4 w-4" strokeWidth={2.6} />
          </span>
          <div>
            <p className="text-xs font-extrabold text-ink">Columns mapped</p>
            <p className="mono text-[0.62rem] text-muted">12 of 12 fields</p>
          </div>
        </div>
      </div>

      <div data-parallax="70" className="absolute -bottom-10 right-2 hidden md:block lg:-right-4">
        <div className="glass flex animate-[float-y_7s_ease-in-out_infinite_reverse] items-center gap-3 rounded-2xl px-4 py-3">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-warning/15 text-[#b7791f]">
            <Icon name="file" className="h-4 w-4" />
          </span>
          <div>
            <p className="text-xs font-extrabold text-ink">2 row errors</p>
            <p className="mono text-[0.62rem] text-muted">Ready for review</p>
          </div>
        </div>
      </div>
    </div>
  );
}
