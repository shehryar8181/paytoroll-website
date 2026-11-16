"use client";

import Icon from "@/components/ui/Icon";
import { getLenis } from "@/lib/motion";

export default function BackToTop() {
  return (
    <button
      type="button"
      data-magnetic="0.4"
      onClick={() => {
        const lenis = getLenis();
        if (lenis) lenis.scrollTo(0, { duration: 1.6 });
        else window.scrollTo({ top: 0, behavior: "smooth" });
      }}
      className="group grid h-14 w-14 place-items-center rounded-full border border-white/15 text-white transition-colors duration-300 hover:border-primary hover:bg-primary"
      aria-label="Back to top"
    >
      <span className="relative h-5 w-5 overflow-hidden">
        <Icon name="arrowUp" className="absolute inset-0 h-5 w-5 transition-transform duration-500 ease-[var(--ease-out)] group-hover:-translate-y-full" />
        <Icon name="arrowUp" className="absolute inset-0 h-5 w-5 translate-y-full transition-transform duration-500 ease-[var(--ease-out)] group-hover:translate-y-0" />
      </span>
    </button>
  );
}
