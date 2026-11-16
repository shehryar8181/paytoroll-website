"use client";

import { useEffect, useState } from "react";
import Icon from "@/components/ui/Icon";

const DURATION = 6500;
const ICONS = ["plug", "upload", "user"];
const TONES = ["bg-violet", "bg-secondary", "bg-primary"];

function IntegrationMock() {
  return (
    <div className="grid gap-3">
      <div className="flex items-center gap-3">
        <div className="flex flex-1 items-center gap-3 rounded-2xl border border-line bg-white p-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-violet/10 text-violet">
            <Icon name="building" className="h-5 w-5" />
          </span>
          <div>
            <p className="text-sm font-extrabold text-ink">Workday</p>
            <p className="mono text-[0.58rem] text-muted">Vendor · plugin v2</p>
          </div>
        </div>
        <div className="relative h-0.5 w-16 overflow-hidden rounded-full bg-line">
          <span className="absolute inset-y-0 left-0 w-1/2 animate-[method-flow_1.4s_linear_infinite] rounded-full bg-[image:var(--grad-brand)]" />
        </div>
        <div className="flex flex-1 items-center gap-3 rounded-2xl border border-primary/30 bg-primary/[0.04] p-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-[image:var(--grad-brand)] text-white">
            <Icon name="layers" className="h-5 w-5" />
          </span>
          <div>
            <p className="text-sm font-extrabold text-ink">PaytoRoll</p>
            <p className="mono text-[0.58rem] text-success">● Connected</p>
          </div>
        </div>
      </div>
      <div className="rounded-2xl border border-line bg-white p-4">
        <p className="mono text-[0.6rem] uppercase tracking-[0.14em] text-muted">SFTP schedule</p>
        <div className="mt-3 grid grid-cols-7 gap-1.5">
          {["M", "T", "W", "T", "F", "S", "S"].map((day, index) => (
            <span
              key={index}
              className={`mono grid h-9 place-items-center rounded-lg text-[0.62rem] font-semibold ${
                index < 5 ? "bg-violet text-white" : "bg-page text-muted"
              }`}
            >
              {day}
            </span>
          ))}
        </div>
        <div className="mono mt-3 flex items-center justify-between text-[0.62rem] text-muted">
          <span>Download · 02:00</span>
          <span>Import · 02:15</span>
        </div>
      </div>
    </div>
  );
}

