import InView from "@/components/motion/InView";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { AUDIT_ITEMS } from "@/content/security";

const ITEM_ICONS = ["clock", "layers", "globe"];

const EVENTS = [
  ["Compensation", "Basic salary updated", "09:42", "bg-primary"],
  ["People", "Job title changed", "09:15", "bg-secondary"],
  ["Payroll", "Pay group assigned", "Yesterday", "bg-violet"],
];

function AuditMock() {
  return (
    <InView threshold={0.3} aria-hidden data-reveal="scale" className="surface overflow-hidden p-2">
      <div className="flex items-center justify-between gap-3 px-4 py-3.5">
        <div>
          <p className="mono text-[0.6rem] uppercase tracking-[0.14em] text-muted">Audit log</p>
          <p className="text-base font-extrabold text-ink">Recorded events</p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-ink/[0.06] px-3 py-1 text-xs font-bold text-muted">
          <Icon name="lock" className="h-3.5 w-3.5" />
          Read-only
        </span>
      </div>

      <div className="rounded-[1.1rem] bg-page p-3">
        <ul className="grid gap-1.5">
          {EVENTS.map(([module, label, time, dot], index) => (
            <li
              key={label}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 ${
                index === 0 ? "bg-white shadow-[var(--shadow-sm)] ring-1 ring-primary/20" : ""
              }`}
            >
              <span className={`h-2 w-2 shrink-0 rounded-full ${dot}`} />
              <span className="mono w-24 shrink-0 text-[0.62rem] uppercase tracking-[0.1em] text-muted">{module}</span>
              <span className="flex-1 truncate text-sm font-bold text-ink">{label}</span>
              <span className="mono text-[0.62rem] text-muted">{time}</span>
            </li>
          ))}
        </ul>

        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          <div className="rounded-xl border border-error/20 bg-error/[0.05] p-3.5">
            <p className="mono text-[0.58rem] uppercase tracking-[0.14em] text-error">Before</p>
            <p className="mono mt-1.5 text-sm font-semibold text-ink/60 line-through decoration-error/50">
              12,400.00
            </p>
          </div>
          <div className="rounded-xl border border-success/25 bg-success/[0.07] p-3.5">
            <p className="mono text-[0.58rem] uppercase tracking-[0.14em] text-[#0b8a62]">After</p>
            <p className="mono mt-1.5 text-sm font-semibold text-ink">
              <span className="inline-block origin-left transition-all delay-500 duration-700 ease-[var(--ease-spring)] [clip-path:inset(0_100%_0_0)] group-data-[inview=true]/inview:[clip-path:inset(0_0_0_0)]">
                13,250.00
              </span>
            </p>
          </div>
        </div>
      </div>
    </InView>
  );
}

export default function AuditSection() {
  return (
    <Section
      wide
      eyebrow="Change history"
      title="Maintain visibility into recorded changes."
      lead="When employee and payroll information changes, organizations may need to understand what was changed and how the information looked before and after the event. PaytoRoll includes a read-only audit log across modules."
    >
      <div className="mt-14 grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <AuditMock />
        <div>
          <div className="grid gap-3">
            {AUDIT_ITEMS.map((item, index) => (
              <article key={item.title} className="surface group flex gap-4 p-5 md:p-6">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[linear-gradient(135deg,var(--primary-soft),var(--secondary-soft))] text-primary transition-all duration-500 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                  <Icon name={ITEM_ICONS[index]} className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-lg font-extrabold text-ink">{item.title}</h3>
                  <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted">{item.body}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-6 flex items-start gap-3 text-[0.95rem] leading-relaxed text-muted">
            <Icon name="shield" className="mt-0.5 h-5 w-5 shrink-0 text-secondary-dark" />
            This gives authorized users a way to review recorded activity rather
            than relying only on the current value of a record.
          </p>
        </div>
      </div>
    </Section>
  );
}
