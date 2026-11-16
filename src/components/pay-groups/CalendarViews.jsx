"use client";

import { useState } from "react";
import Icon from "@/components/ui/Icon";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const TYPES = {
  regular: { label: "Regular", chip: "bg-primary/10 text-primary", bar: "bg-primary" },
  offcycle: { label: "Off-cycle", chip: "bg-violet/10 text-violet", bar: "bg-violet" },
  bonus: { label: "Bonus", chip: "bg-warning/15 text-[#b7791f]", bar: "bg-warning" },
};

const EXTRA = { 2: "bonus", 5: "offcycle", 8: "offcycle", 11: "bonus" };

const LIST = [
  { period: "Nov 2026", type: "regular", payDay: "28 Nov", tasks: ["Data cut-off · 18 Nov", "Approval · 24 Nov"], status: "In progress" },
  { period: "Nov 2026 · Adj.", type: "offcycle", payDay: "30 Nov", tasks: ["Inputs · 26 Nov"], status: "Scheduled" },
  { period: "Dec 2026", type: "regular", payDay: "23 Dec", tasks: ["Data cut-off · 14 Dec", "Approval · 18 Dec"], status: "Scheduled" },
  { period: "Dec 2026 · Bonus", type: "bonus", payDay: "23 Dec", tasks: ["Bonus file · 10 Dec"], status: "Scheduled" },
];

const VIEWS = [
  ["calendar", "Calendar", "calendar"],
  ["list", "List", "layers"],
];

export default function CalendarViews() {
  const [view, setView] = useState("calendar");

  return (
    <div data-no-reveal className="shot-frame p-4 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="mono text-[0.6rem] uppercase tracking-[0.14em] text-muted">UK Salaried · 2026</p>
          <p className="text-lg font-extrabold text-ink">Payroll calendar</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden gap-1.5 sm:flex">
            {Object.values(TYPES).map((type) => (
              <span key={type.label} className={`mono rounded-full px-2 py-0.5 text-[0.6rem] font-semibold ${type.chip}`}>
                {type.label}
              </span>
            ))}
          </div>
          <div role="tablist" aria-label="Calendar view" className="flex gap-1 rounded-full border border-line bg-page p-1">
            {VIEWS.map(([key, label, icon]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={view === key}
                onClick={() => setView(key)}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[0.72rem] font-extrabold transition-all duration-300 ${
                  view === key ? "bg-ink text-white shadow-[var(--shadow-sm)]" : "text-muted hover:text-ink"
                }`}
              >
                <Icon name={icon} className="h-3.5 w-3.5" />
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {view === "calendar" ? (
        <div key="calendar" className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-6">
          {MONTHS.map((month, index) => {
            const extra = EXTRA[index];
            const done = index < 10;
            const current = index === 10;
            return (
              <div
                key={month}
                className={`animate-[stage-in_500ms_var(--ease-out)_both] rounded-2xl border p-3 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[var(--shadow-sm)] ${
                  current ? "border-primary bg-primary/[0.04]" : "border-line bg-white"
                }`}
                style={{ animationDelay: `${index * 40}ms` }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[0.78rem] font-extrabold text-ink">{month}</span>
                  {done ? (
                    <Icon name="check" className="h-3.5 w-3.5 text-success" strokeWidth={2.6} />
                  ) : current ? (
                    <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
                  ) : null}
                </div>
                <div className="mt-2.5 grid gap-1">
                  <span className={`h-1.5 rounded-full ${TYPES.regular.bar} ${done ? "opacity-40" : ""}`} />
                  {extra ? <span className={`h-1.5 w-2/3 rounded-full ${TYPES[extra].bar} ${done ? "opacity-40" : ""}`} /> : null}
                </div>
                <p className="mono mt-2 text-[0.55rem] text-muted">{extra ? "2 cycles" : "1 cycle"}</p>
              </div>
            );
          })}
        </div>
      ) : (
        <ul key="list" className="mt-5 grid gap-2">
          {LIST.map((item, index) => (
            <li
              key={item.period}
              className="grid animate-[stage-in_500ms_var(--ease-out)_both] items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3 sm:grid-cols-[1.2fr_0.6fr_1.6fr_0.7fr]"
              style={{ animationDelay: `${index * 70}ms` }}
            >
              <div className="flex items-center gap-2.5">
                <span className={`h-8 w-1.5 rounded-full ${TYPES[item.type].bar}`} />
                <div>
                  <p className="text-sm font-extrabold text-ink">{item.period}</p>
                  <span className={`mono rounded-full px-1.5 py-0.5 text-[0.55rem] font-semibold ${TYPES[item.type].chip}`}>
                    {TYPES[item.type].label}
                  </span>
                </div>
              </div>
              <p className="mono text-[0.68rem] text-muted">Pay day {item.payDay}</p>
              <div className="flex flex-wrap gap-1.5">
                {item.tasks.map((task) => (
                  <span key={task} className="mono inline-flex items-center gap-1 rounded-full bg-page px-2 py-0.5 text-[0.6rem] text-muted">
                    <Icon name="clock" className="h-3 w-3" />
                    {task}
                  </span>
                ))}
              </div>
              <span className="mono text-[0.62rem] font-semibold text-secondary-dark sm:text-right">{item.status}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
