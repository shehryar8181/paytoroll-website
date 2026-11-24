"use client";

import Lenis from "lenis";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import {
  gsap,
  getLenis,
  hasFinePointer,
  prefersReducedMotion,
  ScrollTrigger,
  setLenis,
} from "@/lib/motion";
import { setupReveals } from "@/lib/reveal";

const PANELS = 5;
const INTERACTIVE = "a, button, [role='button'], input, select, textarea, label, [data-cursor]";

const headerOffset = () =>
  parseFloat(getComputedStyle(document.documentElement).fontSize) * 6;

export default function MotionProvider() {
  const pathname = usePathname();
  const router = useRouter();
  const overlayRef = useRef(null);
  const progressRef = useRef(null);
  const cursorRef = useRef(null);
  const coveredRef = useRef(true);
  const busyRef = useRef(false);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    ScrollTrigger.config({ ignoreMobileResize: true });
    const lenis = new Lenis({
      lerp: 0.14,
      wheelMultiplier: 1.1,
      anchors: { offset: -headerOffset() },
      autoRaf: false,
      stopInertiaOnNavigate: true,
    });
    setLenis(lenis);
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const setProgress = gsap.quickSetter(progressRef.current, "scaleX");
    const progress = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => setProgress(self.progress),
    });

    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh);

    return () => {
      window.removeEventListener("load", refresh);
      progress.kill();
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  useEffect(() => {
    if (prefersReducedMotion() || !hasFinePointer()) return undefined;

    const cursor = cursorRef.current;
    const label = cursor?.querySelector("[data-cursor-label]");
    const moveX = gsap.quickTo(cursor, "x", { duration: 0.45, ease: "power3.out" });
    const moveY = gsap.quickTo(cursor, "y", { duration: 0.45, ease: "power3.out" });
    let magnet = null;
    let tilt = null;

    const releaseMagnet = () => {
      if (!magnet) return;
      gsap.to(magnet, { x: 0, y: 0, duration: 1, ease: "elastic.out(1, 0.35)" });
      magnet = null;
    };

    const releaseTilt = () => {
      if (!tilt) return;
      gsap.to(tilt, { rotateX: 0, rotateY: 0, duration: 1.1, ease: "elastic.out(1, 0.45)" });
      tilt = null;
    };

    let pending = null;
    let frame = 0;

    const onMove = (event) => {
      pending = event;
      if (!frame) frame = requestAnimationFrame(flush);
    };

    const flush = () => {
      frame = 0;
      const event = pending;
      if (!event) return;
      const target = event.target instanceof Element ? event.target : null;
      moveX(event.clientX);
      moveY(event.clientY);

      const spot = target?.closest(".surface, [data-spotlight]");
      if (spot) {
        const rect = spot.getBoundingClientRect();
        spot.style.setProperty("--mx", `${event.clientX - rect.left}px`);
        spot.style.setProperty("--my", `${event.clientY - rect.top}px`);
      }

      const mag = target?.closest("[data-magnetic], .btn:not(.btn-ghost)");
      if (mag !== magnet) releaseMagnet();
      if (mag) {
        magnet = mag;
        const rect = mag.getBoundingClientRect();
        const strength = Number(mag.getAttribute("data-magnetic")) || 0.28;
        gsap.to(mag, {
          x: (event.clientX - (rect.left + rect.width / 2)) * strength,
          y: (event.clientY - (rect.top + rect.height / 2)) * strength,
          duration: 0.5,
          ease: "power3.out",
          overwrite: "auto",
        });
      }

      const tiltEl = target?.closest("[data-tilt]");
      if (tiltEl !== tilt) releaseTilt();
      if (tiltEl) {
        tilt = tiltEl;
        const rect = tiltEl.getBoundingClientRect();
        const max = Number(tiltEl.getAttribute("data-tilt")) || 6;
        const px = (event.clientX - rect.left) / rect.width - 0.5;
        const py = (event.clientY - rect.top) / rect.height - 0.5;
        gsap.to(tiltEl, {
          rotateY: px * max * 2,
          rotateX: -py * max * 2,
          transformPerspective: 1100,
          duration: 0.6,
          ease: "power3.out",
          overwrite: "auto",
        });
      }

      const interactive = target?.closest(INTERACTIVE);
      const text = interactive?.getAttribute("data-cursor") ?? "";
      cursor.dataset.state = interactive ? (text ? "label" : "hover") : "idle";
      if (label) label.textContent = text;
    };

    const onLeave = (event) => {
      if (event.relatedTarget) return;
      releaseMagnet();
      releaseTilt();
      cursor.dataset.state = "hidden";
    };

    const onDown = () => gsap.to(cursor, { scale: 0.8, duration: 0.2 });
    const onUp = () => gsap.to(cursor, { scale: 1, duration: 0.5, ease: "elastic.out(1, 0.4)" });

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseout", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseout", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  useEffect(() => {
    const overlay = overlayRef.current;
    const panels = overlay.querySelectorAll("[data-panel]");
    const mark = overlay.querySelector("[data-mark]");

    const onClick = (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      const anchor = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (!anchor) return;
      if ((anchor.target && anchor.target !== "_self") || anchor.hasAttribute("download")) return;

      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;

      if (url.pathname === window.location.pathname) {
        const lenis = getLenis();
        if (!lenis) return;
        event.preventDefault();
        lenis.scrollTo(url.hash || 0, { offset: -headerOffset() });
        return;
      }

      if (prefersReducedMotion() || busyRef.current) return;
      event.preventDefault();
      busyRef.current = true;
      coveredRef.current = true;
      getLenis()?.stop();

      gsap
        .timeline({
          onComplete: () => router.push(`${url.pathname}${url.search}${url.hash}`),
        })
        .set(overlay, { visibility: "visible" })
        .fromTo(
          panels,
          { yPercent: 100 },
          { yPercent: 0, duration: 0.55, stagger: 0.05, ease: "expo.inOut" },
        )
        .fromTo(mark, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.3 }, "-=0.2");
    };

    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
  }, [router]);

  useEffect(() => {
    const overlay = overlayRef.current;
    const panels = overlay.querySelectorAll("[data-panel]");
    const mark = overlay.querySelector("[data-mark]");
    const reduced = prefersReducedMotion();
    const covered = coveredRef.current;
    const lenis = getLenis();
    let ctx;

    // Pause CSS and SMIL animations in sections that are off screen. The
    // animated elements are collected once per section so toggling touches a
    // handful of nodes instead of restyling the whole subtree.
    const animated = new WeakMap();
    const sleepers = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          let set = animated.get(target);
          if (!set) {
            set = {
              els: [...target.querySelectorAll('[class*="animate-"], .marquee-track')],
              svgs: [...target.querySelectorAll("svg")].filter((svg) => svg.querySelector("animate, animateMotion")),
            };
            animated.set(target, set);
          }
          set.els.forEach((el) => {
            el.style.animationPlayState = isIntersecting ? "" : "paused";
          });
          set.svgs.forEach((svg) => (isIntersecting ? svg.unpauseAnimations() : svg.pauseAnimations()));
        });
      },
      { rootMargin: "15% 0px" },
    );

    if (!window.location.hash) {
      window.scrollTo(0, 0);
      lenis?.scrollTo(0, { immediate: true, force: true });
    }

    // The page streams in and hydrates after this layout does. SplitText and the
    // reveal tweens rewrite markup, so starting them early causes hydration
    // mismatches: wait until React has claimed the last element in <main>.
    const main = document.getElementById("main");
    const hydrated = () => {
      let el = main;
      while (el?.lastElementChild) el = el.lastElementChild;
      return !el || Object.keys(el).some((key) => key.startsWith("__reactFiber$"));
    };
    let frame = 0;
    let waited = 0;

    const start = () => {
      if (!hydrated() && waited < 480) {
        waited += 1;
        frame = requestAnimationFrame(start);
        return;
      }
      document.querySelectorAll("#main > section, footer").forEach((el) => sleepers.observe(el));
      lenis?.resize();
      if (!reduced) {
        ctx = gsap.context((self) => {
          setupReveals(main, self, { heroDelay: covered ? 0.55 : 0.1 });
        });
      }
      document.documentElement.classList.add("motion-ready");
      ScrollTrigger.refresh();

      gsap.set(overlay, { visibility: covered ? "visible" : "hidden" });
      overlay.removeAttribute("data-intro");
      if (covered) {
        gsap
          .timeline({
            onComplete: () => {
              gsap.set(overlay, { visibility: "hidden" });
              gsap.set(panels, { yPercent: 100 });
              busyRef.current = false;
              lenis?.start();
            },
          })
          .to(mark, { opacity: 0, scale: 0.9, duration: 0.25 })
          .to(panels, {
            yPercent: -100,
            duration: reduced ? 0.01 : 0.8,
            stagger: 0.05,
            ease: "expo.inOut",
          });
      }
      coveredRef.current = false;
    };
    frame = requestAnimationFrame(start);

    return () => {
      cancelAnimationFrame(frame);
      sleepers.disconnect();
      ctx?.revert();
    };
  }, [pathname]);

  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-0 z-[120] h-[3px]"
      >
        <div
          ref={progressRef}
          className="h-full origin-left scale-x-0 bg-[image:var(--grad-brand)] will-change-transform"
        />
      </div>

      <div
        ref={overlayRef}
        data-intro=""
        aria-hidden
        className="page-overlay pointer-events-none fixed inset-0 z-[110] flex"
      >
        {Array.from({ length: PANELS }, (_, index) => (
          <div
            key={index}
            data-panel
            className="relative h-full flex-1 bg-night"
            style={{ marginLeft: index ? -1 : 0 }}
          />
        ))}
        <div
          data-mark
          className="absolute inset-0 grid place-items-center"
        >
          <span className="relative flex flex-col items-center gap-5">
            <span className="rounded-full bg-white px-5 py-3 shadow-[0_0_80px_rgba(163,26,161,0.45)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/payroll-logo.webp" alt="" width={148} height={28} className="h-7 w-auto" />
            </span>
            <span className="h-0.5 w-24 overflow-hidden rounded-full bg-white/10">
              <span className="block h-full w-1/2 animate-[overlay-load_1s_ease-in-out_infinite] rounded-full bg-[image:var(--grad-brand)]" />
            </span>
          </span>
        </div>
      </div>

      <div
        ref={cursorRef}
        aria-hidden
        data-state="hidden"
        className="cursor-ring pointer-events-none fixed left-0 top-0 z-[130] hidden [@media(hover:hover)_and_(pointer:fine)]:block"
      >
        <span className="cursor-ring__circle" />
        <span data-cursor-label className="cursor-ring__label" />
      </div>
    </>
  );
}
