"use client";

import { useEffect, useId, useRef } from "react";
import Icon from "@/components/ui/Icon";
import { gsap, prefersReducedMotion, watchLive } from "@/lib/motion";

const CHIPS = [
  ["users", "Employee information", "Records"],
  ["coins", "Compensation", "Pay"],
  ["globe", "Country-specific rules", "Rules"],
  ["layers", "Processing teams", "People"],
  ["check", "Approvals", "Sign-off"],
  ["card", "Payments", "Disbursement"],
  ["file", "Statutory obligations", "Compliance"],
];

const MESS = [
  ["Spreadsheet_v7_final.xlsx", 6, 14, -7],
  ["Disconnected system", 72, 12, 6],
  ["Who approves this?", 10, 84, 5],
  ["Email thread (14)", 70, 86, -5],
];

// Scattered start positions, as % offsets from the stage centre, plus a tilt.
const SCATTER = [
  [-36, -32, -12],
  [28, -38, 9],
  [42, -4, -7],
  [34, 32, 14],
  [-4, 40, -9],
  [-42, 24, 11],
  [-44, -2, 7],
];

// Fixed viewBox so SVG links stay aligned with the chip ring.
const VIEW_W = 160;
const VIEW_H = 88;
const HUB = { x: VIEW_W / 2, y: 44 };
const RING = { x: 54, y: 30 };

function ringPoint(index) {
  const angle = (index / CHIPS.length) * Math.PI * 2 - Math.PI / 2;
  const x = HUB.x + Math.cos(angle) * RING.x;
  const y = HUB.y + Math.sin(angle) * RING.y;
  return {
    x,
    y,
    left: Number(((x / VIEW_W) * 100).toFixed(3)),
    top: Number(((y / VIEW_H) * 100).toFixed(3)),
  };
}

function linkPath(index) {
  const { x, y } = ringPoint(index);
  const mx = (x + HUB.x) / 2;
  return `M ${x.toFixed(2)} ${y.toFixed(2)} C ${mx.toFixed(2)} ${y.toFixed(2)}, ${mx.toFixed(2)} ${HUB.y}, ${HUB.x} ${HUB.y}`;
}

function Hub() {
  return (
        <div className="relative grid h-[11rem] w-[11rem] place-items-center">
          <span
            aria-hidden
            className="absolute -inset-[18%] animate-[spin-slow_36s_linear_infinite] rounded-full border border-dashed border-primary/25"
          >
            <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-secondary" />
          </span>
          <span aria-hidden className="absolute -inset-3 rounded-full bg-white/70 ring-1 ring-line" />
          <span aria-hidden className="absolute inset-0 rounded-full bg-[image:var(--grad-brand)] opacity-90" />
          <span className="absolute inset-[3px] grid place-items-center rounded-full bg-white shadow-[0_28px_60px_-28px_rgba(163,26,161,0.45)]">
            <span className="flex flex-col items-center gap-2.5 px-4 text-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/payroll-logo.webp" alt="PaytoRoll" width={148} height={28} className="h-auto w-[5.2rem]" />
              <span className="mono text-[0.56rem] uppercase tracking-[0.18em] text-muted">One environment</span>
            </span>
          </span>
        </div>
  );
}

const STATEMENT = (
  <>
    PaytoRoll brings the people, information and processes behind payroll into{" "}
    <span className="title-accent !text-[#e07ade]">one connected operating environment.</span>
  </>
);

/**
 * Pinned scene. Seven scattered parts pull into orbit around the PaytoRoll
 * hub; the hub then opens like an iris until the dark of the next section
 * fills the screen.
 */
