"use client";

import { Children, useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/motion";

/** Sticky stacked cards: each card recedes as the next one slides over it. Offsets are in rem. */
export default function StackedCards({ children, top = 7, step = 1.5, className = "" }) {
  const rootRef = useRef(null);
  const items = Children.toArray(children);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return undefined;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px)", () => {
      const cards = [...root.querySelectorAll(":scope > [data-stack-item]")];
      cards.slice(0, -1).forEach((card, index) => {
        const next = cards[index + 1];
        const inner = card.querySelector("[data-stack-inner]");
        const shade = card.querySelector("[data-stack-shade]");
        gsap
          .timeline({
            scrollTrigger: {
              trigger: next,
              start: "top bottom",
              end: () => `top ${parseFloat(getComputedStyle(next).top) || 0}px`,
              scrub: true,
              invalidateOnRefresh: true,
            },
          })
          .to(inner, { scale: 0.92 + index * 0.02, ease: "none" }, 0)
          .to(shade, { opacity: 0.22, ease: "none" }, 0);
      });
    });
    return () => mm.revert();
  }, [top, step]);

  return (
    <div ref={rootRef} data-no-reveal className={`grid gap-6 ${className}`}>
      {items.map((child, index) => (
        <div
          key={index}
          data-stack-item
          className="md:sticky"
          style={{ top: `${top + index * step}rem` }}
        >
          <div data-stack-inner className="relative origin-top will-change-transform">
            {child}
            <div
              data-stack-shade
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-[2rem] bg-night opacity-0 will-change-[opacity]"
            />
          </div>
        </div>
      ))}
    </div>
  );
}
