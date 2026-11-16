"use client";

import { useState } from "react";
import Icon from "@/components/ui/Icon";

const MAPPINGS = [
  ["Employee No", "Employee number", true],
  ["Basic", "Basic salary", true],
  ["Housing", "Housing allowance", true],
  ["Eff. date", "Effective date", false],
];

const REVIEW = [
  ["E-1042", "4,850.00", "1,200.00", "ok"],
  ["E-1043", "3,920.00", "950.00", "ok"],
  ["E-1047", "5,100.00", "—", "warn"],
  ["E-1051", "4,400.00", "1,050.00", "ok"],
];

function DetailsPanel() {
  return (
    <div className="grid gap-2.5">
      {[
        ["Template", "Compensation · Salary and allowances"],
        ["Upload name", "November salary changes"],
        ["Effective period", "November 2026"],
      ].map(([label, value]) => (
        <div key={label} className="rounded-xl border border-line bg-white px-3.5 py-2.5">
          <p className="mono text-[0.56rem] uppercase tracking-[0.12em] text-muted">{label}</p>
          <p className="text-[0.85rem] font-bold text-ink">{value}</p>
        </div>
      ))}
    </div>
  );
}

function ParsePanel() {
  return (
    <div className="grid gap-3">
      <div className="flex items-center gap-3 rounded-2xl border border-line bg-white p-3.5">
        <span className="mono grid h-10 w-10 place-items-center rounded-xl bg-success/15 text-[0.6rem] font-semibold text-success">XLSX</span>
        <div className="flex-1">
          <p className="text-[0.85rem] font-extrabold text-ink">salary_changes_nov.xlsx</p>
          <p className="mono text-[0.58rem] text-muted">Sheet 1 · 312 rows · 9 columns</p>
        </div>
        <Icon name="check" className="h-4 w-4 text-success" strokeWidth={2.6} />
      </div>
      {["Reading header row", "Detecting columns", "Parsing rows"].map((label, index) => (
        <div key={label}>
          <div className="flex justify-between text-[0.72rem] font-bold text-ink">
            <span>{label}</span>
            <span className="mono text-muted">100%</span>
          </div>
          <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-ink/[0.06]">
            <div
              className="h-full origin-left animate-[bar-grow-x_1s_var(--ease-out)_both] rounded-full bg-[image:var(--grad-brand)]"
              style={{ animationDelay: `${index * 350}ms` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function MapPanel() {
  return (
    <ul className="grid gap-2">
      {MAPPINGS.map(([from, to, mapped], index) => (
        <li
          key={from}
          className="grid animate-[stage-in_500ms_var(--ease-out)_both] grid-cols-[1fr_auto_1fr] items-center gap-2"
          style={{ animationDelay: `${index * 90}ms` }}
        >
          <span className="mono truncate rounded-xl border border-line bg-white px-3 py-2 text-[0.68rem] text-ink">{from}</span>
          <Icon name="arrow" className={`h-4 w-4 ${mapped ? "text-secondary-dark" : "text-warning"}`} />
          <span
            className={`truncate rounded-xl border px-3 py-2 text-[0.72rem] font-bold ${
              mapped ? "border-secondary/40 bg-secondary/[0.06] text-ink" : "border-dashed border-warning/60 text-[#b7791f]"
            }`}
          >
            {mapped ? to : `Select field · ${to}?`}
          </span>
        </li>
      ))}
    </ul>
  );
}

function ReviewPanel() {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-white">
      <div className="mono grid grid-cols-[1fr_1fr_1fr_auto] gap-3 bg-page px-3.5 py-2 text-[0.56rem] uppercase tracking-[0.12em] text-muted">
        <span>Employee</span>
        <span>Basic</span>
        <span>Housing</span>
        <span>OK</span>
      </div>
      {REVIEW.map(([id, basic, housing, status], index) => (
        <div
          key={id}
          className="mono grid animate-[stage-in_500ms_var(--ease-out)_both] grid-cols-[1fr_1fr_1fr_auto] items-center gap-3 border-t border-line px-3.5 py-2 text-[0.7rem] text-ink"
          style={{ animationDelay: `${index * 80}ms` }}
        >
          <span className="font-semibold">{id}</span>
          <span>{basic}</span>
          <span className={status === "warn" ? "text-[#b7791f]" : ""}>{housing}</span>
          <span className={`h-2 w-2 rounded-full ${status === "warn" ? "bg-warning" : "bg-success"}`} />
        </div>
      ))}
    </div>
  );
}

const PANELS = [DetailsPanel, ParsePanel, MapPanel, ReviewPanel];

export default function UploadWizard({ steps }) {
  const [active, setActive] = useState(0);
  const Panel = PANELS[active];
  const last = active === steps.length - 1;

  return (
    <div data-no-reveal className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
      <ol className="relative grid gap-2">
        {steps.map((step, index) => {
          const selected = index === active;
          const done = index < active;
          return (
            <li key={step.number}>
              <button
                type="button"
                onClick={() => setActive(index)}
                aria-current={selected ? "step" : undefined}
                className={`group flex w-full gap-4 rounded-[1.35rem] border p-5 text-left transition-all duration-500 ease-[var(--ease-out)] ${
                  selected ? "border-white/15 bg-white/[0.07]" : "border-transparent hover:border-white/10 hover:bg-white/[0.03]"
                }`}
              >
                <span
                  className={`mono grid h-10 w-10 shrink-0 place-items-center rounded-full border text-xs font-semibold transition-all duration-500 ease-[var(--ease-spring)] ${
                    selected
                      ? "scale-110 border-primary bg-primary text-white"
                      : done
                        ? "border-secondary bg-secondary text-white"
                        : "border-white/15 text-white/60"
                  }`}
                >
                  {done ? <Icon name="check" className="h-4 w-4" strokeWidth={2.6} /> : step.number}
                </span>
                <span>
                  <span className="block text-lg font-extrabold text-white">{step.title}</span>
                  <span className="mt-1 block text-[0.93rem] leading-relaxed text-white/65">{step.body}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <div className="theme-light shot-frame p-4 md:p-6 lg:sticky lg:top-28">
        <div className="flex items-center justify-between">
          <div>
            <p className="mono text-[0.6rem] uppercase tracking-[0.14em] text-muted">Custom upload · Step {steps[active].number}</p>
            <p className="text-base font-extrabold text-ink">{steps[active].title}</p>
          </div>
          <span className="flex gap-1" aria-hidden>
            {steps.map((step, index) => (
              <span
                key={step.number}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  index === active ? "w-6 bg-primary" : index < active ? "w-3 bg-secondary" : "w-1.5 bg-ink/15"
                }`}
              />
            ))}
          </span>
        </div>
        <div key={active} className="mt-4 min-h-[13.5rem] animate-[stage-in_500ms_var(--ease-out)_both]">
          <Panel />
        </div>
        <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
          <button
            type="button"
            onClick={() => setActive((current) => Math.max(0, current - 1))}
            disabled={active === 0}
            className="rounded-full px-4 py-2 text-[0.78rem] font-extrabold text-muted transition-colors hover:text-ink disabled:opacity-40"
          >
            Back
          </button>
          <button
            type="button"
            onClick={() => setActive((current) => (last ? 0 : current + 1))}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-[0.78rem] font-extrabold text-white shadow-[0_10px_24px_-10px_rgba(163,26,161,0.8)] transition-colors hover:bg-ink"
          >
            {last ? "Complete upload" : "Next"}
            <Icon name={last ? "check" : "arrow"} className="h-3.5 w-3.5" strokeWidth={2.6} />
          </button>
        </div>
      </div>
    </div>
  );
}
