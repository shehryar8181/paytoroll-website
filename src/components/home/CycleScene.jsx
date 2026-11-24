"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "@/components/ui/Icon";
import { gsap, prefersReducedMotion, watchLive } from "@/lib/motion";

const NODE_RADIUS = 39; // % of the dial box
const LABEL_RADIUS = 26.5;
const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

// Stage 0 sits at nine o'clock; later stages wait below it and roll up.
function polar(index, count, radius) {
  const angle = Math.PI - (index / count) * Math.PI * 2;
  return {
    left: `${(50 + Math.cos(angle) * radius).toFixed(3)}%`,
    top: `${(50 + Math.sin(angle) * radius).toFixed(3)}%`,
  };
}

const TICKS = Array.from({ length: 120 }, (_, index) => {
  const angle = (index / 120) * Math.PI * 2;
  const inner = index % 12 === 0 ? 44.4 : 46.2;
  return {
    x1: (50 + Math.cos(angle) * inner).toFixed(2),
    y1: (50 + Math.sin(angle) * inner).toFixed(2),
    x2: (50 + Math.cos(angle) * 47.6).toFixed(2),
    y2: (50 + Math.sin(angle) * 47.6).toFixed(2),
    major: index % 12 === 0,
  };
});

function Reel({ value }) {
  return (
    <span className="odo-reel" style={{ transform: `translateY(-${value}em)` }}>
      {DIGITS.map((digit) => (
        <span key={digit}>{digit}</span>
      ))}
    </span>
  );
}

/**
 * Pinned chronograph. An oversized dial, half off the page, rolls one stage
 * per scroll step past a fixed marker while the counter rolls with it.
 * Labels are set radially, each pre-turned so it reads level at the marker;
 * the only thing that moves per frame is the dial itself.
 */
