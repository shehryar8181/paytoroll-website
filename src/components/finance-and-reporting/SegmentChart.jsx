"use client";

import { useId, useState } from "react";
import ProductFrame from "@/components/product/ProductFrame";

const DIMENSIONS = [
  {
    label: "Cost centres",
    rows: [["CC-101 · Operations", 38], ["CC-104 · Customer", 27], ["CC-210 · Platform", 22], ["CC-300 · Shared", 13]],
  },
  {
    label: "Departments",
    rows: [["Engineering", 34], ["Sales", 24], ["Operations", 21], ["People", 12], ["Finance", 9]],
  },
  {
    label: "Regions",
    rows: [["North", 41], ["South", 29], ["East", 18], ["West", 12]],
  },
];

const TONES = ["bg-primary", "bg-violet", "bg-secondary", "bg-warning", "bg-ink/40"];

export default function SegmentChart() {
  const [active, setActive] = useState(0);
  const baseId = useId();
  const dimension = DIMENSIONS[active];

  return (
    <ProductFrame title="Reporting segments · Payroll cost">
      <div role="tablist" aria-label="Reporting dimension" className="flex gap-1 rounded-full bg-page p-1">
        {DIMENSIONS.map((item, index) => {
          const selected = index === active;
          return (
            <button
              key={item.label}
              id={`${baseId}-tab-${index}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`${baseId}-panel`}
              onClick={() => setActive(index)}
              className={`flex-1 rounded-full px-3 py-2 text-[0.75rem] font-extrabold transition-all duration-500 ease-[var(--ease-out)] ${
                selected ? "bg-white text-primary shadow-[var(--shadow-sm)]" : "text-muted hover:text-ink"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div id={`${baseId}-panel`} role="tabpanel" aria-labelledby={`${baseId}-tab-${active}`} className="mt-5">
        <div key={active} className="flex h-3 overflow-hidden rounded-full bg-ink/5">
          {dimension.rows.map(([name, share], index) => (
            <span
              key={name}
              className={`h-full origin-left animate-[bar-grow-x_0.9s_var(--ease-out)_both] ${TONES[index]}`}
              style={{ width: `${share}%`, animationDelay: `${index * 90}ms` }}
            />
          ))}
        </div>

        <ul key={`rows-${active}`} className="mt-4 grid gap-2">
          {dimension.rows.map(([name, share], index) => (
            <li
              key={name}
              className="grid animate-[stage-in_0.6s_var(--ease-out)_both] grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1.5 rounded-xl px-2 py-1.5 transition-colors hover:bg-page"
              style={{ animationDelay: `${index * 70}ms` }}
            >
              <span className="flex items-center gap-2.5 text-[0.8rem] font-bold text-ink">
                <span className={`h-2.5 w-2.5 rounded-full ${TONES[index]}`} />
                {name}
              </span>
              <span className="mono text-[0.72rem] font-semibold text-ink">{share}%</span>
              <span className="col-span-2 h-1.5 overflow-hidden rounded-full bg-ink/5">
                <span
                  className={`block h-full origin-left animate-[bar-grow-x_1s_var(--ease-out)_both] rounded-full ${TONES[index]}`}
                  style={{ width: `${(share / dimension.rows[0][1]) * 100}%`, animationDelay: `${120 + index * 80}ms` }}
                />
              </span>
            </li>
          ))}
        </ul>
      </div>
    </ProductFrame>
  );
}
