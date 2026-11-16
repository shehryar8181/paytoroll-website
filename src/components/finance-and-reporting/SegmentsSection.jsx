import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import SegmentChart from "@/components/finance-and-reporting/SegmentChart";
import { SEGMENT_ITEMS } from "@/content/finance-and-reporting";

const ITEM_ICONS = ["coins", "building", "globe", "link"];

export default function SegmentsSection() {
  return (
    <Section
      tone="white"
      wide
      eyebrow="Financial reporting dimensions"
      title="Organize payroll information around the way your business is structured."
      lead="Organizations often need to review payroll information by different business dimensions rather than treating the entire organization as one group. PaytoRoll’s reporting segments provide configurable dimensions for organizing this information."
    >
      <div className="mt-14 grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <div className="lg:sticky lg:top-28">
          <SegmentChart />
        </div>

        <div>
          <div className="grid gap-3">
            {SEGMENT_ITEMS.map((item, index) => {
              const relation = index === SEGMENT_ITEMS.length - 1;
              return (
                <article
                  key={item.title}
                  className={`surface group flex gap-5 p-5 md:p-6 ${relation ? "!bg-[linear-gradient(135deg,#fbf3fb,#f2fbfa)]" : "!bg-page"}`}
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white text-primary shadow-[var(--shadow-sm)] transition-all duration-500 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                    <Icon name={ITEM_ICONS[index]} className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-lg font-extrabold text-ink">{item.title}</h3>
                    <p className="mt-1.5 text-[0.93rem] leading-relaxed text-muted">{item.body}</p>
                    {relation ? (
                      <div aria-hidden className="mt-4 flex flex-wrap items-center gap-2">
                        <span className="mono rounded-lg border border-line bg-white px-2.5 py-1 text-[0.62rem] text-ink">Segment · Region</span>
                        <span className="mono rounded-lg border border-line bg-white px-2.5 py-1 text-[0.62rem] text-muted">3P · RG-01</span>
                        <Icon name="link" className="h-3.5 w-3.5 text-primary" />
                        <span className="mono rounded-lg border border-primary/30 bg-primary/[0.06] px-2.5 py-1 text-[0.62rem] text-primary">Cost centre</span>
                      </div>
                    ) : null}
                  </div>
                </article>
              );
            })}
          </div>
          <p className="mt-8 text-[0.95rem] leading-relaxed text-muted">
            This gives organizations a structured way to represent the dimensions
            used in their financial and management reporting.
          </p>
        </div>
      </div>
    </Section>
  );
}
