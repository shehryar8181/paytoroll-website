"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { A11y, FreeMode, Keyboard, Mousewheel } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/free-mode";
import Icon from "@/components/ui/Icon";

const PHASES = [
  { label: "Setup", icon: "building", tone: "soft" },
  { label: "Records", icon: "upload", tone: "mint" },
  { label: "Team", icon: "users", tone: "soft" },
  { label: "Review", icon: "check", tone: "mint" },
  { label: "Payday", icon: "coins", tone: "deep" },
];

const TONE = {
  soft: {
    card: "bg-primary-soft text-ink",
    muted: "text-ink/60",
    phase: "text-primary",
    icon: "bg-white text-primary shadow-[var(--shadow-sm)]",
    number: "text-primary/20",
    rule: "bg-[image:var(--grad-brand)]",
  },
  mint: {
    card: "bg-secondary-soft text-ink",
    muted: "text-ink/60",
    phase: "text-secondary-dark",
    icon: "bg-white text-secondary-dark shadow-[var(--shadow-sm)]",
    number: "text-secondary-dark/20",
    rule: "bg-secondary",
  },
  deep: {
    card: "bg-[image:var(--grad-deep)] text-white",
    muted: "text-white/65",
    phase: "text-[#e07ade]",
    icon: "bg-white/15 text-white",
    number: "text-white/15",
    rule: "bg-[image:var(--grad-brand)]",
  },
};

const SLIDE = "!h-auto !w-[18.5rem] shrink-0 pr-4 md:!w-[21.5rem] md:pr-5";
const noopSubscribe = () => () => {};

function NavButton({ direction, disabled, onClick }) {
  const prev = direction === "prev";
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={prev ? "Previous stage" : "Next stage"}
      className="grid h-12 w-12 place-items-center rounded-full border border-ink/15 text-ink transition-[background-color,color,border-color,opacity] duration-300 hover:border-ink hover:bg-ink hover:text-white disabled:pointer-events-none disabled:opacity-30"
    >
      <Icon name="arrow" className={`h-4 w-4 ${prev ? "rotate-180" : ""}`} />
    </button>
  );
}

function StageCard({ step, index, total }) {
  const phase = PHASES[index] ?? PHASES[0];
  const tone = TONE[phase.tone];

  return (
    <article
      className={`group relative flex h-full min-h-[24rem] flex-col overflow-hidden rounded-[1.75rem] p-6 md:min-h-[26rem] md:p-7 ${tone.card}`}
    >
      <span aria-hidden className={`absolute inset-x-0 top-0 h-1.5 ${tone.rule}`} />
      <span
        aria-hidden
        className={`pointer-events-none absolute -right-3 -top-6 select-none text-[7rem] font-medium leading-none tracking-[-0.06em] ${tone.number}`}
      >
        {step.number ?? String(index + 1).padStart(2, "0")}
      </span>

      <div className="relative flex items-start justify-between gap-3">
        <span className={`grid h-12 w-12 place-items-center rounded-2xl ${tone.icon}`}>
          <Icon name={phase.icon} className="h-5 w-5" />
        </span>
        <span className={`mono text-xs font-medium ${tone.muted}`}>
          {step.number ?? String(index + 1).padStart(2, "0")} / {total}
        </span>
      </div>

      <div className="relative mt-auto pt-16">
        <p className={`title-accent text-[1.35rem] leading-none ${tone.phase}`}>{phase.label}</p>
        <h3 className="mt-3 text-[1.55rem] font-medium leading-[1.08] tracking-[-0.035em] md:text-[1.7rem]">
          {step.title}
        </h3>
        {step.body ? (
          <p className={`mt-4 text-[0.95rem] leading-relaxed ${tone.muted}`}>{step.body}</p>
        ) : null}
      </div>
    </article>
  );
}

/**
 * Horizontal journey strip — drag through Setup → Payday on the warm paper ground.
 */
export default function JourneyStrip({ steps }) {
  const mounted = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const swiperRef = useRef(null);
  const [state, setState] = useState({ progress: 0, start: true, end: false });
  const total = String(steps.length).padStart(2, "0");

  const sync = (swiper) =>
    setState({
      progress: Math.min(1, Math.max(0, swiper.progress)),
      start: swiper.isBeginning,
      end: swiper.isEnd,
    });

  return (
    <div data-reveal className="mt-14 md:mt-16">
      <div data-cursor="Drag" className="cursor-grab active:cursor-grabbing">
        {mounted ? (
          <Swiper
            modules={[FreeMode, Keyboard, A11y, Mousewheel]}
            slidesPerView="auto"
            freeMode={{ enabled: true, momentumRatio: 0.55, sticky: false }}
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
            {steps.map((step, index) => (
              <SwiperSlide key={step.title} className={SLIDE}>
                <StageCard step={step} index={index} total={total} />
              </SwiperSlide>
            ))}
          </Swiper>
        ) : (
          <div className="flex">
            {steps.map((step, index) => (
              <div key={step.title} className={SLIDE}>
                <StageCard step={step} index={index} total={total} />
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="mt-10 flex items-center gap-6 md:gap-10">
        <div className="slider-progress flex-1">
          <span
            className="!bg-[image:var(--grad-brand)]"
            style={{ transform: `scaleX(${Math.max(state.progress, 0.04)})` }}
          />
        </div>
        <div className="flex gap-3">
          <NavButton direction="prev" disabled={state.start} onClick={() => swiperRef.current?.slidePrev()} />
          <NavButton direction="next" disabled={state.end} onClick={() => swiperRef.current?.slideNext()} />
        </div>
      </div>
    </div>
  );
}
