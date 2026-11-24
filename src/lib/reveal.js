"use client";

import { gsap, ScrollTrigger, SplitText, isVisible } from "@/lib/motion";

const TITLES = ".section-title, [data-split]";

const BLOCKS = [
  "[data-reveal]",
  "[data-stagger] > *",
  ".eyebrow",
  ".section-lead",
  "article",
  ".surface",
  ".card-soft",
  ".shot-frame",
  "section p",
  "section h3",
  "section h4",
  "section .btn",
  "section li",
].join(", ");

const SKIP =
  "[data-hero], [data-no-reveal], [data-scrub-text], header[data-site-header], footer";

const FROM = {
  up: { y: 28, opacity: 0 },
  fade: { opacity: 0 },
  left: { x: -48, opacity: 0 },
  right: { x: 48, opacity: 0 },
  scale: { scale: 0.95, y: 28, opacity: 0 },
  clip: { clipPath: "inset(12% 12% 12% 12% round 1.5rem)", opacity: 0, scale: 1.04 },
};

const TO = {
  y: 0,
  x: 0,
  scale: 1,
  opacity: 1,
  clipPath: "inset(0% 0% 0% 0% round 0rem)",
  duration: 0.9,
  ease: "expo.out",
};

function variantOf(el) {
  const explicit = el.getAttribute("data-reveal");
  if (explicit && FROM[explicit]) return explicit;
  if (el.classList.contains("shot-frame") || el.hasAttribute("data-media")) return "scale";
  return "up";
}

function heroTimelines(hero, delay) {
  const tl = gsap.timeline({ delay, defaults: { ease: "expo.out", duration: 1.2 } });
  const items = [...hero.querySelectorAll("[data-hero-item]")];

  items.forEach((item, index) => {
    const at = index * 0.07;
    const lines = item.querySelectorAll("[data-line]");
    if (lines.length) {
      gsap.set(item, { opacity: 1 });
      tl.from(lines, { yPercent: 110, rotate: 2, stagger: 0.12, duration: 1.4 }, at);
      return;
    }
    if (item.matches("h1, [data-split]")) {
      gsap.set(item, { opacity: 1 });
      const split = SplitText.create(item, {
        type: "lines,words",
        mask: "lines",
        linesClass: "split-line",
      });
      tl.from(split.lines, { yPercent: 105, rotate: 2, stagger: 0.1, duration: 1.4 }, at);
      return;
    }
    const variant = variantOf(item);
    tl.fromTo(
      item,
      { ...FROM[variant], transition: "none" },
      { ...TO, clearProps: "transform,clipPath,transition" },
      at + 0.25,
    );
  });

  return tl;
}

function splitTitles(titles) {
  titles.forEach((el) => {
    SplitText.create(el, {
      type: "lines,words",
      mask: "lines",
      linesClass: "split-line",
      autoSplit: true,
      onSplit(self) {
        return gsap.from(self.lines, {
          yPercent: 110,
          rotate: 1.5,
          duration: 1.25,
          stagger: 0.09,
          ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 95%", once: true },
        });
      },
    });
  });
}

function scrubTexts(root) {
  [...root.querySelectorAll("[data-scrub-text]")].filter(isVisible).forEach((el) => {
    SplitText.create(el, {
      type: "words",
      autoSplit: true,
      onSplit(self) {
        return gsap.fromTo(
          self.words,
          { opacity: 0.16 },
          {
            opacity: 1,
            stagger: 0.08,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 80%",
              end: "bottom 45%",
              scrub: true,
            },
          },
        );
      },
    });
  });
}

