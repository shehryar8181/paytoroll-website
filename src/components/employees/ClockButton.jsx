"use client";

import { useEffect, useState } from "react";
import Icon from "@/components/ui/Icon";

function format(seconds) {
  const h = String(Math.floor(seconds / 3600)).padStart(2, "0");
  const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
  const s = String(seconds % 60).padStart(2, "0");
  return `${h}:${m}:${s}`;
}

/** Interactive clock-in control for the Time and Attendance phone mock-up. */
export default function ClockButton() {
  const [start, setStart] = useState(null);
  const [now, setNow] = useState(0);
  const clockedIn = start !== null;

  useEffect(() => {
    if (start === null) return undefined;
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [start]);

  const elapsed = clockedIn ? Math.max(0, Math.floor((now - start) / 1000)) : 0;

  return (
    <div className="flex flex-col items-center rounded-[1.4rem] bg-page px-4 py-5">
      <p className="mono text-[0.6rem] uppercase tracking-[0.14em] text-muted">
        {clockedIn ? "On the clock" : "Not clocked in"}
      </p>
      <p className="mono mt-1 text-2xl font-semibold tabular-nums text-ink">{format(elapsed)}</p>
      <button
        type="button"
        aria-pressed={clockedIn}
        onClick={() => {
          if (clockedIn) {
            setStart(null);
          } else {
            const time = Date.now();
            setStart(time);
            setNow(time);
          }
        }}
        className={`group relative mt-4 grid h-24 w-24 place-items-center rounded-full text-white shadow-[var(--shadow-md)] transition-all duration-500 ease-[var(--ease-spring)] hover:scale-105 active:scale-95 ${
          clockedIn ? "bg-ink" : "bg-[image:var(--grad-brand)]"
        }`}
      >
        <span
          aria-hidden
          className={`absolute inset-0 rounded-full ${
            clockedIn ? "animate-ping bg-secondary/30 [animation-duration:2s]" : "bg-transparent"
          }`}
        />
        <span className="relative flex flex-col items-center gap-1">
          <Icon name="clock" className="h-5 w-5" />
          <span className="text-xs font-extrabold">{clockedIn ? "Clock out" : "Clock in"}</span>
        </span>
      </button>
    </div>
  );
}
