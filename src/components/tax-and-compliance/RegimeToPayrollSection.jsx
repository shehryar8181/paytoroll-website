import InView from "@/components/motion/InView";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { REGIME_TO_PAYROLL } from "@/content/tax-and-compliance";

const AREA_ICONS = ["building", "coins", "file", "check", "calendar"];

export default function RegimeToPayrollSection() {
  return (
    <Section
      wide
      title="Apply the relevant rulebook to the organization."
      lead="A configured tax regime provides the structure for an organization to supply the employer-specific information required by that jurisdiction."
    >
      <div
        data-draw-trigger
        className="mt-14 grid items-center gap-6 lg:grid-cols-[0.75fr_auto_1.25fr] lg:gap-0"
      >
        <div className="surface relative overflow-hidden p-7 md:p-8" data-reveal="left">
          <div aria-hidden className="bg-grid mask-radial absolute inset-0 opacity-60" />
          <div className="relative">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[image:var(--grad-brand)] text-white shadow-[0_18px_40px_-16px_rgba(163,26,161,0.7)]">
              <Icon name="globe" className="h-6 w-6" />
            </span>
            <p className="mono mt-6 text-[0.62rem] uppercase tracking-[0.14em] text-muted">Configured regime</p>
            <p className="mt-1 text-xl font-extrabold text-ink">Jurisdiction rulebook</p>
            <div aria-hidden className="mt-6 grid gap-2">
              {[88, 72, 80, 56, 66].map((width, index) => (
                <span key={index} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary/50" />
                  <span className="h-1.5 rounded-full bg-ink/8" style={{ width: `${width}%` }} />
                </span>
              ))}
            </div>
          </div>
        </div>

        <div aria-hidden className="relative mx-auto h-12 w-0.5 bg-line lg:h-0.5 lg:w-24 xl:w-32">
          <div data-grow className="h-full w-full origin-top bg-[image:var(--grad-brand)] lg:hidden" />
          <div data-grow="x" className="hidden h-full w-full origin-left bg-[image:var(--grad-brand)] lg:block" />
          <span className="absolute left-1/2 top-1/2 grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-4 border-page bg-primary text-white shadow-[var(--shadow-md)]">
            <span className="absolute inset-0 animate-ping rounded-full bg-primary/25 [animation-duration:2.6s]" />
            <Icon name="arrow" className="h-4 w-4 rotate-90 lg:rotate-0" strokeWidth={2.4} />
          </span>
        </div>

        <InView threshold={0.35} className="surface p-7 md:p-9">
          <h3 className="text-xl font-extrabold text-ink">
            When a business configures its payroll, the relevant regime provides
            the areas for
          </h3>
          <ul className="mt-6 grid gap-2 sm:grid-cols-2">
            {REGIME_TO_PAYROLL.map((area, index) => (
              <li
                key={area}
                className="flex items-center gap-3 rounded-xl border border-line bg-page px-3.5 py-3 text-[0.95rem] font-bold text-ink"
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white text-primary shadow-[var(--shadow-sm)]">
                  <Icon name={AREA_ICONS[index]} className="h-4 w-4" />
                </span>
                <span className="flex-1">{area}</span>
                <span
                  className="grid h-5 w-5 scale-0 place-items-center rounded-full bg-success text-white transition-transform duration-500 ease-[var(--ease-spring)] group-data-[inview=true]/inview:scale-100"
                  style={{ transitionDelay: `${500 + index * 180}ms` }}
                  aria-hidden
                >
                  <Icon name="check" className="h-3 w-3" strokeWidth={3} />
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[0.95rem] leading-relaxed text-muted">
            This connects the jurisdiction’s configured rulebook with the
            business’s payroll setup.
          </p>
        </InView>
      </div>

      <p className="mt-8 flex max-w-4xl items-start gap-3 rounded-[1.5rem] border border-dashed border-line p-6 text-[0.95rem] font-semibold leading-relaxed text-ink">
        <Icon name="link" className="mt-0.5 h-5 w-5 shrink-0 text-secondary-dark" />
        The objective is to configure the relevant rules and employer
        information within the platform rather than maintaining a separate,
        unrelated rulebook for every payroll operation.
      </p>
    </Section>
  );
}
