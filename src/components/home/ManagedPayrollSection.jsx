import MeetPair from "@/components/motion/MeetPair";
import ButtonLink from "@/components/ui/ButtonLink";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { MANAGED_OURS, MANAGED_YOURS } from "@/content/home";

function Items({ items, tone }) {
  return (
    <ul className="mt-8 grid">
      {items.map((item, index) => (
        <li
          key={item}
          className="group flex items-baseline gap-5 border-t border-current/10 py-3.5 text-[0.98rem] leading-snug"
        >
          <span className={`mono text-[0.62rem] tabular-nums ${tone}`}>{String(index + 1).padStart(2, "0")}</span>
          <span className="opacity-80 transition-opacity duration-300 group-hover:opacity-100">{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function ManagedPayrollSection() {
  return (
    <Section
      wide
      eyebrow="Managed payroll"
      title="We manage the processing. You retain control."
      className="overflow-x-clip pt-15 md:pt-[6vw]"
      aside={
        <p className="section-lead mt-0 lg:max-w-none">
          Outsourcing payroll does not mean giving up control of important
          business decisions. Our payroll team takes ownership of the processing
          work while your organization retains its approval responsibilities.
        </p>
      }
    >
      <MeetPair className="relative mt-14 grid gap-4 lg:grid-cols-2 lg:gap-0">
        <div
          aria-hidden
          className="absolute left-1/2 top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 lg:block"
        >
          <span
            data-meet="link"
            className="relative grid h-[4.5rem] w-[4.5rem] place-items-center rounded-full border-[5px] border-page bg-[image:var(--grad-brand)] text-white shadow-[var(--shadow-md)]"
          >
            <span className="absolute inset-0 animate-ping rounded-full bg-primary/20 [animation-duration:2.6s]" />
            <Icon name="link" className="h-6 w-6" />
          </span>
        </div>

        {/* PaytoRoll's side */}
        <div
          data-meet="left"
          className="relative overflow-hidden rounded-[2rem] bg-secondary-soft p-7 text-ink md:p-10 lg:rounded-r-[0.75rem] lg:pr-16"
        >
          <span
            aria-hidden
            className="text-outline pointer-events-none absolute -right-4 -top-10 select-none font-serif text-[15rem] italic leading-none [--outline:color-mix(in_srgb,var(--secondary-dark)_30%,transparent)]"
          >
            We
          </span>
          <div className="relative">
            <p className="mono text-[0.66rem] uppercase tracking-[0.16em] text-secondary-dark">Processing</p>
            <h3 className="mt-3 text-[1.9rem] font-medium leading-[1.05] tracking-[-0.04em]">
              PaytoRoll’s team <span className="title-accent !text-secondary-dark">handles</span>
            </h3>

            <Items items={MANAGED_OURS} tone="text-secondary-dark" />
          </div>
        </div>

        {/* The customer's side */}
        <div
          data-meet="right"
          className="relative overflow-hidden rounded-[2rem] bg-grad-deep p-7 text-white md:p-10 lg:rounded-l-[0.75rem] lg:pl-16"
        >
          <span
            aria-hidden
            className="text-outline pointer-events-none absolute -right-2 -top-10 select-none font-serif text-[15rem] italic leading-none [--outline:rgba(255,255,255,0.28)]"
          >
            You
          </span>
          <div className="relative">
            <p className="mono text-[0.66rem] uppercase tracking-[0.16em] text-[#e9a3e7]">Control</p>
            <h3 className="mt-3 text-[1.9rem] font-medium leading-[1.05] tracking-[-0.04em] !text-white">
              Your organization <span className="title-accent !text-[#e9a3e7]">retains</span>
            </h3>

            <Items items={MANAGED_YOURS} tone="text-[#e9a3e7]" />
          </div>
        </div>
      </MeetPair>

      <div className="mt-6 flex flex-col items-start justify-between gap-6 rounded-[1.75rem] bg-white p-6 ring-1 ring-line md:flex-row md:items-center md:px-8">
        <p className="flex max-w-3xl items-start gap-3 text-[0.95rem] leading-relaxed text-muted">
          <Icon name="globe" className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
          An optional in-country tax partner can also participate in local tax and
          filing activities where the operating arrangement requires it.
        </p>
        <ButtonLink href="/solutions/managed-payroll" className="shrink-0">
          Learn about managed payroll services
        </ButtonLink>
      </div>
    </Section>
  );
}
