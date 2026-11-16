import ProductFrame from "@/components/product/ProductFrame";
import Icon from "@/components/ui/Icon";

const TABS = ["Personal", "Employment", "Compensation", "Documents"];

const ELEMENTS = [
  ["Basic salary", "Earning", "4,850.00", "bg-primary/10 text-primary"],
  ["Housing allowance", "Earning", "1,200.00", "bg-primary/10 text-primary"],
  ["Pension", "Deduction", "−242.50", "bg-secondary/15 text-secondary-dark"],
];

export default function ProfileVisual() {
  return (
    <div className="relative lg:pl-6">
      <div data-parallax="-24">
        <ProductFrame title="People · Employee profile" caption="Replace with authentic PaytoRoll employee profile screenshot">
          <div className="flex items-center gap-4 rounded-2xl bg-[linear-gradient(120deg,rgba(163,26,161,0.08),rgba(30,192,185,0.08))] p-4">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-[image:var(--grad-brand)] text-lg font-black text-white">
              AR
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-base font-extrabold text-ink">Amira Rahman</p>
              <p className="mono truncate text-[0.62rem] text-muted">E-1042 · Payroll Analyst · Dubai</p>
            </div>
            <span className="mono hidden rounded-full bg-success/15 px-2 py-0.5 text-[0.6rem] font-semibold text-success sm:inline">
              Active
            </span>
          </div>

          <div className="mt-3 flex gap-1 overflow-x-auto rounded-full border border-line bg-page p-1">
            {TABS.map((tab, index) => (
              <span
                key={tab}
                className={`shrink-0 rounded-full px-3 py-1.5 text-[0.7rem] font-extrabold ${
                  index === 2 ? "bg-ink text-white" : "text-muted"
                }`}
              >
                {tab}
              </span>
            ))}
          </div>

          <ul className="mt-3 grid gap-1.5">
            {ELEMENTS.map(([name, type, amount, tone], index) => (
              <li
                key={name}
                className="flex animate-[stage-in_600ms_var(--ease-out)_both] items-center gap-3 rounded-xl border border-line bg-white px-3 py-2.5 transition-colors hover:border-primary/40"
                style={{ animationDelay: `${1.1 + index * 0.12}s` }}
              >
                <span className={`mono rounded-full px-2 py-0.5 text-[0.56rem] font-semibold ${tone}`}>{type}</span>
                <span className="flex-1 text-[0.8rem] font-bold text-ink">{name}</span>
                <span className="mono text-[0.72rem] font-semibold text-ink">{amount}</span>
              </li>
            ))}
          </ul>

          <div className="mt-3 rounded-xl border border-dashed border-line px-3 py-2.5">
            <div className="mono flex justify-between text-[0.58rem] text-muted">
              <span>Effective 01 Jan 2026</span>
              <span>Until —</span>
            </div>
            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-ink/[0.06]">
              <div className="h-full w-[88%] origin-left animate-[bar-grow-x_1.8s_1.4s_var(--ease-out)_both] rounded-full bg-[image:var(--grad-brand)]" />
            </div>
          </div>
        </ProductFrame>
      </div>

      <div data-parallax="44" className="absolute -left-4 -top-8 hidden md:block lg:-left-8">
        <div className="glass flex animate-[float-y_6s_ease-in-out_infinite] items-center gap-3 rounded-2xl px-4 py-3">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-violet/10 text-violet">
            <Icon name="users" className="h-4 w-4" />
          </span>
          <div>
            <p className="text-xs font-extrabold text-ink">Draft hire</p>
            <p className="mono text-[0.62rem] text-muted">Step 3 of 4 saved</p>
          </div>
        </div>
      </div>

      <div data-parallax="70" className="absolute -bottom-14 right-2 hidden md:block lg:-right-10">
        <div className="glass flex animate-[float-y_7s_ease-in-out_infinite_reverse] items-center gap-3 rounded-2xl px-4 py-3">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-warning/15 text-[#b7791f]">
            <Icon name="file" className="h-4 w-4" />
          </span>
          <div>
            <p className="text-xs font-extrabold text-ink">Work permit</p>
            <p className="mono text-[0.62rem] text-muted">Expires in 30 days</p>
          </div>
        </div>
      </div>
    </div>
  );
}
