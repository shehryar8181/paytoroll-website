import ProductFrame from "@/components/product/ProductFrame";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { VISIBILITY_ITEMS } from "@/content/workflows";

const IN_FLIGHT = [
  ["Salary change", "Department head", 66, "bg-primary"],
  ["Leave request", "Reporting manager", 33, "bg-secondary"],
  ["Expense claim", "Finance", 85, "bg-violet"],
];

const AUDIT = [
  ["09:14", "Request submitted", "System"],
  ["10:02", "Approved", "Reporting manager"],
  ["11:30", "Delegated", "Secretary on behalf of HR"],
];

const ITEM_ICONS = ["users", "chart", "file", "sparkle"];

export default function VisibilitySection() {
  return (
    <Section
      tone="dark"
      wide
      eyebrow="Workflow visibility"
      title="Keep work moving and maintain visibility of decisions."
      lead="Approval processes need to remain manageable when responsibilities change or an approver is unavailable. PaytoRoll’s workflow model includes supporting features for delegation, monitoring and recorded activity."
    >
      <div className="mt-14 grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <div className="lg:sticky lg:top-28">
          <ProductFrame title="Workflows · Monitor & audit">
            <div className="flex items-center justify-between">
              <p className="text-sm font-extrabold text-ink">In progress</p>
              <span className="mono flex items-center gap-1.5 rounded-full bg-success/12 px-2.5 py-1 text-[0.6rem] font-semibold text-success">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-success" />
                Live
              </span>
            </div>
            <div className="mt-3 grid gap-2">
              {IN_FLIGHT.map(([name, owner, progress, tone]) => (
                <div key={name} className="rounded-xl border border-line bg-white px-3.5 py-3 transition-colors duration-300 hover:border-primary/30">
                  <div className="flex items-center justify-between gap-3 text-[0.78rem]">
                    <span className="font-extrabold text-ink">{name}</span>
                    <span className="mono text-[0.6rem] text-muted">{owner}</span>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-ink/5">
                    <div data-grow="x" className={`h-full origin-left rounded-full ${tone}`} style={{ width: `${progress}%` }} />
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-5 text-sm font-extrabold text-ink">Audit trail</p>
            <ol className="relative mt-3 grid gap-3 pl-5">
              <span aria-hidden className="absolute bottom-2 left-[0.3rem] top-2 w-px bg-line" />
              {AUDIT.map(([time, action, actor], index) => (
                <li key={time} className="relative flex items-baseline gap-3 text-[0.74rem]">
                  <span
                    aria-hidden
                    className={`absolute -left-5 top-1 h-2.5 w-2.5 rounded-full ring-4 ring-white ${index === AUDIT.length - 1 ? "bg-primary" : "bg-secondary"}`}
                  />
                  <span className="mono w-10 shrink-0 text-muted">{time}</span>
                  <span className="font-extrabold text-ink">{action}</span>
                  <span className="truncate text-muted">{actor}</span>
                </li>
              ))}
            </ol>
          </ProductFrame>
        </div>

        <div>
          <div className="grid gap-3 sm:grid-cols-2">
            {VISIBILITY_ITEMS.map((item, index) => (
              <article key={item.title} className="surface group p-6">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/[0.08] text-[#6fe3dd] transition-all duration-500 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                  <Icon name={ITEM_ICONS[index]} className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-lg font-extrabold text-ink">{item.title}</h3>
                <p className="mt-2 text-[0.93rem] leading-relaxed text-muted">{item.body}</p>
              </article>
            ))}
          </div>
          <p className="mt-8 text-[0.95rem] leading-relaxed text-muted">
            These features are designed to help organizations understand what is in
            flight, who is responsible and what has happened.
          </p>
        </div>
      </div>
    </Section>
  );
}
