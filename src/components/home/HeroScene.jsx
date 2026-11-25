"use client";

import { useEffect, useRef } from "react";
import { syncPlayback } from "@/lib/media";
import { gsap, prefersReducedMotion, ScrollTrigger, watchLive } from "@/lib/motion";

const clamp01 = (value) => Math.min(1, Math.max(0, value));
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

// Position of an element inside `ancestor`, ignoring transforms (the hero
// lines are still sliding in when this is first measured).
function offsetWithin(el, ancestor) {
  let x = 0;
  let y = 0;
  let node = el;
  while (node && node !== ancestor) {
    x += node.offsetLeft;
    y += node.offsetTop;
    node = node.offsetParent;
  }
  return node === ancestor ? { x, y } : null;
}

/**
 * Pinned hero. The film sits behind a small window inside the headline;
 * scrolling opens that window until the film fills the screen, while the words
 * part to make room. `children` is the headline layout, `media` the film layer.
 * Without motion (or below md) everything renders as ordinary flow.
 */
export default function HeroScene({ children, media }) {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return undefined;
    const unwatch = watchLive(root);
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const pin = root.querySelector(".scene-pin");
      const pill = root.querySelector("[data-pill]");
      const layer = root.querySelector("[data-media]");
      const inner = root.querySelector("[data-media-inner]");
      const video = root.querySelector("[data-media] video");
      const film = root.querySelector("[data-film]");
      const left = root.querySelector('[data-word="left"]');
      const right = root.querySelector('[data-word="right"]');
      const down = root.querySelector('[data-word="down"]');
      const fades = [...root.querySelectorAll("[data-fade]")];
      let geo = null;
      let last = -1;
      let gate = "";
      let played = false;

      const measure = () => {
        const at = offsetWithin(pill, pin);
        if (!at) return;
        const width = pin.clientWidth;
        geo = {
          top: at.y,
          left: at.x,
          right: width - at.x - pill.offsetWidth,
          bottom: pin.clientHeight - at.y - pill.offsetHeight,
          radius: pill.offsetHeight / 2,
          end: width * 0.01,
          endRadius: width * 0.022,
          width,
          height: pin.clientHeight,
        };
        last = -1;
      };

      const render = (progress) => {
        if (!geo || progress === last) return;
        last = progress;
        const t = clamp01((progress - 0.06) / 0.7);
        const e = easeInOut(t);
        const mix = (from, to) => (from + (to - from) * e).toFixed(1);

        layer.style.clipPath = `inset(${mix(geo.top, geo.end)}px ${mix(geo.right, geo.end)}px ${mix(geo.bottom, geo.end)}px ${mix(geo.left, geo.end)}px round ${mix(geo.radius, geo.endRadius)}px)`;
        inner.style.transform = `scale(${(1.3 - 0.3 * e).toFixed(4)})`;

        const fade = clamp01(1 - t * 2.4).toFixed(3);
        left.style.transform = `translateX(${(-e * geo.width * 0.22).toFixed(1)}px)`;
        right.style.transform = `translateX(${(e * geo.width * 0.22).toFixed(1)}px)`;
        down.style.transform = `translateY(${(e * geo.height * 0.12).toFixed(1)}px)`;
        left.style.opacity = fade;
        right.style.opacity = fade;
        down.style.opacity = fade;
        fades.forEach((el) => {
          el.style.opacity = fade;
          el.style.transform = `translateY(${(e * 36).toFixed(1)}px)`;
          el.style.pointerEvents = fade < 0.2 ? "none" : "";
        });

        // The window starts as the dark brand pill. The film fades in as it
        // opens, and only plays once it can actually be seen.
        film.style.opacity = clamp01(t * 4).toFixed(3);
        const next = t > 0.02 ? "open" : "closed";
        if (video && next !== gate) {
          gate = next;
          video.dataset.gate = gate;
          if (gate === "open" && !played && video.readyState > 0) {
            played = true;
            video.currentTime = 0;
          }
          syncPlayback(video);
        }
      };

      const trigger = ScrollTrigger.create({
        trigger: root,
        start: "top top",
        end: "bottom bottom",
        onRefresh: (self) => {
          measure();
          render(self.progress);
        },
        onUpdate: (self) => render(self.progress),
      });

      measure();
      render(trigger.progress);
      layer.setAttribute("data-ready", "");

      return () => {
        trigger.kill();
        layer.removeAttribute("data-ready");
        [layer, inner, film, left, right, down, ...fades].forEach((el) => el.removeAttribute("style"));
        if (video) {
          delete video.dataset.gate;
          syncPlayback(video);
        }
      };
    });

    return () => {
      unwatch();
      mm.revert();
    };
  }, []);

  return (
    <div ref={rootRef} data-scene="md" className="scene" style={{ "--scene-h": "230vh" }}>
      <div className="scene-pin">
        {children}
        {media}
      </div>
    </div>
  );
}
