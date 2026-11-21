import { Children, cloneElement, isValidElement } from "react";
import AccentTitle from "@/components/ui/AccentTitle";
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
              ? "mt-7 max-w-xl text-base leading-relaxed text-ink/80 md:text-[1.15rem]"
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
        <div className="orb right-[-8%] top-[-12%] h-[40rem] w-[40rem] animate-[float-y_12s_ease-in-out_infinite] bg-primary/[0.1]" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-[linear-gradient(90deg,transparent,var(--line)_20%,var(--line)_80%,transparent)]" />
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
            className="mt-6 max-w-[15ch] text-[2.6rem] font-medium leading-[0.98] tracking-[-0.05em] text-ink md:text-[6.4vw] lg:text-[4.3vw]"
          >
            <AccentTitle brand>{title}</AccentTitle>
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
