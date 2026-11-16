import InView from "@/components/motion/InView";
import BulletList from "@/components/ui/BulletList";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { REGIME_CONTENTS } from "@/content/tax-and-compliance";

const TILE_ICONS = [
  "building",
  "coins",
  "users",
  "sparkle",
  "chart",
  "file",
  "check",
  "calendar",
  "clock",
  "globe",
];

export default function RegimesSection() {
  return (
    <Section
      wide
      title="One jurisdiction. One configurable rulebook."
      lead="A tax regime represents a country’s payroll rule set within PaytoRoll. Instead of treating payroll rules as a single fixed configuration, the regime provides separate areas for the information and structures needed by that jurisdiction."
    >
      <div className="mt-14 grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <InView
          aria-hidden
          threshold={0.4}
          data-reveal="scale"
          className="relative mx-auto aspect-[5/4] w-full max-w-md"
        >
          <div className="absolute inset-0 rounded-[1.75rem] border border-line bg-primary-soft shadow-[var(--shadow-md)] transition-transform duration-1000 ease-[var(--ease-out)] group-data-[inview=true]/inview:-translate-x-5 group-data-[inview=true]/inview:-rotate-[7deg]" />
          <div className="absolute inset-0 rounded-[1.75rem] border border-line bg-secondary-soft shadow-[var(--shadow-md)] transition-transform delay-100 duration-1000 ease-[var(--ease-out)] group-data-[inview=true]/inview:-translate-x-2 group-data-[inview=true]/inview:-rotate-[3deg]" />
          <div className="absolute inset-0 flex flex-col rounded-[1.75rem] border border-line bg-white p-5 shadow-[var(--shadow-lg)] md:p-6">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[image:var(--grad-brand)] text-white">
                <Icon name="globe" />
              </span>
              <div>
                <p className="mono text-[0.62rem] uppercase tracking-[0.14em] text-muted">Tax regime</p>
                <p className="text-base font-extrabold text-ink">Country rulebook</p>
              </div>
              <span className="mono ml-auto rounded-full bg-page px-2.5 py-1 text-[0.62rem] text-muted">
                10 areas
              </span>
            </div>
            <div className="mt-5 grid flex-1 grid-cols-5 gap-2">
              {TILE_ICONS.map((icon, index) => (
                <span
                  key={icon}
                  className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-line bg-page text-muted transition-all duration-500 group-data-[inview=true]/inview:border-primary/25 group-data-[inview=true]/inview:bg-primary/[0.06] group-data-[inview=true]/inview:text-primary"
                  style={{ transitionDelay: `${400 + index * 90}ms` }}
                >
                  <Icon name={icon} className="h-4 w-4" />
                  <span className="mono text-[0.58rem]">{String(index + 1).padStart(2, "0")}</span>
                </span>
              ))}
            </div>
          </div>
        </InView>

        <div className="surface p-7 md:p-9">
          <h3 className="text-xl font-extrabold text-ink">A regime can contain</h3>
          <div className="mt-6">
            <BulletList items={REGIME_CONTENTS} columns={2} />
          </div>
          <p className="mt-7 border-t border-dashed border-line pt-5 text-[0.95rem] leading-relaxed text-muted">
            These elements provide a structured foundation for configuring payroll
            requirements.
          </p>
        </div>
      </div>
    </Section>
  );
}
