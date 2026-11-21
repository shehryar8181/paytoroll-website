import { Children, cloneElement, isValidElement } from "react";
import AccentTitle from "@/components/ui/AccentTitle";
import ButtonLink from "@/components/ui/ButtonLink";
import Marquee from "@/components/ui/Marquee";

/**
 * Closing call-to-action panel shared by every page. Paragraphs go in as
 * children; `note` renders beside the button.
 */
export default function ClosingCta({
  title,
  children,
  href = "/request-a-demo",
  label = "Request a demo",
  note,
  secondary,
}) {
  const paragraphs = Children.toArray(children).map((child) =>
    isValidElement(child)
      ? cloneElement(child, {
          className: "mt-6 max-w-xl text-base leading-relaxed text-white/70 md:text-lg",
        })
      : child,
  );

  return (
    <section className="py-15 md:py-[6vw]">
      <div className="sheet theme-dark grain relative overflow-hidden pt-10 md:pt-[4vw]">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="orb -bottom-1/2 left-1/2 h-[60rem] w-[80rem] -translate-x-1/2 bg-primary/[0.35]" />
          <div
            data-parallax="40"
            className="absolute -right-48 top-1/2 hidden h-[46rem] w-[46rem] -translate-y-1/2 lg:block"
          >
            <div className="absolute inset-0 rounded-full border border-white/[0.07]" />
            <div className="absolute inset-[14%] rounded-full border border-white/[0.07]" />
            <div className="absolute inset-[28%] rounded-full border border-dashed border-white/10" />
            <div className="absolute inset-0 animate-[spin-slow_36s_linear_infinite]">
              <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#e07ade] shadow-[0_0_24px_#e07ade]" />
            </div>
            <div className="absolute inset-[14%] animate-[spin-slow_24s_linear_infinite_reverse]">
              <span className="absolute bottom-0 left-1/2 h-2 w-2 -translate-x-1/2 translate-y-1/2 rounded-full bg-secondary shadow-[0_0_18px_var(--secondary)]" />
            </div>
          </div>
        </div>

        <div className="container-site relative pb-10 md:pb-[4vw]">
          <p className="eyebrow">Get started</p>
          <h2 data-split className="mt-6 max-w-[16ch] text-[2.4rem] font-medium leading-[0.98] tracking-[-0.05em] text-white md:text-[6vw] lg:text-[4.4vw]">
            <AccentTitle brand>{title}</AccentTitle>
          </h2>
          {paragraphs}
          <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-4">
            <ButtonLink href={href} variant="inverse" data-magnetic="0.4" className="min-h-14 text-base">
              {label}
            </ButtonLink>
            {secondary}
            {note ? <p className="max-w-sm text-sm leading-relaxed text-white/55">{note}</p> : null}
          </div>
        </div>

        <Marquee
          items={["Payroll operations", "Your way", "Connected", "Controlled", "Multi-entity"]}
          duration={50}
          gap="3rem"
          className="relative border-t border-white/10 py-7"
          renderItem={(item, index) => (
            <span className="flex items-center gap-12 whitespace-nowrap text-[2.2rem] tracking-[-0.03em] text-white/25 md:text-[4.4vw]">
              <span className={index % 2 ? "title-accent !text-white/35" : "font-medium"}>{item}</span>
              <span className="text-[0.5em] text-[#e07ade]">✦</span>
            </span>
          )}
        />
      </div>
    </section>
  );
}
