"use client";

import { useEffect, useRef } from "react";
import Icon from "@/components/ui/Icon";
import { gsap, prefersReducedMotion } from "@/lib/motion";

const CHIPS = [
  ["users", "Employee information"],
  ["coins", "Compensation"],
  ["globe", "Country-specific rules"],
  ["layers", "Processing teams"],
  ["check", "Approvals"],
  ["card", "Payments"],
  ["file", "Statutory obligations"],
];

const SCATTER = [
  [-38, -34, -14],
  [30, -40, 10],
  [44, -6, -8],
  [36, 34, 16],
  [-6, 44, -10],
  [-44, 26, 12],
  [-46, -4, 8],
];

function ringPosition(index) {
  const angle = (index / CHIPS.length) * Math.PI * 2 - Math.PI / 2;
  return { x: Math.cos(angle) * 38, y: Math.sin(angle) * 36 };
}

export default function ConvergeChips() {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return undefined;
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const chips = root.querySelectorAll("[data-chip]");
      const lines = root.querySelectorAll("[data-link]");
      const hub = root.querySelector("[data-hub]");
      const stage = root.querySelector("[data-stage]");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top 85%",
          end: "center 45%",
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });

      // Chips sit at their ring position; scatter them with transforms only so scrubbing never triggers layout.
      chips.forEach((chip, index) => {
        const [x, y, rotate] = SCATTER[index];
        const ring = ringPosition(index);
        tl.fromTo(
          chip,
          {
            xPercent: -50,
            yPercent: -50,
            x: () => ((x - ring.x) / 100) * stage.offsetWidth,
            y: () => ((y - ring.y) / 100) * stage.offsetHeight,
            rotate,
            opacity: 0.45,
            force3D: true,
          },
          { xPercent: -50, yPercent: -50, x: 0, y: 0, rotate: 0, opacity: 1, ease: "power2.inOut" },
          0,
        );
      });
      tl.fromTo(hub, { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, ease: "back.out(1.6)" }, 0.35);
      lines.forEach((line, index) => {
        tl.fromTo(
          line,
          { attr: { x2: 50, y2: 50 }, opacity: 0 },
          { attr: { x2: line.dataset.x2, y2: line.dataset.y2 }, opacity: 1, ease: "power2.out" },
          0.55 + index * 0.03,
        );
      });
      tl.fromTo(root.querySelectorAll("[data-mess]"), { opacity: 1 }, { opacity: 0, ease: "none" }, 0);
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={rootRef} data-no-reveal className="relative mt-16">
      <div className="flex flex-wrap justify-center gap-2.5 md:hidden">
        {CHIPS.map(([icon, label]) => (
          <span key={label} className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-bold text-ink">
            <Icon name={icon} className="h-4 w-4 text-primary" />
            {label}
          </span>
        ))}
      </div>

      <div data-stage className="relative hidden h-[34rem] md:block">
        <div aria-hidden data-mess className="absolute inset-0">
          {["Spreadsheet_v7_final.xlsx", "Disconnected system", "Who approves this?", "Email thread (14)"].map(
            (label, index) => (
              <span
                key={label}
                className="mono absolute rounded-lg border border-dashed border-ink/20 bg-white/60 px-3 py-1.5 text-[0.7rem] text-muted line-through decoration-error/50"
                style={{
                  left: `${[8, 70, 14, 66][index]}%`,
                  top: `${[12, 18, 78, 80][index]}%`,
                  rotate: `${[-6, 5, 4, -4][index]}deg`,
                }}
              >
                {label}
              </span>
            ),
          )}
        </div>

        <svg aria-hidden className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {CHIPS.map(([, label], index) => {
            const { x, y } = ringPosition(index);
            return (
              <line
                key={label}
                data-link
                data-x2={50 + x}
                data-y2={50 + y}
                x1="50"
                y1="50"
                x2={50 + x}
                y2={50 + y}
                stroke="url(#converge-grad)"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                vectorEffect="non-scaling-stroke"
              />
            );
          })}
          <defs>
            <linearGradient id="converge-grad" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="100" y2="100">
              <stop offset="0%" stopColor="#a31aa1" />
              <stop offset="100%" stopColor="#1ec0b9" />
            </linearGradient>
          </defs>
        </svg>

        <div data-hub className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="relative grid h-36 w-36 place-items-center rounded-full bg-white shadow-[0_30px_80px_-20px_rgba(163,26,161,0.5)]">
            <span className="absolute inset-0 animate-ping rounded-full border border-primary/30 [animation-duration:3s]" />
            <span className="absolute -inset-4 rounded-full border border-dashed border-primary/20" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/payroll-logo.webp" alt="PaytoRoll" width={148} height={28} className="h-auto w-28" />
          </div>
        </div>

        {CHIPS.map(([icon, label], index) => {
          const { x, y } = ringPosition(index);
          return (
            <span
              key={label}
              data-chip
              className="glass absolute will-change-transform inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-bold text-ink"
              style={{ left: `${50 + x}%`, top: `${50 + y}%` }}
            >
              <span className="grid h-7 w-7 place-items-center rounded-full bg-primary/10 text-primary">
                <Icon name={icon} className="h-3.5 w-3.5" />
              </span>
              {label}
            </span>
          );
        })}
      </div>
    </div>
  );
}
