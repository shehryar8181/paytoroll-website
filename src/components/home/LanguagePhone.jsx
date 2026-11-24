"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "@/components/ui/Icon";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import { gsap, prefersReducedMotion } from "@/lib/motion";

const LANGS = [
  { code: "EN", label: "English", dir: "ltr" },
  { code: "AR", label: "العربية", dir: "rtl" },
  { code: "TH", label: "ไทย", dir: "ltr" },
];

/**
 * Phone mock-up with a language switcher; Arabic flips the layout direction.
 * The handset turns toward the reader as the section scrolls past.
 */
export default function LanguagePhone() {
  const rootRef = useRef(null);
  const [index, setIndex] = useState(0);
  const [auto, setAuto] = useState(true);
  const lang = LANGS[index];

  useEffect(() => {
    if (!auto) return undefined;
    const timer = setInterval(() => setIndex((value) => (value + 1) % LANGS.length), 3200);
    return () => clearInterval(timer);
  }, [auto]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return undefined;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px)", () => {
      const tween = gsap.fromTo(
        root.querySelector("[data-handset]"),
        { rotateY: -32, rotateX: 10, rotateZ: -5, transformPerspective: 1400 },
        {
          rotateY: 14,
          rotateX: -3,
          rotateZ: 2,
          ease: "none",
          scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={rootRef} data-no-reveal className="relative mx-auto w-full max-w-xl">
      <div
        aria-hidden
        className="absolute left-1/2 top-[44%] aspect-square w-[130%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(163,26,161,0.16),transparent_70%)]"
      />
      <div
        aria-hidden
        className="absolute left-1/2 top-[44%] aspect-square w-[92%] -translate-x-1/2 -translate-y-1/2 animate-[spin-slow_50s_linear_infinite] rounded-full border border-dashed border-primary/25"
      >
        <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-secondary shadow-[0_0_18px_var(--secondary)]" />
      </div>

      <div className="relative mx-auto w-[min(19rem,80%)] md:w-[28.5vw] lg:w-[20.5vw]">
        <div
          data-handset
          className="relative rounded-[2.8rem] border-[10px] border-ink bg-ink shadow-[var(--shadow-lg)]"
        >
          <span className="absolute left-1/2 top-2 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-ink" />
          <div dir={lang.dir} className="overflow-hidden rounded-[2.1rem] bg-white">
            <div className="flex items-center justify-between px-5 pb-2 pt-9">
              <span className="text-sm font-black text-ink">ESS</span>
              <span className="mono rounded-full bg-page px-2 py-0.5 text-[0.62rem] text-muted">{lang.code}</span>
            </div>

            <ImagePlaceholder
              key={lang.code}
              ratio="9 / 15"
              label={`Employee Self-Service home screen (${lang.label})`}
              className="mx-3 mb-3 animate-[orbit-in_0.5s_var(--ease-out)_both] !rounded-[1.4rem]"
            />
          </div>
        </div>
      </div>

      <div data-parallax="50" className="absolute -left-10 top-10 hidden sm:block">
        <div className="glass w-48 animate-[float-y_7s_ease-in-out_infinite] rounded-2xl p-4">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-white">
            <Icon name="card" className="h-4 w-4" />
          </span>
          <p className="mt-3 text-sm font-extrabold text-ink">Net pay</p>
          <p className="text-xs text-muted">Latest payslip ready</p>
        </div>
      </div>

      <div data-parallax="90" className="absolute -right-8 bottom-24 hidden sm:block">
        <div className="glass flex w-52 animate-[float-y_8s_ease-in-out_infinite_reverse] items-center gap-3 rounded-2xl p-3.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-warning/15 text-[#b7791f]">
            <Icon name="check" className="h-4 w-4" strokeWidth={2.4} />
          </span>
          <div>
            <p className="text-sm font-extrabold text-ink">Approvals</p>
            <p className="text-xs text-muted">Items waiting on you</p>
          </div>
        </div>
      </div>

      <div className="relative mt-8 flex justify-center">
        <div role="radiogroup" aria-label="Interface language" className="glass relative flex rounded-full p-1">
          <span
            aria-hidden
            className="absolute bottom-1 top-1 rounded-full bg-ink transition-all duration-500 ease-[var(--ease-spring)]"
            style={{ left: `calc(${index} * (100% - 0.5rem) / 3 + 0.25rem)`, width: "calc((100% - 0.5rem) / 3)" }}
          />
          {LANGS.map((item, itemIndex) => (
            <button
              key={item.code}
              type="button"
              role="radio"
              aria-checked={itemIndex === index}
              onClick={() => {
                setAuto(false);
                setIndex(itemIndex);
              }}
              className={`relative z-10 w-24 rounded-full py-2 text-sm font-bold transition-colors duration-300 ${
                itemIndex === index ? "text-white" : "text-muted hover:text-ink"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
