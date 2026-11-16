import CycleBoard from "@/components/payroll-cycle/CycleBoard";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { OVERVIEW_ITEMS } from "@/content/payroll-cycle";

const ICONS = ["clock", "calendar", "layers", "chart", "file"];

export default function OverviewSection() {
  return (
    <Section
      tone="white"
      wide
      title="Keep every payroll period organized."
      aside={
        <p className="text-base leading-relaxed text-muted">
          Payroll teams need to know which cycles are approaching, what is in
          progress and which periods have been completed. The PaytoRoll
          payroll-cycle experience is designed to provide an overview of payroll
          activity across pay groups and periods.
        </p>
      }
    >
      <div className="mt-14 grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <div data-reveal="scale" className="lg:sticky lg:top-28">
          <CycleBoard />
        </div>

        <div>
          <ol data-stagger className="grid gap-3">
            {OVERVIEW_ITEMS.map((item, index) => (
              <li key={item.title} className="card-soft group flex gap-5 p-5 transition-colors duration-500 hover:bg-white md:p-6">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[linear-gradient(135deg,var(--primary-soft),var(--secondary-soft))] text-primary transition-all duration-500 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                  <Icon name={ICONS[index]} className="h-5 w-5" />
                </span>
                <div>
                  <div className="flex items-baseline gap-3">
                    <span className="mono text-xs text-muted/60">{String(index + 1).padStart(2, "0")}</span>
                    <h3 className="text-lg font-extrabold text-ink">{item.title}</h3>
                  </div>
                  <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted">{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-6 flex items-start gap-3 rounded-[1.25rem] border border-dashed border-line p-5 text-[0.95rem] leading-relaxed text-muted">
            <Icon name="sparkle" className="mt-0.5 h-5 w-5 shrink-0 text-secondary-dark" />
            This gives payroll teams a way to understand the status of their
            payroll work before opening an individual cycle.
          </p>
        </div>
      </div>
    </Section>
  );
}
