import { Children, cloneElement, isValidElement } from "react";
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
          className: "mt-5 max-w-2xl text-base leading-relaxed text-white/70 md:text-lg",
        })
      : child,
  );

  return (
    <section className="pt-16">
      <div className="sheet theme-dark relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="bg-grid mask-radial absolute inset-0 opacity-70" />
          <div className="orb -left-24 top-0 h-[26rem] w-[26rem] animate-[float-y_10s_ease-in-out_infinite] bg-primary/40" />
          <div className="orb -right-10 bottom-0 h-[22rem] w-[22rem] animate-[float-y_12s_ease-in-out_infinite_reverse] bg-secondary/25" />
          <div
            data-parallax="50"
            className="absolute -right-40 top-1/2 hidden h-[44rem] w-[44rem] -translate-y-1/2 lg:block"
          >
            <div className="absolute inset-0 animate-[spin-slow_40s_linear_infinite] rounded-full bg-[conic-gradient(from_0deg,transparent_0deg,rgba(163,26,161,0.55)_90deg,transparent_160deg,rgba(30,192,185,0.45)_250deg,transparent_330deg)] opacity-60" />
            <div className="absolute inset-[18%] rounded-full border border-white/10" />
            <div className="absolute inset-[32%] rounded-full border border-dashed border-white/10" />
          </div>
        </div>

        <div className="container-site relative py-24 md:py-32">
          <h2 data-split className="max-w-[18ch] text-[2.1rem] md:text-[5.4vw] lg:text-[3.7vw] font-extrabold leading-[1.02] tracking-[-0.045em] text-white">
            {title}
          </h2>
          {paragraphs}
          <div className="mt-11 flex flex-wrap items-center gap-x-6 gap-y-4">
            <ButtonLink href={href} variant="inverse" data-magnetic="0.4" className="min-h-14 px-7 text-base">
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
          className="relative border-t border-white/10 py-6"
          renderItem={(item) => (
            <span className="flex items-center gap-12 text-[2rem] md:text-[4vw] font-black tracking-[-0.03em] text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.18)]">
              {item}
              <span className="h-3 w-3 rounded-full bg-primary/60" />
            </span>
          )}
        />
      </div>
    </section>
  );
}
