"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "@/components/ui/Icon";
import { gsap, prefersReducedMotion, ScrollTrigger } from "@/lib/motion";

const RADIUS = 46;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

function nodePosition(index, count) {
  const angle = (index / count) * Math.PI * 2 - Math.PI / 2;
  return { left: `${50 + Math.cos(angle) * RADIUS}%`, top: `${50 + Math.sin(angle) * RADIUS}%` };
}

/**
 * Scroll-pinned ten-stage wheel. Stages: { n, name, summary }.
 * `intro` renders beside the wheel; below md it degrades to a plain list.
 */
export default function CycleWheel({ stages, intro, mobileList = true }) {
  const rootRef = useRef(null);
  const ringRef = useRef(null);
  const activeRef = useRef(0);
  const [active, setActive] = useState(0);
  const count = stages.length;
  const stage = stages[active];

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return undefined;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const trigger = ScrollTrigger.create({
        trigger: root,
        start: "top top",
        end: `+=${count * 38}%`,
        pin: true,
        anticipatePin: 1,
        scrub: true,
        onUpdate: (self) => {
          gsap.set(ringRef.current, {
            strokeDashoffset: CIRCUMFERENCE * (1 - self.progress),
          });
          const next = Math.min(count - 1, Math.floor(self.progress * count));
          if (next !== activeRef.current) {
            activeRef.current = next;
            setActive(next);
          }
        },
      });
      return () => trigger.kill();
    });
    return () => mm.revert();
  }, [count]);

  return (
    <div data-no-reveal>
      <div ref={rootRef} className="relative hidden min-h-screen items-center lg:flex">
        <div className="container-wide grid w-full items-center gap-16 py-24 lg:grid-cols-[1fr_1fr]">
          <div>
            {intro}
            <div className="mt-10 overflow-hidden rounded-[1.5rem] border border-line bg-page p-6">
              <div key={active} className="animate-[stage-in_600ms_var(--ease-out)_both]">
                <p className="mono text-xs uppercase tracking-[0.14em] text-primary">
                  Stage {String(stage.n).padStart(2, "0")} / {count}
                </p>
                <p className="mt-2 text-2xl font-extrabold text-ink">{stage.name}</p>
                <p className="mt-2 text-base leading-relaxed text-muted">{stage.summary}</p>
              </div>
            </div>
          </div>

          <div className="relative mx-auto aspect-square w-full max-w-[34rem]">
            <svg aria-hidden className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r={RADIUS} fill="none" stroke="var(--line)" strokeWidth="0.5" />
              <circle
                ref={ringRef}
                cx="50"
                cy="50"
                r={RADIUS}
                fill="none"
                stroke="url(#cycle-grad)"
                strokeWidth="1.1"
                strokeLinecap="round"
                strokeDasharray={CIRCUMFERENCE}
                strokeDashoffset={CIRCUMFERENCE}
              />
              <defs>
                <linearGradient id="cycle-grad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#a31aa1" />
                  <stop offset="55%" stopColor="#6d3fd0" />
                  <stop offset="100%" stopColor="#1ec0b9" />
                </linearGradient>
              </defs>
            </svg>

            <div className="absolute inset-[22%] grid place-items-center rounded-full bg-[radial-gradient(circle,rgba(163,26,161,0.1),transparent_70%)]">
              <div className="text-center">
                <p key={active} className="animate-[stage-in_600ms_var(--ease-out)_both] text-[clamp(4rem,8vw,6.5rem)] font-black leading-none tracking-[-0.06em] text-ink">
                  {String(stage.n).padStart(2, "0")}
                </p>
                <p className="mono mt-2 text-[0.68rem] uppercase tracking-[0.16em] text-muted">of ten stages</p>
              </div>
            </div>

            {stages.map((item, index) => {
              const done = index < active;
              const current = index === active;
              return (
                <span
                  key={item.n}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={nodePosition(index, count)}
                >
                  <span
                    className={`grid h-11 w-11 place-items-center rounded-full border text-xs font-bold transition-all duration-500 ease-[var(--ease-spring)] ${
                      current
                        ? "scale-125 border-primary bg-primary text-white shadow-[0_0_0_8px_rgba(163,26,161,0.12)]"
                        : done
                          ? "border-secondary bg-secondary text-white"
                          : "border-line bg-white text-muted"
                    }`}
                  >
                    {done ? <Icon name="check" className="h-4 w-4" strokeWidth={2.6} /> : <span className="mono">{item.n}</span>}
                  </span>
                  <span
                    className={`absolute left-1/2 top-full mt-2 w-28 -translate-x-1/2 text-center text-[0.7rem] font-bold leading-tight transition-colors duration-300 ${
                      current ? "text-ink" : "text-muted/70"
                    }`}
                  >
                    {item.name}
                  </span>
                </span>
              );
            })}
          </div>
        </div>
      </div>

      <div className={`container-wide pt-20 lg:hidden ${mobileList ? "pb-20" : ""}`}>
        {intro}
        <ol className={`mt-10 grid gap-3 ${mobileList ? "" : "hidden"}`}>
          {stages.map((item) => (
            <li key={item.n} className="surface flex gap-4 p-5">
              <span className="mono grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink text-xs text-white">
                {item.n}
              </span>
              <div>
                <p className="font-extrabold text-ink">{item.name}</p>
                <p className="mt-1 text-sm text-muted">{item.summary}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
