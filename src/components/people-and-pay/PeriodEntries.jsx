"use client";

import { useState } from "react";
import Icon from "@/components/ui/Icon";

const PERIODS = [
  {
    label: "September 2026",
    entries: [
      ["Overtime", "12 h", "Import"],
      ["Commission", "1,250.00", "Formula"],
      ["Meal allowance", "180.00", "Manual"],
    ],
    history: ["Overtime imported · 28 Sep"],
  },
  {
    label: "October 2026",
    entries: [
      ["Overtime", "8 h", "Import"],
      ["Commission", "1,410.00", "Formula"],
      ["Referral bonus", "750.00", "Manual"],
    ],
    history: ["Referral bonus added · 21 Oct", "Commission recalculated · 27 Oct"],
  },
  {
    label: "November 2026",
    entries: [
      ["Overtime", "15 h", "Import"],
      ["Commission", "1,180.00", "Formula"],
      ["Meal allowance", "180.00", "Manual"],
      ["Shift premium", "96.25", "Formula"],
    ],
    history: ["Shift premium effective · 01 Nov", "Overtime file imported · 14 Nov", "Meal allowance edited · 15 Nov"],
  },
];

const SOURCE = {
  Import: "bg-secondary/15 text-secondary-dark",
  Formula: "bg-violet/10 text-violet",
  Manual: "bg-primary/10 text-primary",
};

export default function PeriodEntries() {
  const [index, setIndex] = useState(PERIODS.length - 1);
  const period = PERIODS[index];

  return (
    <div data-no-reveal className="shot-frame p-4 md:p-5">
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setIndex((current) => Math.max(0, current - 1))}
          disabled={index === 0}
          aria-label="Previous period"
          className="grid h-9 w-9 place-items-center rounded-full border border-line bg-white text-ink transition-all hover:border-primary hover:text-primary disabled:opacity-35"
        >
          <Icon name="arrow" className="h-4 w-4 rotate-180" />
        </button>
        <div className="text-center" aria-live="polite">
          <p className="mono text-[0.58rem] uppercase tracking-[0.14em] text-muted">Compensation period</p>
          <p key={period.label} className="animate-[stage-in_400ms_var(--ease-out)_both] text-base font-extrabold text-ink">
            {period.label}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setIndex((current) => Math.min(PERIODS.length - 1, current + 1))}
          disabled={index === PERIODS.length - 1}
          aria-label="Next period"
          className="grid h-9 w-9 place-items-center rounded-full border border-line bg-white text-ink transition-all hover:border-primary hover:text-primary disabled:opacity-35"
        >
          <Icon name="arrow" className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-4 flex gap-1">
        {PERIODS.map((item, itemIndex) => (
          <span
            key={item.label}
            className={`h-1 flex-1 rounded-full transition-colors duration-500 ${itemIndex <= index ? "bg-primary" : "bg-ink/10"}`}
          />
        ))}
      </div>

      <ul key={period.label} className="mt-4 grid min-h-[11.5rem] content-start gap-1.5">
        {period.entries.map(([element, amount, source], entryIndex) => (
          <li
            key={element}
            className="flex animate-[stage-in_450ms_var(--ease-out)_both] items-center gap-3 rounded-xl border border-line bg-white px-3 py-2.5"
            style={{ animationDelay: `${entryIndex * 60}ms` }}
          >
            <span className="flex-1 text-[0.8rem] font-bold text-ink">{element}</span>
            <span className={`mono rounded-full px-2 py-0.5 text-[0.56rem] font-semibold ${SOURCE[source]}`}>{source}</span>
            <span className="mono w-20 text-right text-[0.72rem] font-semibold text-ink">{amount}</span>
          </li>
        ))}
      </ul>

      <div className="mt-3 rounded-2xl border border-line bg-page p-3.5">
        <p className="mono flex items-center gap-1.5 text-[0.58rem] uppercase tracking-[0.14em] text-muted">
          <Icon name="clock" className="h-3 w-3" />
          Change history
        </p>
        <ul key={period.label} className="mt-2 grid gap-1">
          {period.history.map((entry, entryIndex) => (
            <li
              key={entry}
              className="flex animate-[stage-in_450ms_var(--ease-out)_both] items-center gap-2 text-[0.72rem] font-semibold text-muted"
              style={{ animationDelay: `${150 + entryIndex * 70}ms` }}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
              {entry}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