export default function CycleScene({ stages, intro }) {
  const rootRef = useRef(null);
  const activeRef = useRef(0);
  const [active, setActive] = useState(0);
  const count = stages.length;
  const stage = stages[active];

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return undefined;
    const unwatch = watchLive(root);
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const dial = root.querySelector("[data-dial]");
      const bezel = root.querySelector("[data-bezel]");
      const bar = root.querySelector("[data-bar]");
      const proxy = { value: 0 };
      const step = 360 / count;
      let lastTurn = null;

      const place = () => {
        const position = proxy.value * (count - 1);
        // Dwell on each stage: ease between whole steps instead of gliding through them.
        const whole = Math.floor(position);
        const part = position - whole;
        const eased = part < 0.5 ? 16 * part ** 5 : 1 - 16 * (1 - part) ** 5;
        const turn = Math.round((whole + eased) * step * 100) / 100;
        // Plain style writes, and only when the dial actually moved.
        if (turn !== lastTurn) {
          lastTurn = turn;
          dial.style.transform = `rotate(${turn}deg)`;
          bezel.style.transform = `rotate(${(-turn * 0.35).toFixed(2)}deg)`;
        }
        bar.style.transform = `scaleX(${Math.max(0.03, proxy.value).toFixed(4)})`;
        const next = Math.round(position);
        if (next !== activeRef.current) {
          activeRef.current = next;
          setActive(next);
        }
      };

      place();
      const tween = gsap.to(proxy, {
        value: 1,
        ease: "none",
        onUpdate: place,
        scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: true },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => {
      unwatch();
      mm.revert();
    };
  }, [count]);

  return (
    <div ref={rootRef} data-no-reveal data-scene="lg" className="scene" style={{ "--scene-h": "440vh" }}>
      <div className="scene-pin bg-grad-deep">
        {/* ---------- Dial (desktop with motion) ---------- */}
        <div
          aria-hidden
          className="pointer-events-none absolute top-1/2 hidden h-[118vh] w-[118vh] -translate-y-1/2 pin-lg:block"
          style={{ right: "calc(8vw - 59vh)" }}
        >
          <div className="absolute inset-[13%] rounded-full bg-[radial-gradient(closest-side,rgba(224,122,222,0.16),transparent_72%)]" />

          <svg data-bezel data-gpu viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
            {TICKS.map((tick, index) => (
              <line
                key={index}
                x1={tick.x1}
                y1={tick.y1}
                x2={tick.x2}
                y2={tick.y2}
                stroke={tick.major ? "#6fe3dd" : "#fff"}
                strokeOpacity={tick.major ? 0.8 : 0.22}
                strokeWidth={tick.major ? 0.22 : 0.1}
              />
            ))}
            <circle cx="50" cy="50" r="49" fill="none" stroke="#fff" strokeOpacity="0.08" strokeWidth="0.1" />
          </svg>

          <div data-dial data-gpu className="absolute inset-0">
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
              <circle
                cx="50"
                cy="50"
                r={NODE_RADIUS}
                fill="none"
                stroke="#fff"
                strokeOpacity="0.22"
                strokeWidth="0.12"
                strokeDasharray="0.5 0.9"
              />
              <circle cx="50" cy="50" r="18" fill="none" stroke="#fff" strokeOpacity="0.1" strokeWidth="0.1" />
            </svg>

            {stages.map((item, index) => {
              const current = index === active;
              const done = index < active;
              return (
                <div key={item.n}>
                  <div
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                    style={polar(index, count, NODE_RADIUS)}
                  >
                    <div style={{ rotate: `${-index * (360 / count)}deg` }}>
                      <span
                        className={`grid h-11 w-11 place-items-center rounded-full text-xs font-semibold transition-[background-color,color,transform,box-shadow] duration-500 ${
                          current
                            ? "scale-125 bg-white text-primary shadow-[0_0_0_6px_rgba(255,255,255,0.14),0_0_50px_rgba(224,122,222,0.8)]"
                            : done
                              ? "bg-[#6fe3dd] text-night"
                              : "bg-white/[0.08] text-white/70 ring-1 ring-white/20"
                        }`}
                      >
                        {done ? (
                          <Icon name="check" className="h-3.5 w-3.5" strokeWidth={2.6} />
                        ) : (
                          <span className="mono tabular-nums">{String(item.n).padStart(2, "0")}</span>
                        )}
                      </span>
                    </div>
                  </div>
                  <div
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                    style={polar(index, count, LABEL_RADIUS)}
                  >
                    <div style={{ rotate: `${-index * (360 / count)}deg` }}>
                      <span
                        className={`block w-[8.5rem] text-[0.82rem] font-medium leading-tight tracking-[-0.01em] transition-colors duration-500 ${
                          current ? "text-white" : "text-white/40"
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

          {/* Fixed marker at nine o'clock. */}
          <span className="absolute left-[1%] top-1/2 h-px w-[7.4%] -translate-y-1/2 bg-[image:linear-gradient(to_right,transparent,#6fe3dd)]" />
          <span className="absolute left-[8.2%] top-1/2 h-2 w-2 -translate-y-1/2 rotate-45 bg-[#6fe3dd]" />

          <div className="absolute inset-[41.5%] grid place-items-center rounded-full bg-white shadow-[0_0_90px_rgba(224,122,222,0.55)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/payroll-logo.webp" alt="" width={148} height={28} className="h-auto w-[64%]" />
          </div>
        </div>

        <div className="container-wide relative flex flex-col justify-center py-16 pin-lg:h-full pin-lg:pb-[4vh] pin-lg:pt-[calc(var(--header-h)+2vh)]">
          <div className="max-w-[36rem]">{intro}</div>

          {/* ---------- Counter (desktop with motion) ---------- */}
          <div className="mt-[5vh] hidden max-w-[34rem] pin-lg:block">
            <div className="flex items-end gap-5">
              <p
                aria-hidden
                className="odo text-[8.5rem] font-medium tracking-[-0.07em] text-white tabular-nums"
              >
                <Reel value={Math.floor(stage.n / 10)} />
                <Reel value={stage.n % 10} />
              </p>
              <p className="mono pb-5 text-[0.7rem] uppercase tracking-[0.16em] text-white/50">
                of {String(count).padStart(2, "0")} stages
              </p>
            </div>
            <div key={stage.n} className="mt-4 animate-[orbit-in_0.6s_var(--ease-out)_both]">
              <p className="text-[1.9rem] font-medium leading-tight tracking-[-0.035em] text-white">
                {stage.name}
              </p>
              <p className="mt-2 text-[1rem] leading-relaxed text-white/65">{stage.summary}</p>
            </div>
            <div className="mt-7 h-px overflow-hidden bg-white/15">
              <span
                data-bar
                className="block h-full origin-left bg-[image:linear-gradient(to_right,#e07ade,#6fe3dd)]"
                style={{ transform: "scaleX(0.03)" }}
              />
            </div>
          </div>

          {/* ---------- Static list (mobile, tablet, reduced motion) ---------- */}
          <ol className="hide-scrollbar mt-9 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 pin-lg:hidden lg:grid lg:grid-cols-5 lg:overflow-visible">
            {stages.map((item) => (
              <li
                key={item.n}
                className="relative w-[78%] shrink-0 snap-center overflow-hidden rounded-[1.25rem] bg-white/[0.07] p-5 ring-1 ring-white/10 sm:w-[46%] lg:w-auto"
              >
                <p className="text-outline text-[2.6rem] font-medium leading-none tracking-[-0.05em] [--outline:rgba(255,255,255,0.5)]">
                  {String(item.n).padStart(2, "0")}
                </p>
                <p className="mt-4 text-lg font-medium tracking-[-0.03em] text-white">{item.name}</p>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{item.summary}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
