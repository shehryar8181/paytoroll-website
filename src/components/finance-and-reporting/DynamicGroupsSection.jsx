import InView from "@/components/motion/InView";
import ProductFrame from "@/components/product/ProductFrame";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import FeatureGrid from "@/components/finance-and-reporting/FeatureGrid";
import {
  DYNAMIC_GROUP_ITEMS,
  DYNAMIC_GROUP_USES,
} from "@/content/finance-and-reporting";

const RULES = [
  ["Location", "equals", "Head office"],
  ["Pay frequency", "equals", "Monthly"],
];

const USE_ICONS = ["coins", "chart", "flow"];
const DOTS = Array.from({ length: 40 }, (_, index) => index);
const EXCLUDED = new Set([7, 22]);
const OUTSIDE = new Set([3, 11, 15, 26, 30, 34, 38]);

export default function DynamicGroupsSection() {
  return (
    <Section
      wide
      eyebrow="Rule-based employee grouping"
      title="Select the right employees using defined rules."
      lead="Not every pay element, report or workflow needs to apply to every employee. PaytoRoll’s dynamic groups are designed to select employees according to defined rules instead of relying only on manually maintained fixed lists."
    >
      <div className="mt-14 grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        <InView threshold={0.35}>
          <ProductFrame title="Dynamic group · Head office monthly">
            <p className="mono text-[0.6rem] uppercase tracking-[0.12em] text-muted">Selection rules</p>
            <div className="mt-2 grid gap-2">
              {RULES.map(([field, operator, value], index) => (
                <div key={field} className="flex flex-wrap items-center gap-1.5">
                  {index > 0 ? (
                    <span className="mono rounded-md bg-ink px-2 py-1 text-[0.58rem] font-semibold text-white">AND</span>
                  ) : (
                    <span className="mono rounded-md bg-page px-2 py-1 text-[0.58rem] font-semibold text-muted">WHERE</span>
                  )}
                  <span className="rounded-lg border border-line bg-primary/[0.06] px-2.5 py-1.5 text-[0.72rem] font-bold text-primary">{field}</span>
                  <span className="mono rounded-lg border border-line bg-page px-2.5 py-1.5 text-[0.66rem] text-muted">{operator}</span>
                  <span className="rounded-lg border border-line bg-white px-2.5 py-1.5 text-[0.72rem] font-bold text-ink">{value}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              <span className="mono rounded-md bg-error/10 px-2 py-1 text-[0.58rem] font-semibold text-error">EXCLUDE</span>
              {["A. Patel", "M. Chen"].map((name) => (
                <span key={name} className="flex items-center gap-1 rounded-full border border-line bg-white px-2.5 py-1 text-[0.7rem] font-bold text-ink">
                  {name}
                  <Icon name="plus" className="h-3 w-3 rotate-45 text-muted" />
                </span>
              ))}
            </div>

            <div className="mt-5 flex items-center gap-5 border-t border-line pt-4">
              <div aria-hidden className="grid flex-1 grid-cols-10 gap-1.5">
                {DOTS.map((index) => {
                  const state = EXCLUDED.has(index) ? "excluded" : OUTSIDE.has(index) ? "outside" : "in";
                  return (
                    <span
                      key={index}
                      className={`aspect-square rounded-full transition-all duration-500 ease-[var(--ease-spring)] ${
                        state === "outside"
                          ? "bg-ink/8"
                          : state === "excluded"
                            ? "bg-ink/8 ring-2 ring-error/40 group-data-[inview=true]/inview:bg-error/30"
                            : "scale-50 bg-ink/10 group-data-[inview=true]/inview:scale-100 group-data-[inview=true]/inview:bg-primary"
                      }`}
                      style={{ transitionDelay: `${200 + index * 22}ms` }}
                    />
                  );
                })}
              </div>
              <div className="shrink-0 text-right">
                <p className="text-3xl font-black tracking-tight text-ink" data-count="31">31</p>
                <p className="mono text-[0.6rem] uppercase tracking-[0.12em] text-muted">Employees in group</p>
              </div>
            </div>
          </ProductFrame>
        </InView>

        <div className="surface p-7 md:p-9">
          <h3 className="text-xl font-extrabold text-ink">Dynamic groups can be used to target</h3>
          <ul className="mt-6 grid gap-3">
            {DYNAMIC_GROUP_USES.map((use, index) => (
              <li
                key={use}
                className="group flex items-center gap-4 rounded-2xl border border-line bg-page px-4 py-3.5 transition-all duration-500 hover:border-primary/30 hover:bg-white hover:shadow-[var(--shadow-sm)]"
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-white text-primary shadow-[var(--shadow-sm)] transition-all duration-500 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:bg-primary group-hover:text-white">
                  <Icon name={USE_ICONS[index]} className="h-5 w-5" />
                </span>
                <span className="flex-1 text-base font-bold text-ink">{use}</span>
                <Icon name="arrow" className="h-4 w-4 -translate-x-1 text-muted opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:text-primary group-hover:opacity-100" />
              </li>
            ))}
          </ul>
        </div>
      </div>

      <FeatureGrid items={DYNAMIC_GROUP_ITEMS} cols="3" />
      <p className="mt-8 max-w-3xl text-[0.95rem] leading-relaxed text-muted">
        This provides a reusable way to organize employee populations around
        business and payroll requirements.
      </p>
    </Section>
  );
}
