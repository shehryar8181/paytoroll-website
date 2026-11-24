"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import Icon from "@/components/ui/Icon";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import { PAYROLL_MODULES } from "@/content/home";
import { gsap, prefersReducedMotion, watchLive } from "@/lib/motion";

function ModuleCard({ module, index, total }) {
  return (
    <Link
      href={module.href}
      draggable={false}
      className="group relative isolate flex h-full min-h-[27rem] w-[19.5rem] shrink-0 snap-start flex-col overflow-hidden rounded-[1.75rem] bg-white p-5 ring-1 ring-line transition-[box-shadow] duration-500 hover:shadow-[var(--shadow-lg)] md:w-[23rem] pin-lg:min-h-0"
    >
      <span
        aria-hidden
        className="absolute inset-0 -z-10 translate-y-full rounded-[inherit] bg-night transition-transform duration-700 ease-[var(--ease-out)] group-hover:translate-y-0"
      />
      <span
        aria-hidden
        className="orb -bottom-24 -right-24 -z-10 h-64 w-64 bg-primary/0 transition-colors duration-700 group-hover:bg-primary/45"
      />

      <div className="relative grid min-h-[11rem] flex-1">
        <ImagePlaceholder
          ratio="auto"
          spec="4:3"
          label={`${module.title} module screen`}
          className="!rounded-[1.25rem]"
        />
        <span className="mono absolute left-4 top-4 text-[0.66rem] font-medium text-muted">
          {String(index + 1).padStart(2, "0")} / {total}
        </span>
      </div>

      <div className="px-2 pb-2 pt-6">
        <h3 className="text-[1.75rem] font-medium leading-[1.02] tracking-[-0.04em] text-ink transition-colors duration-500 group-hover:text-white">
          {module.title}
        </h3>
        <p className="mt-3 text-[0.92rem] leading-relaxed text-muted transition-colors duration-500 group-hover:text-white/65">
          {module.body}
        </p>
        <span className="mt-5 inline-flex items-center gap-3 text-sm font-medium text-ink transition-colors duration-500 group-hover:text-white">
          Explore module
          <span className="grid h-8 w-8 place-items-center rounded-full border border-ink/15 transition-[transform,background-color,border-color,color] duration-500 ease-[var(--ease-out)] group-hover:translate-x-1 group-hover:border-transparent group-hover:bg-white group-hover:text-ink">
            <Icon name="arrow" className="h-3.5 w-3.5" />
          </span>
        </span>
      </div>
    </Link>
  );
}

/**
 * Seven modules on one strip. On desktop the section pins and vertical
 * scrolling drives the strip sideways; fast scrolling leans the cards.
 * Elsewhere it is a native horizontal scroller.
 */
export default function ModulesSection() {
  const rootRef = useRef(null);
  const modules = PAYROLL_MODULES;
  const total = String(modules.length).padStart(2, "0");

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return undefined;
    const unwatch = watchLive(root);
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const viewport = root.querySelector("[data-viewport]");
      const track = root.querySelector("[data-track]");
      const bar = root.querySelector("[data-bar]");
      const count = root.querySelector("[data-index]");
      const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
      const lean = gsap.quickTo(track, "skewX", { duration: 0.5, ease: "power3.out" });
      let settle;
      let shown = 1;

      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            bar.style.transform = `scaleX(${Math.max(0.04, self.progress).toFixed(4)})`;
            const current = Math.min(modules.length, Math.floor(self.progress * modules.length) + 1);
            if (current !== shown) {
              shown = current;
              count.textContent = String(current).padStart(2, "0");
            }
            lean(gsap.utils.clamp(-5, 5, self.getVelocity() / -420));
            settle?.kill();
            settle = gsap.delayedCall(0.12, () => lean(0));
          },
        },
      });

      return () => {
        settle?.kill();
        tween.scrollTrigger?.kill();
        tween.kill();
        gsap.set(track, { clearProps: "all" });
      };
    });

    return () => {
      unwatch();
      mm.revert();
    };
  }, [modules.length]);

  return (
    <section id="modules" className="relative overflow-x-clip pt-15 md:pt-[6vw] pin-lg:pt-0">
      <div ref={rootRef} data-scene="lg" className="scene" style={{ "--scene-h": "360vh" }}>
        <div className="scene-pin">
          <div className="flex flex-col pin-lg:h-full pin-lg:pb-[4vh] pin-lg:pt-[calc(var(--header-h)+3vh)]">
            <header className="container-wide grid items-end gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-16">
              <div>
                <p className="eyebrow">Payroll operations</p>
                <h2 className="section-title mt-5">
                  Seven modules. <span className="title-accent">One connected payroll operation.</span>
                </h2>
              </div>
              <p className="section-lead mt-0 lg:max-w-none lg:pb-2">
                Each part of the payroll operation has its own workspace,
                connected through the same entities, pay groups and approval
                routes.
              </p>
            </header>

            <div
              data-viewport
              data-no-reveal
              className="hide-scrollbar container-wide mt-10 flex min-h-0 flex-1 snap-x snap-mandatory overflow-x-auto pin-lg:mt-[4vh] pin-lg:snap-none pin-lg:overflow-visible"
            >
              <div data-track data-gpu className="flex gap-4 md:gap-5 pin-lg:h-full pin-lg:origin-left">
                {modules.map((module, index) => (
                  <ModuleCard key={module.href} module={module} index={index} total={total} />
                ))}
              </div>
            </div>

            <div className="container-wide mt-8 hidden items-center gap-8 pin-lg:mt-[3vh] pin-lg:flex">
              <p className="mono text-[0.7rem] tracking-[0.1em] text-ink">
                <span data-index>01</span>
                <span className="text-muted"> / {total}</span>
              </p>
              <div className="slider-progress flex-1">
                <span data-bar className="!bg-[image:var(--grad-brand)] !transition-none" style={{ transform: "scaleX(0.04)" }} />
              </div>
              <p className="mono text-[0.66rem] uppercase tracking-[0.16em] text-muted">Keep scrolling</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
