"use client";

import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/motion";

/**
 * Two panels that start apart and turned away from each other, then swing
 * together as the block scrolls into place. Mark children with
 * data-meet="left" | "right" | "link".
 */
export default function MeetPair({ children, className = "" }) {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return undefined;
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const left = root.querySelector('[data-meet="left"]');
      const right = root.querySelector('[data-meet="right"]');
      const link = root.querySelector('[data-meet="link"]');

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: root, start: "top 88%", end: "center 52%", scrub: true },
      });

      tl.fromTo(
        left,
        { xPercent: -14, rotateY: 22, rotateZ: -3, opacity: 0.4, transformPerspective: 1400, transformOrigin: "100% 50%" },
        { xPercent: 0, rotateY: 0, rotateZ: 0, opacity: 1 },
        0,
      ).fromTo(
        right,
        { xPercent: 14, rotateY: -22, rotateZ: 3, opacity: 0.4, transformPerspective: 1400, transformOrigin: "0% 50%" },
        { xPercent: 0, rotateY: 0, rotateZ: 0, opacity: 1 },
        0,
      );
      if (link) {
        tl.fromTo(link, { scale: 0, rotate: -120 }, { scale: 1, rotate: 0, ease: "back.out(2)", duration: 0.3 }, 0.7);
      }

      return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
        gsap.set([left, right, link].filter(Boolean), { clearProps: "all" });
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={rootRef} data-no-reveal className={className}>
      {children}
    </div>
  );
}
