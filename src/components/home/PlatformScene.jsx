"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "@/components/ui/Icon";
import { getLenis, gsap, prefersReducedMotion, watchLive } from "@/lib/motion";

const ICONS = ["globe", "building", "user"];

// Scroll progress → deck position (0, 1, 2) with a rest on each card.
const STOPS = [0.18, 0.4, 0.6, 0.82];
const RESTS = [0.08, 0.5, 0.93];

function deckPosition(progress) {
  const ease = (t) => t * t * (3 - 2 * t);
  if (progress <= STOPS[0]) return 0;
  if (progress < STOPS[1]) return ease((progress - STOPS[0]) / (STOPS[1] - STOPS[0]));
  if (progress <= STOPS[2]) return 1;
  if (progress < STOPS[3]) return 1 + ease((progress - STOPS[2]) / (STOPS[3] - STOPS[2]));
  return 2;
}

/**
 * Pinned scene: scrolling deals through a deck of the three workspaces.
 * The card in front falls away and the next one rises from the stack behind.
 * `visuals` are server-rendered visuals, one per portal.
 */
export default function PlatformScene({ portals, visuals }) {
  const rootRef = useRef(null);
  const activeRef = useRef(0);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return undefined;
    const unwatch = watchLive(root);
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const cards = [...root.querySelectorAll("[data-card]")];
      const bar = root.querySelector("[data-bar]");
      const proxy = { value: 0 };

      let lastPosition = -1;

      // Plain style writes: this runs every scroll frame, and gsap.set would
      // build and initialise a new tween per card each time.
      const place = () => {
        const position = Math.round(deckPosition(proxy.value) * 1000) / 1000;
        if (position === lastPosition) return;
        lastPosition = position;
        cards.forEach((card, index) => {
          const offset = index - position;
          let y;
          let scale;
          let rotate = 0;
          let opacity;
          let layer;
          if (offset >= 0) {
            // Waiting in the stack: smaller, higher, dimmer the further back it sits.
            y = -offset * 7;
            scale = 1 - offset * 0.07;
            opacity = Math.max(0, 1 - offset * 0.3);
            layer = 10 - Math.round(offset);
          } else {
            // Dealt: drops forward out of the deck.
            const gone = Math.min(1, -offset);
            y = gone * 70;
            scale = 1 + gone * 0.06;
            rotate = gone * -7;
            opacity = 1 - gone * gone;
            layer = 20;
          }
          card.style.transform = `translateY(${y.toFixed(2)}%) rotate(${rotate.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
          card.style.opacity = opacity.toFixed(3);
          if (card.style.zIndex !== String(layer)) card.style.zIndex = layer;
          card.style.visibility = opacity <= 0.001 ? "hidden" : "";
        });
        if (bar) bar.style.transform = `scaleY(${Math.max(0.04, position / 2).toFixed(3)})`;
        const next = Math.round(position);
        if (next !== activeRef.current) {
          activeRef.current = next;
          setActive(next);
        }
      };

      place();
      const tween = gsap.to(proxy, {
        value: 1,
        ease: "none",
        onUpdate: place,
        scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: true },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
        cards.forEach((card) => card.removeAttribute("style"));
      };
    });

    return () => {
      unwatch();
      mm.revert();
    };
  }, []);

  const goTo = (index) => {
    const root = rootRef.current;
    if (!root || root.offsetHeight <= window.innerHeight * 1.5) return;
    const top = root.getBoundingClientRect().top + window.scrollY;
    const target = top + (root.offsetHeight - window.innerHeight) * RESTS[index];
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(target, { duration: 1.1 });
    else window.scrollTo({ top: target, behavior: "smooth" });
  };

  return (
    <div ref={rootRef} data-scene="lg" className="scene" style={{ "--scene-h": "340vh" }}>
      <div className="scene-pin">
        <div className="container-wide flex flex-col justify-center py-16 pin-lg:h-full pin-lg:pb-[3vh] pin-lg:pt-[calc(var(--header-h)+3vh)]">
          <header className="grid items-end gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-16">
            <div>
              <p className="eyebrow">The platform</p>
              <h2 className="section-title mt-5">
                Three connected experiences. <span className="title-accent">One payroll operation.</span>
              </h2>
            </div>
            <p className="section-lead mt-0 lg:max-w-none lg:pb-2">
              PaytoRoll brings the different people involved in payroll into
              connected workspaces, each designed around their responsibilities.
            </p>
          </header>

          {/* ---------- Pinned deck (desktop with motion) ---------- */}
          <div
            data-no-reveal
            className="mt-[5vh] hidden items-center gap-16 pin-lg:grid pin-lg:grid-cols-[0.82fr_1.18fr]"
          >
            <div className="relative pl-8">
              <span aria-hidden className="absolute bottom-3 left-0 top-3 w-px bg-white/10">
                <span
                  data-bar
                  className="absolute inset-0 origin-top bg-[image:linear-gradient(to_bottom,#e07ade,#6fe3dd)]"
                  style={{ transform: "scaleY(0.04)" }}
                />
              </span>
              <div role="tablist" aria-label="PaytoRoll workspaces" className="grid gap-1">
                {portals.map((portal, index) => {
                  const selected = index === active;
                  return (
                    <button
                      key={portal.title}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => goTo(index)}
                      className={`group py-4 text-left transition-opacity duration-500 ${
                        selected ? "opacity-100" : "opacity-45 hover:opacity-80"
                      }`}
                    >
                      <span className="flex items-center gap-4">
                        <span
                          className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl transition-all duration-500 ease-[var(--ease-spring)] ${
                            selected ? "scale-110 bg-primary text-white" : "bg-white/[0.07] text-white/70"
                          }`}
                        >
                          <Icon name={ICONS[index]} className="h-5 w-5" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="mono block text-[0.62rem] uppercase tracking-[0.16em] text-white/45">
                            0{index + 1} / 03
                          </span>
                          <span className="block text-[1.7rem] font-medium leading-tight tracking-[-0.035em] text-white">
                            {portal.title}
                          </span>
                        </span>
                      </span>
                      <span
                        className={`grid pl-[3.75rem] transition-all duration-700 ease-[var(--ease-out)] ${
                          selected ? "mt-3 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <span className="overflow-hidden">
                          <span className="block text-[0.98rem] font-semibold text-[#6fe3dd]">{portal.summary}</span>
                          <span className="mt-2 block text-[0.95rem] leading-relaxed text-white/65">{portal.body}</span>
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="relative h-[31rem] [perspective:1600px]">
              {visuals.map((visual, index) => (
                <div
                  key={index}
                  data-card
                  data-gpu
                  role="tabpanel"
                  aria-hidden={index !== active}
                  className="absolute inset-x-0 top-10 origin-top"
                >
                  {visual}
                </div>
              ))}
            </div>
          </div>

          {/* ---------- Static list (mobile, tablet, reduced motion) ---------- */}
          <div className="mt-12 grid gap-12 pin-lg:hidden">
            {portals.map((portal, index) => (
              <div key={portal.title} className="grid items-center gap-7 md:grid-cols-2 md:gap-12">
                <div>
                  <span className="flex items-center gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-primary text-white">
                      <Icon name={ICONS[index]} className="h-5 w-5" />
                    </span>
                    <span className="mono text-[0.62rem] uppercase tracking-[0.16em] text-white/45">
                      0{index + 1} / 03
                    </span>
                  </span>
                  <h3 className="mt-5 text-[1.6rem] font-medium leading-tight tracking-[-0.035em] text-white">
                    {portal.title}
                  </h3>
                  <p className="mt-2 text-[0.98rem] font-semibold !text-[#6fe3dd]">{portal.summary}</p>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-white/65">{portal.body}</p>
                </div>
                {visual(visuals, index)}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function visual(visuals, index) {
  return <div>{visuals[index]}</div>;
}
