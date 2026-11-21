import InView from "@/components/motion/InView";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { WHAT_WE_MANAGE } from "@/content/managed-payroll";

const ICONS = ["upload", "coins", "shield", "file", "card", "calendar", "flow"];

const INPUTS = [
  ["HRIS changes", "Validated", "text-success bg-success/15"],
  ["Salary and allowances", "Validated", "text-success bg-success/15"],
  ["One-time payments", "Validated", "text-success bg-success/15"],
  ["Overtime", "Exception", "text-[#b7791f] bg-warning/15"],
];

function InputsMock() {
  return (
    <InView threshold={0.4} aria-hidden className="mt-8 rounded-[1.25rem] border border-line bg-page p-3">
      <div className="flex items-center justify-between px-2 pb-2.5 pt-1">
        <span className="mono text-[0.6rem] uppercase tracking-[0.14em] text-muted">Payroll inputs</span>
        <span className="mono text-[0.6rem] uppercase tracking-[0.14em] text-primary">Period 03</span>
      </div>
      <ul className="grid gap-1.5">
        {INPUTS.map(([label, status, tone], index) => (
          <li key={label} className="flex items-center gap-3 rounded-xl bg-white px-3 py-2.5">
            <Icon name="file" className="h-4 w-4 text-muted" />
            <span className="flex-1 text-sm font-bold text-ink">{label}</span>
            <span
              className={`scale-75 rounded-full px-2.5 py-0.5 text-[0.68rem] font-bold opacity-0 transition-all duration-500 ease-[var(--ease-spring)] group-data-[inview=true]/inview:scale-100 group-data-[inview=true]/inview:opacity-100 ${tone}`}
              style={{ transitionDelay: `${300 + index * 220}ms` }}
            >
              {status}
            </span>
          </li>
        ))}
      </ul>
    </InView>
  );
}

export default function WhatWeManageSection() {
  const [featured, ...rest] = WHAT_WE_MANAGE;

  return (
    <Section
      wide
      title="We take care of the work behind every payroll cycle."
      lead="PaytoRoll’s managed service covers the processing activities needed to take payroll from prepared inputs through reviewed outputs and statutory deliverables."
    >
      <div className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <article className="surface group flex flex-col p-7 md:col-span-2 md:p-9 xl:row-span-2">
          <div className="flex items-center justify-between gap-4">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[image:var(--grad-brand)] text-white transition-transform duration-500 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:scale-110">
              <Icon name={ICONS[0]} className="h-5 w-5" />
            </span>
            <span className="mono text-xs text-muted/60 transition-colors group-hover:text-primary">01</span>
          </div>
          <h3 className="mt-6 text-[clamp(1.5rem,2.4vw,2rem)] font-extrabold leading-tight tracking-[-0.025em] text-ink">
            {featured.title}
          </h3>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">{featured.body}</p>
          <InputsMock />
        </article>

        {rest.map((item, index) => (
          <article key={item.title} className="surface group flex flex-col p-6">
            <div className="flex items-center justify-between gap-4">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-[linear-gradient(135deg,var(--primary-soft),var(--secondary-soft))] text-primary transition-all duration-500 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                <Icon name={ICONS[index + 1]} className="h-5 w-5" />
              </span>
              <span className="mono text-xs text-muted/60 transition-colors group-hover:text-primary">
                {String(index + 2).padStart(2, "0")}
              </span>
            </div>
            <h3 className="mt-5 text-lg font-extrabold leading-snug text-ink">{item.title}</h3>
            <p className="mt-2 text-[0.93rem] leading-relaxed text-muted">{item.body}</p>
          </article>
        ))}

        <div
          data-reveal
          className="relative flex flex-col justify-between gap-6 overflow-hidden rounded-[1.35rem] bg-ink p-7 text-white md:col-span-2"
        >
          <div aria-hidden className="orb -right-10 -top-16 h-48 w-48 bg-primary/50" />
          <div aria-hidden className="orb -bottom-20 left-10 h-40 w-40 bg-secondary/30" />
          <span className="mono relative inline-flex items-center gap-2 text-[0.66rem] uppercase tracking-[0.14em] text-[#c45bc2]">
            <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
            The result
          </span>
          <p className="relative text-xl font-bold leading-snug md:text-2xl">
            Your payroll processing is handled by an assigned specialist team,
            with customer approvals and responsibilities kept separate.
          </p>
        </div>
      </div>
    </Section>
  );
}
