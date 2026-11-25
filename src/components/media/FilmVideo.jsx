"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { filmPoster, filmSources, filmWidthFor, prefersLightMedia, syncPlayback } from "@/lib/media";

const INTENT = ["scroll", "wheel", "keydown", "pointerdown", "touchstart"];
const MANUAL_WIDTH = 1280;
const noopSubscribe = () => () => {};

// Reduced motion or Save-Data/2G: show the poster and let the visitor press play.
const readManual = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches || prefersLightMedia();

/**
 * The hero film, loaded politely:
 * - nothing downloads until this copy is actually displayed and the visitor
 *   shows intent (first scroll, key or tap) or the page has been idle a while;
 * - the rendition is sized to the slot's device-pixel width;
 * - it only plays while on screen (and while its scene, if any, allows);
 * - on Save-Data/2G, or with reduced motion, it shows the poster with native
 *   controls and fetches nothing until the visitor presses play.
 */
export default function FilmVideo({ className = "", idleDelay = 3500, title }) {
  const ref = useRef(null);
  const [width, setWidth] = useState(0);
  const manual = useSyncExternalStore(noopSubscribe, readManual, () => false);

  // The poster is set here rather than in markup: browsers fetch a poster
  // even for a hidden <video>, and only one copy is ever displayed. It is
  // sized to the slot like the film.
  useEffect(() => {
    const video = ref.current;
    if (!video) return undefined;
    const shown = () =>
      typeof video.checkVisibility === "function" ? video.checkVisibility() : video.getClientRects().length > 0;
    const apply = () => {
      if (video.getAttribute("poster") || !shown()) return;
      const pixels = video.clientWidth * Math.min(window.devicePixelRatio || 1, 2);
      video.setAttribute("poster", filmPoster(filmWidthFor(pixels)));
    };
    apply();
    window.addEventListener("resize", apply);
    return () => window.removeEventListener("resize", apply);
  }, []);

  useEffect(() => {
    const video = ref.current;
    if (!video || manual) return undefined;
    let started = false;
    let timer = 0;
    let idle = 0;

    const pick = () => filmWidthFor(video.clientWidth * Math.min(window.devicePixelRatio || 1, 2));

    // Several copies of the film can exist for different layouts; only the
    // one that is displayed may fetch anything.
    const shown = () =>
      typeof video.checkVisibility === "function" ? video.checkVisibility() : video.getClientRects().length > 0;

    const start = () => {
      if (started || !shown()) return;
      started = true;
      INTENT.forEach((type) => window.removeEventListener(type, start));
      clearTimeout(timer);
      setWidth(pick());
    };

    const arm = () => {
      if (!shown()) return;
      INTENT.forEach((type) => window.addEventListener(type, start, { passive: true, once: true }));
      timer = window.setTimeout(() => {
        idle = window.requestIdleCallback ? window.requestIdleCallback(start, { timeout: 2000 }) : 0;
        if (!window.requestIdleCallback) start();
      }, idleDelay);
    };

    if (document.readyState === "complete") arm();
    else window.addEventListener("load", arm, { once: true });

    // A layout change can reveal a copy that was hidden at load.
    const onResize = () => {
      if (!started && shown()) start();
    };
    window.addEventListener("resize", onResize);

    const observer = new IntersectionObserver(([entry]) => {
      video.dataset.inview = entry.isIntersecting ? "1" : "0";
      syncPlayback(video);
    });
    observer.observe(video);

    return () => {
      clearTimeout(timer);
      if (idle && window.cancelIdleCallback) window.cancelIdleCallback(idle);
      INTENT.forEach((type) => window.removeEventListener(type, start));
      window.removeEventListener("load", arm);
      window.removeEventListener("resize", onResize);
      observer.disconnect();
    };
  }, [idleDelay, manual]);

  // New <source> children only take effect after load().
  useEffect(() => {
    const video = ref.current;
    if (!video || !width || manual) return;
    video.load();
    const onReady = () => syncPlayback(video);
    video.addEventListener("loadeddata", onReady, { once: true });
    return () => video.removeEventListener("loadeddata", onReady);
  }, [width, manual]);

  return (
    <video
      ref={ref}
      className={className}
      muted
      loop={!manual}
      playsInline
      controls={manual}
      preload="none"
      aria-label={title}
      disablePictureInPicture={!manual}
    >
      {manual || width
        ? filmSources(manual ? MANUAL_WIDTH : width).map((source) => <source key={source.type} src={source.src} type={source.type} />)
        : null}
    </video>
  );
}