function blocks(root, ctx) {
  const targets = [...root.querySelectorAll(BLOCKS)].filter((el) => {
    if (!isVisible(el)) return false;
    if (el.closest(SKIP)) return false;
    if (el.matches(TITLES) || el.closest(TITLES)) return false;
    return !el.parentElement?.closest(BLOCKS);
  });

  // CSS transitions on transform/opacity would fight the tween every frame, so pause them while revealing.
  targets.forEach((el) => gsap.set(el, { ...FROM[variantOf(el)], transition: "none" }));

  // One IntersectionObserver for every block. A ScrollTrigger per element
  // made each scroll frame walk hundreds of triggers.
  let queue = [];
  let frame = 0;

  const flush = () => {
    frame = 0;
    const batch = queue;
    queue = [];
    ctx.add(() =>
      gsap.to(batch, {
        ...TO,
        stagger: 0.06,
        clearProps: "transform,clipPath,transition",
      }),
    );
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);
      queue.push(entry.target);
    });
    if (queue.length && !frame) frame = requestAnimationFrame(flush);
  });
  targets.forEach((el) => observer.observe(el));

  ctx.add(() => () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
  });
}

function parallax(root) {
  [...root.querySelectorAll("[data-parallax]")].filter(isVisible).forEach((el) => {
    const amount = Number(el.getAttribute("data-parallax")) || 60;
    gsap.set(el, { willChange: "transform" });
    gsap.fromTo(
      el,
      { y: amount, transition: "none" },
      {
        y: -amount,
        ease: "none",
        force3D: true,
        scrollTrigger: {
          trigger: el.closest("section") ?? el,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      },
    );
  });
}

function draws(root) {
  [...root.querySelectorAll("[data-draw]")].filter(isVisible).forEach((path) => {
    const length = path.getTotalLength?.() ?? 0;
    if (!length) return;
    const trigger = path.closest("[data-draw-trigger]") ?? path.closest("section") ?? path;
    gsap.fromTo(
      path,
      { strokeDasharray: length, strokeDashoffset: length },
      {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger,
          start: path.getAttribute("data-draw-start") ?? "top 70%",
          end: path.getAttribute("data-draw-end") ?? "bottom 60%",
          scrub: true,
        },
      },
    );
  });
}

function grows(root) {
  [...root.querySelectorAll("[data-grow]")].filter(isVisible).forEach((el) => {
    const horizontal = el.getAttribute("data-grow") === "x";
    const trigger = el.closest("[data-draw-trigger]") ?? el.closest("section") ?? el;
    gsap.fromTo(
      el,
      horizontal ? { scaleX: 0 } : { scaleY: 0 },
      {
        scaleX: 1,
        scaleY: 1,
        ease: "none",
        force3D: true,
        scrollTrigger: {
          trigger,
          start: el.getAttribute("data-grow-start") ?? "top 75%",
          end: el.getAttribute("data-grow-end") ?? "bottom 65%",
          scrub: true,
        },
      },
    );
  });
}

function counters(root) {
  [...root.querySelectorAll("[data-count]")].filter(isVisible).forEach((el) => {
    const target = Number(el.getAttribute("data-count"));
    const pad = Number(el.getAttribute("data-pad")) || 0;
    const state = { value: 0 };
    gsap.to(state, {
      value: target,
      duration: 1.6,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 90%", once: true },
      onUpdate: () => {
        el.textContent = String(Math.round(state.value)).padStart(pad, "0");
      },
    });
  });
}

/**
 * Builds all declarative scroll animations for the visible page.
 * Must be called inside a gsap.context so everything reverts on navigation.
 * Hero entrance stays CSS-only — GSAP inline styles on [data-hero-item]
 * cause hydration mismatches under cacheComponents.
 */
export function setupReveals(root, ctx, { heroDelay = 0.1 } = {}) {
  void heroDelay;
  void heroTimelines;

  const titles = [...root.querySelectorAll(TITLES)].filter(
    (el) => isVisible(el) && !el.closest(SKIP),
  );
  splitTitles(titles);
  scrubTexts(root);
  blocks(root, ctx);
  parallax(root);
  draws(root);
  grows(root);
  counters(root);
}
