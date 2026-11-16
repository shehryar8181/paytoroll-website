"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "@/components/ui/Icon";

const INTERVAL = 3800;

const ROUTES = [
  { icon: "sparkle", label: "Automatic approval", meta: "Below configured value", tone: "bg-success text-white", ring: "ring-success/40" },
  { icon: "building", label: "Department head", meta: "Additional approval", tone: "bg-primary text-white", ring: "ring-primary/40" },
];

export default function SalaryRouteToggle({ options }) {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0.4,
    });
    if (rootRef.current) observer.observe(rootRef.current);
    return () => observer.disconnect();
  }, []);

  const paused = hovered || !visible;

  const advance = () => setActive((value) => (value + 1) % options.length);

  const select = (index) => {
    setAuto(false);
    setActive(index);
  };

  return (
    <div ref={rootRef} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
      <div aria-hidden className="bg-dots relative rounded-[1.25rem] border border-line bg-page p-5">
        <div className="flex flex-col items-center">
          <div className="flex items-center gap-2.5 rounded-xl border border-line bg-white px-3 py-2 shadow-[var(--shadow-sm)]">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-ink text-white">
              <Icon name="coins" className="h-3.5 w-3.5" />
            </span>
            <span className="text-[0.75rem] font-extrabold text-ink">Salary increase request</span>
          </div>
          <span className="h-5 w-0.5 bg-line" />
          <div className="flex items-center gap-2 rounded-full border-2 border-violet/40 bg-white px-3.5 py-1.5">
            <Icon name="flow" className="h-3.5 w-3.5 text-violet" />
            <span className="mono text-[0.66rem] font-semibold text-ink">Salary-increase % &gt; configured value?</span>
          </div>
        </div>

        <div className="relative mx-auto mt-0 h-6 w-1/2">
          <span className={`absolute left-0 top-0 h-full w-1/2 rounded-tl-xl border-l-2 border-t-2 transition-colors duration-500 ${active === 0 ? "border-success" : "border-line"}`} />
          <span className={`absolute right-0 top-0 h-full w-1/2 rounded-tr-xl border-r-2 border-t-2 transition-colors duration-500 ${active === 1 ? "border-primary" : "border-line"}`} />
        </div>

        <div className="grid grid-cols-2 gap-3">
          {ROUTES.map((route, index) => {
            const on = index === active;
            return (
              <div key={route.label} className="flex flex-col items-center gap-2">
                <span className={`mono rounded-full px-2 py-0.5 text-[0.58rem] font-semibold transition-colors duration-500 ${on ? "bg-ink text-white" : "bg-white text-muted"}`}>
                  {index === 0 ? "No" : "Yes"}
                </span>
                <div
                  className={`flex w-full items-center gap-2.5 rounded-xl border bg-white p-2.5 transition-all duration-500 ease-[var(--ease-spring)] ${
                    on ? `scale-105 border-transparent shadow-[var(--shadow-md)] ring-2 ${route.ring}` : "scale-95 border-line opacity-45"
                  }`}
                >
                  <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg ${route.tone}`}>
                    <Icon name={route.icon} className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[0.74rem] font-extrabold text-ink">{route.label}</p>
                    <p className="mono truncate text-[0.56rem] text-muted">{route.meta}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-4 flex justify-center">
          <span
            key={active}
            className="flex animate-[stage-in_0.6s_var(--ease-out)_both] items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[0.7rem] font-bold text-ink shadow-[var(--shadow-sm)]"
          >
            <span className={`h-2 w-2 rounded-full ${active === 0 ? "bg-success" : "bg-primary"}`} />
            {active === 0 ? "Completed automatically" : "Awaiting department head"}
          </span>
        </div>
      </div>

      <div className="mt-4 grid gap-3 md:grid-cols-2">
        {options.map((option, index) => {
          const on = index === active;
          return (
            <button
              key={option.title}
              type="button"
              aria-pressed={on}
              onClick={() => select(index)}
              className={`group relative overflow-hidden rounded-[1.25rem] border p-5 text-left transition-all duration-500 ease-[var(--ease-out)] ${
                on ? "border-primary/40 bg-white shadow-[var(--shadow-md)]" : "border-line bg-page hover:border-primary/25 hover:bg-white"
              }`}
            >
              <span className="flex items-center justify-between gap-3">
                <span className="text-base font-extrabold text-ink">{option.title}</span>
                <span className={`relative h-5 w-9 shrink-0 rounded-full transition-colors duration-500 ${on ? "bg-primary" : "bg-ink/10"}`}>
                  <span className={`absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform duration-500 ease-[var(--ease-spring)] ${on ? "translate-x-4" : ""}`} />
                </span>
              </span>
              <span className="mt-2 block text-[0.9rem] leading-relaxed text-muted">{option.body}</span>
              {on && auto ? (
                <span className="absolute inset-x-5 bottom-0 h-0.5 overflow-hidden rounded-full bg-ink/5">
                  <span
                    key={active}
                    className="block h-full origin-left rounded-full bg-[image:var(--grad-brand)]"
                    style={{ animation: `progress-x ${INTERVAL}ms linear forwards`, animationPlayState: paused ? "paused" : "running" }}
                    onAnimationEnd={advance}
                  />
                </span>
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}
