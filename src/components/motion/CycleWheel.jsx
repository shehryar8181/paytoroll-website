"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "@/components/ui/Icon";
import { gsap, prefersReducedMotion, ScrollTrigger } from "@/lib/motion";

function polar(index, count, radius) {
  const angle = (index / count) * Math.PI * 2 - Math.PI / 2;
  return {
    x: 50 + Math.cos(angle) * radius,
    y: 50 + Math.sin(angle) * radius,
    deg: (angle * 180) / Math.PI,
  };
}

/**
 * Scroll-pinned chronograph dial. The ring rotates so the active stage
 * docks under the top marker; each chip counter-rotates to stay upright.
 */
export default function CycleWheel({ stages, intro, mobileList = true }) {
  const rootRef = useRef(null);
  const dialRef = useRef(null);
  const progressRef = useRef(null);
  const activeRef = useRef(0);
  const [active, setActive] = useState(0);
  const count = stages.length;
  const stage = stages[active];

  useEffect(() => {
    const root = rootRef.current;
    const dial = dialRef.current;
    if (!root || !dial || prefersReducedMotion()) return undefined;
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const chips = dial.querySelectorAll("[data-chip]");
      const bar = progressRef.current;

      const trigger = ScrollTrigger.create({
        trigger: root,
        start: "top top",
        end: `+=${count * 42}%`,
        pin: true,
        pinSpacing: true,
        invalidateOnRefresh: true,
        scrub: 0.7,
        onUpdate: (self) => {
          const next = Math.min(count - 1, Math.floor(self.progress * count));
          const turn = -self.progress * 360;
          gsap.set(dial, { rotate: turn, transformOrigin: "50% 50%" });
          gsap.set(chips, { rotate: -turn });
          if (bar) bar.style.transform = `scaleX(${Math.max(self.progress, 0.04)})`;
          if (next !== activeRef.current) {
            activeRef.current = next;
            setActive(next);
          }
        },
      });

      const onResize = () => trigger.refresh();
      window.addEventListener("resize", onResize);
      return () => {
        window.removeEventListener("resize", onResize);
        trigger.kill();
      };
    });

    return () => mm.revert();
  }, [count]);

  return (
    <div data-no-reveal>
      <div ref={rootRef} className="relative hidden min-h-svh lg:block">
        <div className="container-wide grid min-h-svh w-full items-start gap-12 pb-10 pt-[max(5rem,8vh)] lg:grid-cols-[0.92fr_1.08fr] lg:gap-10 xl:gap-16">
          <div className="relative z-10 flex max-w-xl flex-col">
            {intro}

            <div className="mt-8 overflow-hidden rounded-[1.25rem] bg-white/30 ring-1 ring-line">
              <div className="flex items-start gap-5 p-5 md:p-6">
                <p className="text-[3.3rem] font-bold text-gradient leading-none tabular-nums">
                  {String(stage.n).padStart(2, "0")}
                </p>
                <div className="min-w-0 flex-1 pt-1">
                  <p className="mono text-[0.62rem] uppercase tracking-[0.16em] text-muted">
                    Stage {String(stage.n).padStart(2, "0")} of {String(count).padStart(2, "0")}
                  </p>
                  <p className="text-[1.25rem] font-semibold leading-tight tracking-[-0.03em] text-ink">
                    {stage.name}
                  </p>
                  <p className="text-[0.95rem] mt-1 leading-relaxed text-muted">
                    {stage.summary}
                  </p>
                </div>
              </div>
              <div className="h-0.75 overflow-hidden bg-line">
                <span
                  ref={progressRef}
                  className="block h-full origin-left bg-primary"
                  style={{ transform: "scaleX(0.04)" }}
                />
              </div>
            </div>
          </div>

          <div className="relative mx-auto aspect-square w-full max-w-[38rem] shrink-0 self-center overflow-visible">
            <div
              aria-hidden
              className="absolute left-1/2 top-[6.5%] z-30 flex h-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center"
            >
              {/* <span className="mono rounded-full bg-white px-3 py-1 text-[0.55rem] uppercase tracking-[0.16em] text-muted ring-1 ring-line">
                Locked
              </span> */}
            </div>

            <div
              aria-hidden
              className="absolute inset-[6%] rounded-full border border-dashed border-line"
            />

            <div aria-hidden className="pointer-events-none absolute inset-0">
              <span className="absolute left-1/2 top-[17%] h-[30%] w-px -translate-x-1/2 bg-primary/50" />
            </div>

            <div ref={dialRef} className="absolute inset-0 will-change-transform">
              <svg aria-hidden className="absolute inset-0 h-full w-full" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="36"
                  fill="none"
                  stroke="var(--line)"
                  strokeWidth="0.45"
                  strokeDasharray="1 1.5"
                />
              </svg>

              {stages.map((item, index) => {
                const node = polar(index, count, 36);
                const current = index === active;
                const done = index < active;
                const label = polar(index, count, 46.5);
                return (
                  <div key={item.n} className="absolute inset-0">
                    <div
                      className="absolute"
                      style={{ left: `${node.x}%`, top: `${node.y}%`, transform: "translate(-50%, -50%)" }}
                    >
                      <div data-chip>
                        <span
                          className={`grid h-10 w-10 place-items-center rounded-full text-xs font-semibold transition-colors duration-500 ${
                            current
                              ? "bg-primary text-white"
                              : done
                                ? "bg-ink text-white"
                                : "bg-white text-muted ring-1 ring-line"
                          }`}
                        >
                          {done && !current ? (
                            <Icon name="check" className="h-3.5 w-3.5" strokeWidth={2.4} />
                          ) : (
                            <span className="mono tabular-nums">{String(item.n).padStart(2, "0")}</span>
                          )}
                        </span>
                      </div>
                    </div>

                    <div
                      className="absolute"
                      style={{ left: `${label.x}%`, top: `${label.y}%`, transform: "translate(-50%, -50%)" }}
                    >
                      <div data-chip>
                        <span
                          className={`block w-[6.75rem] text-center text-[0.7rem] font-medium leading-tight transition-colors duration-500 ${
                            current ? "text-ink" : "text-muted"
                          }`}
                        >
                          {item.name}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="absolute inset-[30%] grid place-items-center">
              <div className="relative grid h-full w-full place-items-center rounded-full bg-white ring-1 ring-line shadow-[0_18px_40px_-28px_rgba(31,22,36,0.35)]">
                <div className="w-full px-5 text-center">
                  <p className="mono text-[0.56rem] uppercase tracking-[0.2em] text-muted">Locked on</p>
                  <p className="mt-2 min-h-[2.6em] text-[1.05rem] font-semibold leading-tight tracking-[-0.03em] text-ink">
                    {stage.name}
                  </p>
                  <div className="mx-auto mt-4 flex h-1 items-center justify-center gap-1" aria-hidden>
                    {stages.map((item, index) => (
                      <span
                        key={item.n}
                        className={`h-1 rounded-full transition-[width,background-color] duration-500 ${
                          index === active
                            ? "w-3.5 bg-primary"
                            : index < active
                              ? "w-1.5 bg-ink/35"
                              : "w-1.5 bg-line"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container-wide lg:hidden">
        {intro}
        {mobileList ? (
          <div className="mt-8">
            <div className="mb-5 flex items-center justify-between gap-4">
              <p className="mono text-[0.62rem] uppercase tracking-[0.16em] text-muted">Ten-stage cycle</p>
              <p className="font-serif text-3xl leading-none text-ink tabular-nums">
                {String(count).padStart(2, "0")}
              </p>
            </div>
            <ol className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {stages.map((item) => (
                <li
                  key={item.n}
                  className="relative w-[78%] shrink-0 snap-center overflow-hidden rounded-[1.25rem] bg-page p-5 ring-1 ring-line"
                >
                  <p className="mono text-[0.58rem] uppercase tracking-[0.16em] text-muted">
                    Stage {String(item.n).padStart(2, "0")}
                  </p>
                  <p className="mt-3 text-xl font-semibold tracking-[-0.03em] text-ink">{item.name}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.summary}</p>
                </li>
              ))}
            </ol>
          </div>
        ) : null}
      </div>
    </div>
  );
}
