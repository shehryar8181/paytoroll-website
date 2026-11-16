"use client";

import { useLayoutEffect, useRef } from "react";

const MIN_SCALE = 0.55;

function outerHeight(el) {
  const style = getComputedStyle(el);
  if (style.position === "absolute" || style.position === "fixed" || style.display === "none") {
    return 0;
  }
  return el.offsetHeight + parseFloat(style.marginTop) + parseFloat(style.marginBottom);
}

function reset(outer, inner) {
  outer.style.minHeight = "";
  Object.assign(inner.style, { position: "", left: "", top: "", width: "", transform: "" });
}

/**
 * Keeps hero content inside a single viewport. When the screen is too short the
 * content is laid out wider and scaled down (never up), so its edges still line
 * up with the rest of the page. Must sit directly inside the hero <section>.
 */
export default function HeroFit({ children, className = "" }) {
  const outerRef = useRef(null);
  const innerRef = useRef(null);

  useLayoutEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    const section = outer?.parentElement;
    if (!section) return undefined;

    const touch = window.matchMedia("(pointer: coarse)").matches;
    let lastWidth = 0;

    const fit = (force = false) => {
      const viewportWidth = window.innerWidth;
      // Mobile browser bars change the height while scrolling; only refit on width changes there.
      if (!force && touch && viewportWidth === lastWidth) return;
      lastWidth = viewportWidth;

      reset(outer, inner);
      const sectionStyle = getComputedStyle(section);
      let reserved = parseFloat(sectionStyle.paddingTop) + parseFloat(sectionStyle.paddingBottom);
      for (const child of section.children) {
        if (child !== outer) reserved += outerHeight(child);
      }
      const available = document.documentElement.clientHeight - reserved;
      const width = inner.offsetWidth;
      let height = inner.offsetHeight;
      if (available <= 0 || height <= available) return;

      let scale = 1;
      for (let pass = 0; pass < 3; pass += 1) {
        scale = Math.max(MIN_SCALE, Math.min(1, scale * (available / height)));
        inner.style.width = `${width / scale}px`;
        height = inner.offsetHeight;
        if (height * scale <= available) break;
      }

      outer.style.minHeight = `${height * scale}px`;
      Object.assign(inner.style, {
        position: "absolute",
        left: "50%",
        top: "50%",
        transform: `translate(-50%, -50%) scale(${scale})`,
      });
    };

    const onResize = () => fit();
    fit(true);
    document.fonts?.ready.then(() => fit(true));
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <div ref={outerRef} className="relative flex flex-1 items-center">
      <div ref={innerRef} className={className}>
        {children}
      </div>
    </div>
  );
}
