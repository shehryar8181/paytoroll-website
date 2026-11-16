import { Children, cloneElement, isValidElement } from "react";
import HeroFit from "@/components/ui/HeroFit";
import HeroOrbit from "@/components/ui/HeroOrbit";

/**
 * Shared hero for product pages. Pass paragraphs as children (plain <p>),
 * buttons through `actions`, and an optional `visual`. Without a visual the
 * hero renders the orbital brand graphic, using `orbitIcons` if provided.
 */
export default function PageHero({
  eyebrow,
  title,
  children,
  actions,
  note,
  visual,
  orbitIcons,
  orbitLabel,
}) {
  const paragraphs = Children.toArray(children).map((child, index) =>
    isValidElement(child)
      ? cloneElement(child, {
          "data-hero-item": "",
          className:
            index === 0
              ? "mt-6 max-w-xl text-base leading-relaxed text-ink/80 md:text-lg"
              : "mt-4 max-w-xl text-base leading-relaxed text-muted",
        })
      : child,
  );

  return (
    <section
      data-hero
      className="relative flex min-h-svh flex-col overflow-hidden pb-6 pt-[calc(var(--header-h)+1.75rem)]"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="bg-grid mask-radial absolute inset-0 opacity-70" />
        <div className="orb -right-20 -top-10 h-[28rem] w-[28rem] animate-[float-y_9s_ease-in-out_infinite] bg-primary/20" />
        <div className="orb -left-32 top-1/3 h-[24rem] w-[24rem] animate-[float-y_11s_ease-in-out_infinite_reverse] bg-secondary/20" />
      </div>

      <HeroFit className="container-wide grid items-center gap-14 py-6 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
        <div>
          {eyebrow ? (
            <p data-hero-item className="eyebrow">
              {eyebrow}
            </p>
          ) : null}
          <h1
            data-hero-item
            className="mt-5 max-w-[16ch] text-[2.3rem] font-extrabold leading-[1.05] tracking-[-0.04em] text-ink md:text-[5.6vw] lg:text-[3.8vw]"
          >
            {title}
          </h1>
          {paragraphs}
          {actions ? (
            <div data-hero-item className="mt-10 flex flex-wrap items-center gap-3">
              {actions}
            </div>
          ) : null}
          {note ? (
            <p data-hero-item className="mt-6 flex max-w-xl items-start gap-2.5 text-sm text-muted">
              <span className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-secondary" />
              {note}
            </p>
          ) : null}
        </div>

        <div data-hero-item data-reveal="scale" className="relative hidden lg:block">
          {visual ?? <HeroOrbit icons={orbitIcons} label={orbitLabel} />}
        </div>
      </HeroFit>
    </section>
  );
}
