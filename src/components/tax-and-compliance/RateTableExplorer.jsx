"use client";

import { useId, useRef, useState } from "react";
import ProductFrame from "@/components/product/ProductFrame";
import Icon from "@/components/ui/Icon";

const SAMPLES = [
  { unit: "Threshold", rows: [["Lower limit", "0", "1,000", 0], ["Primary", "1,001", "4,000", 8], ["Upper", "4,001", "—", 2]] },
  { unit: "Slab", rows: [["Slab 1", "0", "10,000", 0], ["Slab 2", "10,001", "40,000", 20], ["Slab 3", "40,001", "120,000", 40], ["Slab 4", "120,001", "—", 45]] },
  { unit: "Band", rows: [["Band A", "0", "2,500", 10], ["Band B", "2,501", "7,500", 20], ["Band C", "7,501", "—", 30]] },
  { unit: "Rate", rows: [["Basic", "0", "35,000", 20], ["Higher", "35,001", "125,000", 40], ["Additional", "125,001", "—", 45]] },
  { unit: "Threshold", rows: [["Lower", "0", "6,000", 0], ["Qualifying", "6,001", "50,000", 5], ["Upper", "50,001", "—", 3]] },
  { unit: "Period", rows: [["Waiting days", "Day 1", "Day 3", 0], ["Standard", "Day 4", "Week 28", 30]] },
  { unit: "Band", rows: [["Band 1", "0", "50", 2], ["Band 2", "51", "100", 16], ["Band 3", "101", "150", 28], ["Band 4", "151", "—", 37]] },
];

const label = (text) => text.replace(/\.$/, "");

export default function RateTableExplorer({ types, heading }) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef([]);
  const baseId = useId();
  const sample = SAMPLES[active % SAMPLES.length];
  const max = Math.max(...sample.rows.map((row) => row[3]), 1);

  const onKeyDown = (event) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (active + step + types.length) % types.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className="mt-14 grid items-start gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
      <div className="surface p-6 md:p-7">
        <h3 className="text-lg font-extrabold text-ink">{heading}</h3>
        <div
          role="tablist"
          aria-orientation="vertical"
          aria-label={heading}
          className="mt-5 grid gap-1.5"
          onKeyDown={onKeyDown}
        >
          {types.map((type, index) => {
            const selected = index === active;
            return (
              <button
                key={type}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                id={`${baseId}-tab-${index}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`${baseId}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(index)}
                className={`group flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-[0.95rem] font-bold transition-all duration-500 ease-[var(--ease-out)] ${
                  selected
                    ? "bg-ink text-white shadow-[var(--shadow-md)]"
                    : "text-muted hover:bg-page hover:text-ink"
                }`}
              >
                <span
                  className={`mono grid h-6 w-6 shrink-0 place-items-center rounded-md text-[0.6rem] transition-colors ${
                    selected ? "bg-white/15 text-white" : "bg-page text-muted group-hover:bg-primary/10 group-hover:text-primary"
                  }`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="flex-1">{type}</span>
                <Icon
                  name="arrow"
                  className={`h-4 w-4 transition-all duration-500 ${selected ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"}`}
                />
              </button>
            );
          })}
        </div>
      </div>

      <div
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${active}`}
        className="lg:sticky lg:top-28"
      >
        <ProductFrame title="Tax regime · Rate tables" caption="Illustrative values only — not statutory rates">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="mono text-[0.62rem] uppercase tracking-[0.14em] text-muted">Table structure</p>
              <p key={active} className="truncate text-base font-extrabold text-ink animate-[stage-in_0.6s_var(--ease-out)_both]">
                {label(types[active])}
              </p>
            </div>
            <span className="mono shrink-0 rounded-full bg-secondary/15 px-2.5 py-1 text-[0.62rem] font-semibold text-secondary-dark">
              {sample.rows.length} rows
            </span>
          </div>

          <div className="mt-4 overflow-hidden rounded-xl border border-line">
            <div className="mono grid grid-cols-[1.2fr_0.8fr_0.8fr_1.4fr] gap-3 bg-page px-4 py-2.5 text-[0.6rem] uppercase tracking-[0.12em] text-muted">
              <span>{sample.unit}</span>
              <span>From</span>
              <span>To</span>
              <span>Value</span>
            </div>
            <div key={active}>
              {sample.rows.map(([name, from, to, value], index) => (
                <div
                  key={name}
                  className="grid grid-cols-[1.2fr_0.8fr_0.8fr_1.4fr] items-center gap-3 border-t border-line px-4 py-3 text-[0.8rem] animate-[stage-in_0.6s_var(--ease-out)_both]"
                  style={{ animationDelay: `${index * 70}ms` }}
                >
                  <span className="font-bold text-ink">{name}</span>
                  <span className="mono text-muted">{from}</span>
                  <span className="mono text-muted">{to}</span>
                  <span className="flex items-center gap-2.5">
                    <span className="h-2 flex-1 overflow-hidden rounded-full bg-ink/5">
                      <span
                        className="block h-full origin-left animate-[bar-grow-x_0.9s_var(--ease-out)_both] rounded-full bg-[image:var(--grad-brand)]"
                        style={{ width: `${Math.max((value / max) * 100, 4)}%`, animationDelay: `${150 + index * 80}ms` }}
                      />
                    </span>
                    <span className="mono w-9 text-right font-semibold text-ink">{value}%</span>
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 flex items-center gap-2 text-[0.7rem] font-bold text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-warning" />
            Sample structure
          </div>
        </ProductFrame>
      </div>
    </div>
  );
}
