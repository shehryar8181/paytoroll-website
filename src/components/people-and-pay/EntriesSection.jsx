import PeriodEntries from "@/components/people-and-pay/PeriodEntries";
import Section from "@/components/ui/Section";
import { ENTRY_ITEMS } from "@/content/people-and-pay";

export default function EntriesSection() {
  return (
    <Section
      wide
      eyebrow="Period-by-period pay inputs"
      title="Organize the compensation information associated with each payroll period."
      lead="Employee pay can involve recurring information as well as amounts that change from one period to another. PaytoRoll’s designed compensation-entry experience is intended to organize these inputs by payroll period."
    >
      <div className="mt-14 grid items-start gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <div data-reveal="scale" className="lg:sticky lg:top-28">
          <PeriodEntries />
        </div>

        <div>
          <ol className="divide-y divide-line border-y border-line">
            {ENTRY_ITEMS.map((item, index) => (
              <li key={item.title} className="group grid grid-cols-[3rem_1fr] gap-4 py-6">
                <span className="mono text-2xl font-medium text-ink/20 transition-colors duration-500 group-hover:text-primary">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-lg font-extrabold text-ink transition-transform duration-500 ease-[var(--ease-out)] group-hover:translate-x-1">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted">{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-[0.95rem] leading-relaxed text-muted">
            This provides a structure for maintaining compensation information
            that changes over time and contributes to payroll preparation.
          </p>
        </div>
      </div>
    </Section>
  );
}
