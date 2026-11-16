"use client";

import { useState } from "react";
import Icon from "@/components/ui/Icon";

const STATUSES = [
  { key: "not-started", label: "Not started", dot: "bg-ink/25" },
  { key: "in-progress", label: "In progress", dot: "bg-warning" },
  { key: "completed", label: "Completed", dot: "bg-success" },
];

const CYCLES = [
  { group: "UK Salaried", frequency: "Monthly", type: "Regular", period: "Dec 2026", status: "not-started", stage: 1 },
  { group: "UAE Staff", frequency: "Monthly", type: "Off-cycle", period: "Dec 2026", status: "not-started", stage: 1 },
  { group: "UK Salaried", frequency: "Monthly", type: "Regular", period: "Nov 2026", status: "in-progress", stage: 3 },
  { group: "US Hourly", frequency: "Bi-weekly", type: "Regular", period: "Wk 45–46", status: "in-progress", stage: 6 },
  { group: "Warehouse", frequency: "Weekly", type: "Regular", period: "Wk 46", status: "in-progress", stage: 2 },
  { group: "UK Salaried", frequency: "Monthly", type: "Regular", period: "Oct 2026", status: "completed", stage: 10 },
  { group: "UAE Staff", frequency: "Monthly", type: "Off-cycle", period: "Oct 2026", status: "completed", stage: 10 },
];

const MONTHS = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
const ROSTER = [
  ["UK Salaried", "cccccccccc.."],
  ["UAE Staff", "cccoccccco.."],
  ["Warehouse", "wwwwwwwwwww."],
];

const MARK = {
  c: "bg-success",
  o: "bg-primary",
  w: "bg-[repeating-linear-gradient(90deg,var(--secondary)_0_3px,transparent_3px_5px)]",
  ".": "bg-ink/[0.06]",
};

export default function CycleBoard() {
  const [status, setStatus] = useState("in-progress");
  const visible = CYCLES.filter((cycle) => cycle.status === status);

  return (
    <div data-no-reveal className="shot-frame p-4 md:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="mono text-[0.6rem] uppercase tracking-[0.14em] text-muted">Payroll cycles</p>
          <p className="text-base font-extrabold text-ink">All pay groups</p>
        </div>
        <div role="tablist" aria-label="Cycle status" className="flex gap-1 rounded-full border border-line bg-page p-1">
          {STATUSES.map((item) => {
            const selected = item.key === status;
            const count = CYCLES.filter((cycle) => cycle.status === item.key).length;
            return (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setStatus(item.key)}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[0.72rem] font-extrabold transition-all duration-300 ${
                  selected ? "bg-ink text-white shadow-[var(--shadow-sm)]" : "text-muted hover:text-ink"
                }`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${item.dot}`} />
                {item.label}
                <span className={`mono text-[0.6rem] ${selected ? "text-white/60" : "text-muted/60"}`}>{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <ul key={status} className="mt-4 grid gap-2">
        {visible.map((cycle, index) => (
          <li
            key={`${cycle.group}-${cycle.period}`}
            className="group/row flex animate-[stage-in_500ms_var(--ease-out)_both] items-center gap-3 rounded-2xl border border-line bg-white px-3.5 py-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[var(--shadow-sm)]"
            style={{ animationDelay: `${index * 70}ms` }}
          >
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary transition-colors group-hover/row:bg-primary group-hover/row:text-white">
              <Icon name="calendar" className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-extrabold text-ink">
                {cycle.group} <span className="font-semibold text-muted">· {cycle.period}</span>
              </p>
              <div className="mt-1 flex flex-wrap gap-1.5">
                <span className="mono rounded-full bg-secondary/15 px-2 py-0.5 text-[0.6rem] font-semibold text-secondary-dark">
                  {cycle.frequency}
                </span>
                <span
                  className={`mono rounded-full px-2 py-0.5 text-[0.6rem] font-semibold ${
                    cycle.type === "Regular" ? "bg-ink/[0.06] text-muted" : "bg-primary/10 text-primary"
                  }`}
                >
                  {cycle.type}
                </span>
              </div>
            </div>
            <div className="hidden w-28 sm:block">
              <p className="mono text-right text-[0.6rem] text-muted">Stage {String(cycle.stage).padStart(2, "0")}/10</p>
              <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-ink/[0.06]">
                <div
                  className="h-full origin-left animate-[bar-grow-x_900ms_var(--ease-out)_both] rounded-full bg-[image:var(--grad-brand)]"
                  style={{ width: `${cycle.stage * 10}%`, animationDelay: `${200 + index * 70}ms` }}
                />
              </div>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-4 rounded-2xl border border-line bg-page p-4">
        <div className="flex items-center justify-between">
          <span className="mono text-[0.6rem] uppercase tracking-[0.14em] text-muted">Annual roster · 2026</span>
          <span className="mono flex gap-3 text-[0.58rem] text-muted">
            <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-sm bg-success" />Done</span>
            <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-sm bg-primary" />Off-cycle</span>
            <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-sm bg-secondary" />Weekly</span>
          </span>
        </div>
        <div className="mt-3 grid grid-cols-[5.5rem_repeat(12,1fr)] items-center gap-1">
          <span />
          {MONTHS.map((month, index) => (
            <span key={index} className="mono text-center text-[0.55rem] text-muted/70">
              {month}
            </span>
          ))}
          {ROSTER.map(([group, marks]) => (
            <div key={group} className="contents">
              <span className="truncate text-[0.68rem] font-bold text-ink">{group}</span>
              {[...marks].map((mark, index) => (
                <span key={index} className={`h-3 rounded-[4px] ${MARK[mark]}`} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