function UploadMock() {
  return (
    <div className="grid gap-3">
      <div className="grid place-items-center rounded-2xl border-2 border-dashed border-secondary/50 bg-secondary/[0.05] px-4 py-7 text-center">
        <span className="grid h-11 w-11 animate-[float-y_3s_ease-in-out_infinite] place-items-center rounded-2xl bg-secondary text-white">
          <Icon name="upload" className="h-5 w-5" />
        </span>
        <p className="mt-3 text-sm font-extrabold text-ink">overtime_november.xlsx</p>
        <p className="mono text-[0.58rem] text-muted">Template · Overtime</p>
      </div>
      <div className="rounded-2xl border border-line bg-white p-4">
        <div className="flex items-center justify-between text-[0.72rem] font-bold text-ink">
          <span>Parsing source</span>
          <span className="mono text-secondary-dark">312 rows</span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-ink/[0.06]">
          <div className="h-full origin-left animate-[bar-grow-x_2.2s_var(--ease-out)_both] rounded-full bg-secondary" />
        </div>
        <div className="mono mt-3 grid grid-cols-2 gap-1.5 text-[0.6rem]">
          {[["Emp ID", "Employee number"], ["Hours", "Overtime hours"]].map(([from, to]) => (
            <span key={from} className="flex items-center gap-1 rounded-lg bg-page px-2 py-1.5 text-muted">
              {from}
              <Icon name="arrow" className="h-3 w-3" />
              <span className="font-semibold text-ink">{to}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function ManualMock() {
  return (
    <div className="rounded-2xl border border-line bg-white p-4">
      <p className="mono text-[0.6rem] uppercase tracking-[0.14em] text-muted">Employee · E-1042 · One-time payment</p>
      <div className="mt-3 grid gap-2.5">
        {[
          ["Pay element", "Referral bonus"],
          ["Amount", "750.00"],
          ["Period", "November 2026"],
        ].map(([label, value], index) => (
          <div key={label}>
            <span className="text-[0.68rem] font-bold text-muted">{label}</span>
            <span className="mt-1 flex items-center rounded-xl border border-line bg-page px-3 py-2 text-[0.82rem] font-bold text-ink">
              <span
                className="inline-block overflow-hidden whitespace-nowrap"
                style={{ animation: `method-type 1s ${0.2 + index * 0.6}s steps(14) both` }}
              >
                {value}
              </span>
              {index === 2 ? <span className="ml-0.5 h-4 w-px animate-pulse bg-primary" /> : null}
            </span>
          </div>
        ))}
      </div>
      <div className="mt-4 flex justify-end">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3.5 py-2 text-[0.72rem] font-extrabold text-white">
          <Icon name="check" className="h-3.5 w-3.5" strokeWidth={2.6} />
          Save entry
        </span>
      </div>
    </div>
  );
}

const MOCKS = [IntegrationMock, UploadMock, ManualMock];

export default function MethodSwitcher({ methods }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [manual, setManual] = useState(false);
  const Mock = MOCKS[active];

  useEffect(() => {
    if (paused || manual) return undefined;
    const timer = setTimeout(() => setActive((current) => (current + 1) % methods.length), DURATION);
    return () => clearTimeout(timer);
  }, [active, paused, manual, methods.length]);

  const select = (index) => {
    setActive(index);
    setManual(true);
  };

  return (
    <div
      data-no-reveal
      className="mt-14 grid items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-14"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <style>{`@keyframes method-flow{from{transform:translateX(-100%)}to{transform:translateX(200%)}}@keyframes method-type{from{max-width:0}to{max-width:14ch}}`}</style>
      <div role="tablist" aria-label="Data-entry methods" className="grid gap-3">
        {methods.map((method, index) => {
          const selected = index === active;
          return (
            <button
              key={method.title}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => select(index)}
              className={`group relative overflow-hidden rounded-[1.5rem] border p-6 text-left transition-all duration-500 ease-[var(--ease-out)] ${
                selected
                  ? "border-primary/30 bg-white shadow-[var(--shadow-md)]"
                  : "border-line bg-page hover:border-primary/20 hover:bg-white"
              }`}
            >
              <div className="flex items-start gap-4">
                <span
                  className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl transition-all duration-500 ease-[var(--ease-spring)] ${
                    selected ? `scale-110 text-white ${TONES[index]}` : "bg-ink/[0.06] text-muted group-hover:text-ink"
                  }`}
                >
                  <Icon name={ICONS[index]} className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-lg font-extrabold text-ink">{method.title}</h3>
                    <span className={`mono text-xs ${selected ? "text-primary" : "text-muted/60"}`}>{method.number}</span>
                  </div>
                  <p className="mt-1.5 text-[0.93rem] leading-relaxed text-muted">{method.body}</p>
                </div>
              </div>
              {selected && !manual ? (
                <span className="absolute inset-x-6 bottom-0 h-0.5 overflow-hidden rounded-full bg-line">
                  <span
                    key={active}
                    className="block h-full origin-left rounded-full bg-[image:var(--grad-brand)]"
                    style={{
                      animation: `progress-x ${DURATION}ms linear forwards`,
                      animationPlayState: paused ? "paused" : "running",
                    }}
                  />
                </span>
              ) : null}
            </button>
          );
        })}
      </div>

      <div className="shot-frame relative p-4 md:p-6" role="tabpanel" aria-label={methods[active].title}>
        <div aria-hidden className="bg-dots mask-radial absolute inset-0 opacity-50" />
        <div className="relative flex items-center justify-between pb-4">
          <span className="mono text-[0.62rem] uppercase tracking-[0.14em] text-muted">Method {methods[active].number}</span>
          <span className="flex gap-1">
            {methods.map((method, index) => (
              <span
                key={method.title}
                className={`h-1.5 rounded-full transition-all duration-500 ${index === active ? `w-6 ${TONES[index]}` : "w-1.5 bg-ink/15"}`}
              />
            ))}
          </span>
        </div>
        <div key={active} className="relative animate-[stage-in_600ms_var(--ease-out)_both]">
          <Mock />
        </div>
      </div>
    </div>
  );
}
