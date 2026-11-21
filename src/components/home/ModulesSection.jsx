"use client";

import Link from "next/link";
import { useRef, useState, useSyncExternalStore } from "react";
import { A11y, FreeMode, Keyboard, Mousewheel } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/free-mode";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { PAYROLL_MODULES } from "@/content/home";

function NavButton({ direction, disabled, onClick }) {
  const prev = direction === "prev";
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={prev ? "Previous module" : "Next module"}
      className="grid h-14 w-14 place-items-center rounded-full border border-ink/15 text-ink transition-[background-color,color,border-color,opacity] duration-300 hover:border-ink hover:bg-ink hover:text-white disabled:pointer-events-none disabled:opacity-30"
    >
      <Icon name="arrow" className={`h-5 w-5 ${prev ? "rotate-180" : ""}`} />
    </button>
  );
}

// Gap lives in slide padding so it scales in rem; Swiper's spaceBetween is px-only.
const SLIDE_WIDTH = "!h-auto !w-[19.5rem] shrink-0 pr-4 md:!w-[22rem]";
const noopSubscribe = () => () => {};

function ModuleCard({ module, index, total }) {
  return (
    <Link
      href={module.href}
      draggable={false}
      className="group relative isolate flex h-full min-h-[26rem] flex-col overflow-hidden rounded-[1.5rem] bg-white p-7 ring-1 ring-line transition-[box-shadow] duration-500 hover:shadow-[var(--shadow-lg)] md:min-h-[24rem]"
    >
      <span
        aria-hidden
        className="absolute inset-0 -z-10 translate-y-full rounded-[inherit] bg-night transition-transform duration-700 ease-[var(--ease-out)] group-hover:translate-y-0"
      />
      <span
        aria-hidden
        className="orb -bottom-24 -right-24 -z-10 h-64 w-64 bg-primary/0 transition-colors duration-700 group-hover:bg-primary/45"
      />

      <div className="flex items-start justify-between">
        <span className="mono text-xs font-medium text-muted transition-colors duration-500 group-hover:text-white/50">
          {String(index + 1).padStart(2, "0")} / {total}
        </span>
        <span className="grid h-12 w-12 place-items-center rounded-full bg-primary-soft text-primary transition-[background-color,color,transform] duration-500 ease-[var(--ease-spring)] group-hover:rotate-[-8deg] group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
          <Icon name={module.icon} className="h-5 w-5" />
        </span>
      </div>

      <div className="mt-auto pt-16">
        <h3 className="text-[1.85rem] font-medium leading-[1.02] tracking-[-0.04em] text-ink transition-colors duration-500 group-hover:text-white">
          {module.title}
        </h3>
        <p className="mt-4 text-[0.95rem] leading-relaxed text-muted transition-colors duration-500 group-hover:text-white/65">
          {module.body}
        </p>
        <span className="mt-7 inline-flex items-center gap-3 text-sm font-medium text-ink transition-colors duration-500 group-hover:text-white">
          Explore module
          <span className="grid h-8 w-8 place-items-center rounded-full border border-ink/15 transition-[transform,background-color,border-color] duration-500 ease-[var(--ease-out)] group-hover:translate-x-1 group-hover:border-transparent group-hover:bg-white group-hover:text-ink">
            <Icon name="arrow" className="h-3.5 w-3.5" />
          </span>
        </span>
      </div>
    </Link>
  );
}

export default function ModulesSection() {
  // Swiper reads the clock while rendering, so it only mounts on the client.
  const mounted = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const swiperRef = useRef(null);
  const [state, setState] = useState({ progress: 0, start: true, end: false });
  const modules = PAYROLL_MODULES;
  const total = String(modules.length).padStart(2, "0");

  const sync = (swiper) =>
    setState({
      progress: Math.min(1, Math.max(0, swiper.progress)),
      start: swiper.isBeginning,
      end: swiper.isEnd,
    });

  return (
    <Section
      id="modules"
      eyebrow="Payroll operations"
      title="Seven modules. One connected payroll operation."
      lead="Each part of the payroll operation has its own workspace, connected through the same entities, pay groups and approval routes."
      className="overflow-x-clip pt-15 md:pt-[6vw]"
    >
      <div data-reveal className="mt-14 md:mt-20">
        <div data-cursor="Drag" className="cursor-grab active:cursor-grabbing">
          {mounted ? (
            <Swiper
              modules={[FreeMode, Keyboard, A11y, Mousewheel]}
              slidesPerView="auto"
              freeMode={{ enabled: true, momentumRatio: 0.6, sticky: false }}
              keyboard={{ enabled: true }}
              mousewheel={{ forceToAxis: true }}
              grabCursor
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
                sync(swiper);
              }}
              onProgress={sync}
              onResize={sync}
              className="!overflow-visible"
            >
              {modules.map((module, index) => (
                <SwiperSlide key={module.href} className={SLIDE_WIDTH}>
                  <ModuleCard module={module} index={index} total={total} />
                </SwiperSlide>
              ))}
            </Swiper>
          ) : (
            <div className="flex">
              {modules.map((module, index) => (
                <div key={module.href} className={SLIDE_WIDTH}>
                  <ModuleCard module={module} index={index} total={total} />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-10 flex items-center gap-6 md:gap-10">
          <div className="slider-progress flex-1">
            <span style={{ transform: `scaleX(${Math.max(state.progress, 0.04)})` }} />
          </div>
          <div className="flex gap-3">
            <NavButton direction="prev" disabled={state.start} onClick={() => swiperRef.current?.slidePrev()} />
            <NavButton direction="next" disabled={state.end} onClick={() => swiperRef.current?.slideNext()} />
          </div>
        </div>
      </div>
    </Section>
  );
}
