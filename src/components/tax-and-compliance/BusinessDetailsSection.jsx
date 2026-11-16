import InView from "@/components/motion/InView";
import ProductFrame from "@/components/product/ProductFrame";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";

const FIELDS = [
  ["Legal entity", "Northwind Holdings"],
  ["Employer tax reference", "TX · •••• 4821"],
  ["Office reference", "OFF · •••• 0457"],
  ["Regime-specific information", "Monthly filer"],
];

export default function BusinessDetailsSection() {
  return (
    <Section
      tone="white"
      wide
      eyebrow="Employer information"
      title="Capture the information required by the jurisdiction."
    >
      <div className="mt-12 grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <div className="space-y-4 text-base leading-relaxed text-muted md:text-lg">
          <p>
            Payroll rules may depend on information specific to the employer or
            legal entity.
          </p>
          <p>
            The business-details area of a tax regime provides a place for the
            facts the employer needs to supply, such as relevant tax references and
            other regime-specific information.
          </p>
          <p className="flex items-start gap-3 rounded-2xl border border-dashed border-primary/30 bg-primary/[0.04] p-5 text-[0.95rem] font-semibold text-ink">
            <Icon name="building" className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
            This information forms part of the business’s configuration for the
            selected jurisdiction.
          </p>
        </div>

        <InView threshold={0.4}>
          <ProductFrame title="Tax regime · Business details">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-extrabold text-ink">Employer information</p>
              <span className="mono rounded-full bg-page px-2.5 py-1 text-[0.62rem] text-muted">Step 1 of 5</span>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {FIELDS.map(([label, value], index) => (
                <div key={label} className={index === 3 ? "sm:col-span-2" : undefined}>
                  <p className="mono text-[0.6rem] uppercase tracking-[0.12em] text-muted">{label}</p>
                  <div className="mt-1.5 flex h-10 items-center rounded-xl border border-line bg-page px-3 transition-colors duration-500 group-data-[inview=true]/inview:border-primary/30 group-data-[inview=true]/inview:bg-white" style={{ transitionDelay: `${300 + index * 260}ms` }}>
                    <span
                      className="truncate text-sm font-bold text-ink transition-[clip-path] duration-700 ease-[var(--ease-out)] [clip-path:inset(0_100%_0_0)] group-data-[inview=true]/inview:[clip-path:inset(0_0_0_0)]"
                      style={{ transitionDelay: `${300 + index * 260}ms` }}
                    >
                      {value}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4">
              <span className="flex scale-75 items-center gap-2 rounded-full bg-success/12 px-3 py-1.5 text-xs font-bold text-success opacity-0 transition-all delay-[1500ms] duration-500 ease-[var(--ease-spring)] group-data-[inview=true]/inview:scale-100 group-data-[inview=true]/inview:opacity-100">
                <Icon name="check" className="h-3.5 w-3.5" strokeWidth={2.6} />
                Saved to configuration
              </span>
              <span className="rounded-full bg-primary px-4 py-2 text-xs font-extrabold text-white">Continue</span>
            </div>
          </ProductFrame>
        </InView>
      </div>
    </Section>
  );
}
