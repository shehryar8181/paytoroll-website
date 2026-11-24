"use client";

import { useEffect } from "react";

/**
 * Lets the browser skip style, layout and paint for page sections that are
 * far off screen (content-visibility: auto). Each section's real height is
 * measured first and reserved, so the page length and every scroll trigger
 * position stay exactly the same. Renders nothing.
 */
export default function RenderWindow({ selector = "#main > section" }) {
  useEffect(() => {
    if (!CSS.supports("content-visibility", "auto")) return undefined;
    let sections = [];
    let frame = 0;
    let width = window.innerWidth;

    const release = () => {
      sections.forEach((el) => {
        el.style.contentVisibility = "";
        el.style.containIntrinsicSize = "";
      });
    };

    const apply = () => {
      frame = 0;
      release();
      sections = [...document.querySelectorAll(selector)];
      // The reserved size is the content box, so padding and borders come off.
      const heights = sections.map((el) => {
        const style = getComputedStyle(el);
        return (
          el.offsetHeight -
          parseFloat(style.paddingTop) -
          parseFloat(style.paddingBottom) -
          parseFloat(style.borderTopWidth) -
          parseFloat(style.borderBottomWidth)
        );
      });
      sections.forEach((el, index) => {
        el.style.containIntrinsicSize = `auto ${heights[index]}px`;
        el.style.contentVisibility = "auto";
      });
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(apply);
    };

    // Height only changes with width here; mobile browser bars resize the height constantly.
    const onResize = () => {
      if (window.innerWidth === width) return;
      width = window.innerWidth;
      schedule();
    };

    const timer = setTimeout(schedule, 1500);
    document.fonts?.ready.then(schedule);
    window.addEventListener("resize", onResize);
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
      release();
    };
  }, [selector]);

  return null;
}
