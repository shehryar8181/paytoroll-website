"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "@/components/ui/Icon";

const DURATION = 7000;
const ICONS = ["globe", "building", "user"];

/** Auto-advancing tab set; `visuals` are server-rendered elements, one per portal. */
export default function PortalTabs({ portals, visuals }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [cycle, setCycle] = useState(0);
  const rootRef = useRef(null);

  useEffect(() => {
    if (paused) return undefined;
    const timer = setTimeout(() => {
      setActive((current) => (current + 1) % portals.length);
      setCycle((value) => value + 1);
    }, DURATION);
    return () => clearTimeout(timer);
  }, [active, paused, cycle, portals.length]);

  const select = (index) => {
    setActive(index);
    setCycle((value) => value + 1);
  };

  return (
    <div
      ref={rootRef}
      className="mt-14 grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div role="tablist" aria-label="PaytoRoll workspaces" data-stagger className="grid gap-3">
        {portals.map((portal, index) => {
          const selected = index === active;
          return (
            <button
              key={portal.title}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => select(index)}
              onFocus={() => select(index)}
              className={`group relative overflow-hidden rounded-[1.5rem] border p-6 text-left transition-all duration-500 ease-[var(--ease-out)] ${
                selected
                  ? "border-white/15 bg-white/[0.07]"
                  : "border-transparent hover:border-white/10 hover:bg-white/[0.03]"
              }`}
            >
              <div className="flex items-start gap-4">
                <span
                  className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl transition-all duration-500 ease-[var(--ease-spring)] ${
                    selected ? "scale-110 bg-primary text-white" : "bg-white/[0.06] text-white/60 group-hover:text-white"
                  }`}
                >
                  <Icon name={ICONS[index]} className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-lg font-extrabold text-white">{portal.title}</h3>
                    <span className="mono text-xs text-white/40">0{index + 1}</span>
                  </div>
                  <p className={`mt-1 text-sm font-bold ${selected ? "text-[#6fe3dd]" : "text-white/55"}`}>
                    {portal.summary}
                  </p>
                  <div
                    className={`grid transition-all duration-700 ease-[var(--ease-out)] ${
                      selected ? "mt-3 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <p className="overflow-hidden text-[0.95rem] leading-relaxed text-white/65">{portal.body}</p>
                  </div>
                </div>
              </div>
              {selected ? (
                <span className="absolute inset-x-6 bottom-0 h-0.5 overflow-hidden rounded-full bg-white/10">
                  <span
                    key={cycle}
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

      <div className="relative min-h-[22rem] lg:sticky lg:top-28">
        {visuals.map((visual, index) => (
          <div
            key={index}
            role="tabpanel"
            aria-hidden={index !== active}
            className={`transition-[opacity,translate,scale] duration-700 ease-[var(--ease-out)] ${
              index === active
                ? "relative translate-y-0 scale-100 opacity-100"
                : "pointer-events-none absolute inset-x-0 top-0 translate-y-6 scale-95 opacity-0"
            }`}
          >
            {visual}
          </div>
        ))}
      </div>
    </div>
  );
}