export default function ConvergeScene() {
  const rootRef = useRef(null);
  const uid = useId().replace(/:/g, "");
  const gradId = `converge-grad-${uid}`;

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return undefined;
    const unwatch = watchLive(root);
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const stage = root.querySelector("[data-stage]");
      const chips = root.querySelectorAll("[data-chip]");
      const links = root.querySelectorAll("[data-link]");
      const portal = root.querySelector("[data-portal]");
      const fullRadius = () => Math.hypot(window.innerWidth, window.innerHeight) / 2 + 40;

      gsap.set(links, { attr: { "stroke-dashoffset": 1 } });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root,
          start: "top 45%",
          end: "bottom bottom",
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      chips.forEach((chip, index) => {
        const [x, y, rotate] = SCATTER[index];
        const ring = ringPoint(index);
        tl.fromTo(
          chip,
          {
            xPercent: -50,
            yPercent: -50,
            x: () => ((x - (ring.left - 50)) / 100) * stage.offsetWidth,
            y: () => ((y - (ring.top - 50)) / 100) * stage.offsetHeight,
            rotate,
            opacity: 0.45,
          },
          { xPercent: -50, yPercent: -50, x: 0, y: 0, rotate: 0, opacity: 1, ease: "power2.inOut", duration: 0.46 },
          0,
        );
      });

      tl.fromTo(root.querySelectorAll("[data-mess]"), { opacity: 1 }, { opacity: 0, duration: 0.26 }, 0)
        .fromTo(
          root.querySelector("[data-hub]"),
          { scale: 0.72, opacity: 0 },
          { scale: 1, opacity: 1, ease: "back.out(1.4)", duration: 0.24 },
          0.14,
        )
        .fromTo(
          links,
          { attr: { "stroke-dashoffset": 1 } },
          { attr: { "stroke-dashoffset": 0 }, stagger: 0.02, duration: 0.3 },
          0.18,
        )
        .fromTo(root.querySelector("[data-after]"), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.1 }, 0.32)
        .fromTo(root.querySelector("[data-caption]"), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.1 }, 0.38)
        .fromTo(root.querySelector("[data-pulses]"), { opacity: 0 }, { opacity: 1, duration: 0.05 }, 0.5)
        // The iris: darkness grows out from behind the hub and swallows the orbit.
        .fromTo(
          portal,
          { clipPath: "circle(0px at 50% 52%)" },
          { clipPath: () => `circle(${fullRadius()}px at 50% 52%)`, ease: "power2.in", duration: 0.3 },
          0.62,
        )
        .to(chips, { opacity: 0, scale: 0.86, duration: 0.14, stagger: 0.008 }, 0.63)
        .to(root.querySelectorAll("[data-fade]"), { opacity: 0, duration: 0.12 }, 0.62)
        .to(root.querySelector("[data-hub]"), { scale: 0.5, opacity: 0, ease: "power2.in", duration: 0.1 }, 0.76)
        .fromTo(
          root.querySelector("[data-statement]"),
          { opacity: 0, y: 40, scale: 0.94 },
          { opacity: 1, y: 0, scale: 1, ease: "power2.out", duration: 0.13 },
          0.83,
        )
        .set({}, {}, 1);
    });

    return () => {
      unwatch();
      mm.revert();
    };
  }, []);

  return (
    <div
      ref={rootRef}
      data-no-reveal
      data-scene="md"
      className="scene mt-14 md:mt-[4vw]"
      style={{ "--scene-h": "300vh" }}
    >
      <div className="scene-pin">
        {/* ---------- Mobile ---------- */}
        <div className="container-wide md:hidden">
          <p className="relative overflow-hidden rounded-[1.5rem] bg-night p-6 pl-8 text-[1.2rem] font-medium leading-snug tracking-[-0.02em] text-white before:absolute before:inset-y-0 before:left-0 before:w-1.5 before:bg-[image:var(--grad-brand)] before:content-['']">
            {STATEMENT}
          </p>
          <div className="mt-4 overflow-hidden rounded-[1.75rem] bg-white ring-1 ring-line">
            <div className="flex items-center gap-4 px-5 pb-5 pt-6">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-white shadow-[var(--shadow-md)] ring-1 ring-line">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/payroll-logo.webp" alt="PaytoRoll" width={148} height={28} className="h-auto w-10" />
              </span>
              <div>
                <p className="mono text-[0.58rem] uppercase tracking-[0.16em] text-muted">One environment</p>
                <p className="mt-1 text-[0.98rem] font-medium leading-snug tracking-[-0.02em] text-ink">
                  Everything payroll touches, connected.
                </p>
              </div>
            </div>
            <ul className="space-y-2 px-3 pb-4">
              {CHIPS.map(([icon, label, tag], index) => (
                <li key={label} className="flex items-center gap-3 rounded-[1.15rem] bg-page/80 px-3 py-3 ring-1 ring-line">
                  <span className="mono w-7 shrink-0 text-[0.58rem] text-muted">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary">
                    <Icon name={icon} className="h-4 w-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="mono block text-[0.55rem] uppercase tracking-[0.14em] text-secondary-dark">{tag}</span>
                    <span className="block text-[0.88rem] font-medium leading-tight text-ink">{label}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ---------- Desktop ---------- */}
        <div className="hidden md:block pin-md:absolute pin-md:inset-0">
          <div
            data-fade
            className="container-wide relative z-20 flex items-start justify-between gap-6 pin-md:absolute pin-md:inset-x-0 pin-md:top-[calc(var(--header-h)+1.5vw)]"
          >
            <div className="relative h-[1.4rem]">
              <p
                data-mess
                className="mono absolute left-0 top-0 flex items-center gap-2 whitespace-nowrap text-[0.66rem] uppercase tracking-[0.16em] text-muted opacity-0"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-error" />
                Before · spread across disconnected tools
              </p>
              <p
                data-after
                className="mono absolute left-0 top-0 flex items-center gap-2 whitespace-nowrap text-[0.66rem] uppercase tracking-[0.16em] text-ink"
              >
                <span className="h-1.5 w-1.5 animate-[pulse-dot_2s_ease-in-out_infinite] rounded-full bg-secondary" />
                After · one connected operating environment
              </p>
            </div>
            <p data-caption className="max-w-[28ch] text-right text-[0.92rem] leading-snug text-muted">
              Seven moving parts. One place they meet.
            </p>
          </div>

          <div
            data-stage
            className="relative mx-auto aspect-16/8 w-[90%] pin-md:absolute pin-md:left-1/2 pin-md:top-[52%] pin-md:w-[min(90%,150vh)] pin-md:-translate-x-1/2 pin-md:-translate-y-1/2"
          >
            <div aria-hidden data-fade className="absolute inset-0">
              {MESS.map(([label, left, top, rotate]) => (
                <span
                  key={label}
                  data-mess
                  className="mono absolute flex items-center gap-1.5 rounded-full border border-dashed border-ink/20 bg-white/85 px-3.5 py-1.5 text-[0.7rem] text-muted opacity-0"
                  style={{ left: `${left}%`, top: `${top}%`, rotate: `${rotate}deg`, translate: "0 -50%" }}
                >
                  <span className="text-error/70">×</span>
                  <span className="line-through decoration-error/50">{label}</span>
                </span>
              ))}
            </div>

            <svg aria-hidden data-fade className="absolute inset-0 h-full w-full" viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}>
              <defs>
                <linearGradient id={gradId} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={VIEW_W} y2={VIEW_H}>
                  <stop offset="0%" stopColor="#a31aa1" />
                  <stop offset="100%" stopColor="#1ec0b9" />
                </linearGradient>
              </defs>
              {CHIPS.map(([, label], index) => (
                <path
                  key={label}
                  d={linkPath(index)}
                  fill="none"
                  stroke="var(--line)"
                  strokeWidth="0.38"
                  strokeLinecap="round"
                  strokeDasharray="0.55 0.95"
                />
              ))}
              {CHIPS.map(([, label], index) => (
                <path
                  key={label}
                  id={`converge-link-${uid}-${index}`}
                  data-link
                  d={linkPath(index)}
                  fill="none"
                  stroke={`url(#${gradId})`}
                  strokeWidth="0.48"
                  strokeLinecap="round"
                  pathLength="1"
                  strokeDasharray="1"
                  strokeDashoffset="0"
                />
              ))}
              <g data-pulses className="motion-reduce:hidden">
                {CHIPS.map(([, label], index) => (
                  <circle key={label} r="0.85" fill={index % 2 ? "#1ec0b9" : "#a31aa1"}>
                    <animateMotion
                      dur="2.6s"
                      begin={`${index * 0.35}s`}
                      repeatCount="indefinite"
                      keyPoints="0;1"
                      keyTimes="0;1"
                      calcMode="linear"
                    >
                      <mpath href={`#converge-link-${uid}-${index}`} />
                    </animateMotion>
                    <animate
                      attributeName="opacity"
                      values="0;1;1;0"
                      keyTimes="0;0.12;0.78;1"
                      dur="2.6s"
                      begin={`${index * 0.35}s`}
                      repeatCount="indefinite"
                    />
                  </circle>
                ))}
              </g>
            </svg>

            <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 pin-md:hidden">
              <Hub />
            </div>

            {CHIPS.map(([icon, label, tag], index) => {
              const { left, top } = ringPoint(index);
              return (
                <span
                  key={label}
                  data-chip
                  data-gpu
                  className="group absolute z-20 inline-flex items-center gap-3 whitespace-nowrap rounded-full bg-white py-2 pl-2 pr-5 shadow-[var(--shadow-md)] ring-1 ring-line"
                  style={{ left: `${left}%`, top: `${top}%`, transform: "translate(-50%, -50%)" }}
                >
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-primary-soft text-primary transition-[background-color,color,transform] duration-500 ease-[var(--ease-spring)] group-hover:scale-105 group-hover:bg-primary group-hover:text-white">
                    <Icon name={icon} className="h-4 w-4" />
                  </span>
                  <span className="flex flex-col pr-1">
                    <span className="mono text-[0.56rem] uppercase tracking-[0.16em] text-muted">
                      {String(index + 1).padStart(2, "0")} · {tag}
                    </span>
                    <span className="text-[0.95rem] font-semibold leading-tight tracking-[-0.02em] text-ink">
                      {label}
                    </span>
                  </span>
                </span>
              );
            })}
          </div>

          {/* The iris. In flow it is a plain dark card; pinned it covers the scene. */}
          <div
            data-portal
            className="container-wide mt-10 grid place-items-center rounded-[2rem] bg-night px-8 py-14 pin-md:absolute pin-md:inset-0 pin-md:z-30 pin-md:mt-0 pin-md:w-auto pin-md:rounded-none pin-md:p-0"
          >
            <p
              data-statement
              className="max-w-[21ch] text-center text-[2.1rem] font-medium leading-[1.04] tracking-[-0.045em] text-white md:text-[4.4vw] lg:text-[3.5vw]"
            >
              {STATEMENT}
            </p>
          </div>

          {/* Hub sits above the iris so the dark appears to pour out from behind it. */}
          <div className="pointer-events-none absolute left-1/2 top-[52%] z-40 hidden -translate-x-1/2 -translate-y-1/2 pin-md:block">
            <div data-hub>
              <Hub />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
