"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText);
}

let lenisInstance = null;

export function setLenis(lenis) {
  lenisInstance = lenis;
}

export function getLenis() {
  return lenisInstance;
}

export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function hasFinePointer() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches
  );
}

export function isVisible(el) {
  if (typeof el.checkVisibility === "function") return el.checkVisibility();
  return el.getClientRects().length > 0;
}

/**
 * Marks an element with data-live="true" while it is on (or near) screen.
 * CSS uses it to promote layers only for scenes that are actually visible;
 * a permanently promoted layer is repainted on scroll even when far away.
 */
export function watchLive(el, margin = "25% 0px") {
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) el.setAttribute("data-live", "true");
      else el.removeAttribute("data-live");
    },
    { rootMargin: margin },
  );
  observer.observe(el);
  return () => {
    observer.disconnect();
    el.removeAttribute("data-live");
  };
}

export { gsap, ScrollTrigger, SplitText };
