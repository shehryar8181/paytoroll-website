import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { CERTIFICATE_ITEMS } from "@/content/tax-and-compliance";

function DocLines({ widths }) {
  return (
    <div className="grid gap-1.5">
      {widths.map((width, index) => (
        <span key={index} className="h-1.5 rounded-full bg-ink/8" style={{ width }} />
      ))}
    </div>
  );
}

const PREVIEWS = [
  {
    label: "Year-end certificate",
    tilt: "-rotate-3",
    body: (
      <>
        <div className="flex items-center justify-between">
          <DocLines widths={["5rem", "3.5rem"]} />
          <span className="relative grid h-11 w-11 place-items-center rounded-full bg-[image:var(--grad-brand)] text-white shadow-[0_10px_24px_-10px_rgba(163,26,161,0.8)]">
            <span className="absolute inset-1 rounded-full border border-dashed border-white/50" />
            <Icon name="check" className="h-4 w-4" strokeWidth={2.6} />
          </span>
        </div>
        <div className="mt-4">
          <DocLines widths={["100%", "86%", "92%", "60%"]} />
        </div>
        <div className="mono mt-4 flex justify-between text-[0.55rem] uppercase tracking-[0.1em] text-muted">
          <span>Period · FY</span>
          <span>Leaver · No</span>
        </div>
      </>
    ),
  },
  {
    label: "Employee declaration",
    tilt: "rotate-2",
    body: (
      <>
        <DocLines widths={["5.5rem", "3rem"]} />
        <div className="mt-4 grid gap-2">
          {[true, true, false].map((checked, index) => (
            <div key={index} className="flex items-center gap-2">
              <span
                className={`grid h-3.5 w-3.5 place-items-center rounded-[0.3rem] border ${
                  checked ? "border-secondary bg-secondary text-white" : "border-line bg-white"
                }`}
              >
                {checked ? <Icon name="check" className="h-2.5 w-2.5" strokeWidth={3} /> : null}
              </span>
              <span className="h-1.5 flex-1 rounded-full bg-ink/8" />
            </div>
          ))}
        </div>
        <svg viewBox="0 0 120 24" className="mt-4 h-6 w-24 text-primary" fill="none" aria-hidden>
          <path
            d="M2 16c8-10 14-12 16-6s-6 10-2 8 10-14 16-10 0 10 6 8 8-10 14-8 2 8 8 6 10-6 16-4 10 2 16 0"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </>
    ),
  },
  {
    label: "Employer declaration",
    tilt: "-rotate-2",
    body: (
      <>
        <div className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-secondary/15 text-secondary-dark">
            <Icon name="building" className="h-4 w-4" />
          </span>
          <DocLines widths={["5rem", "3rem"]} />
        </div>
        <div className="mt-4">
          <DocLines widths={["100%", "78%", "90%"]} />
        </div>
        <span className="mono mt-4 inline-flex -rotate-6 rounded-md border-2 border-primary/60 px-2 py-0.5 text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-primary">
          Employer
        </span>
      </>
    ),
  },
];

export default function CertificatesSection() {
  return (
    <Section
      tone="white"
      wide
      eyebrow="Payroll documentation"
      title="Organize employer and employee payroll documents."
      lead="Tax and payroll processes often require documents associated with particular employees, employers and reporting periods. PaytoRoll’s tax-regime model includes configuration for certificates and declarations."
    >
      <div className="mt-14 grid gap-4 md:grid-cols-3">
        {CERTIFICATE_ITEMS.map((item, index) => {
          const preview = PREVIEWS[index];
          return (
            <article key={item.title} className="surface group flex flex-col overflow-hidden !bg-page">
              <div
                aria-hidden
                className="bg-dots relative grid h-56 place-items-center overflow-hidden border-b border-line"
              >
                <div className="orb left-1/4 top-1/4 h-32 w-32 bg-primary/15 transition-transform duration-1000 group-hover:translate-x-8" />
                <div
                  className={`relative w-44 rounded-xl border border-line bg-white p-4 shadow-[var(--shadow-md)] transition-all duration-700 ease-[var(--ease-spring)] group-hover:-translate-y-2 group-hover:rotate-0 group-hover:shadow-[var(--shadow-lg)] ${preview.tilt}`}
                >
                  <p className="mono mb-3 text-[0.55rem] font-semibold uppercase tracking-[0.12em] text-primary">
                    {preview.label}
                  </p>
                  {preview.body}
                </div>
              </div>
              <div className="flex flex-1 flex-col p-6 md:p-7">
                <span className="mono text-xs text-muted/60">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 text-lg font-extrabold text-ink">{item.title}</h3>
                <p className="mt-2.5 text-[0.95rem] leading-relaxed text-muted">{item.body}</p>
              </div>
            </article>
          );
        })}
      </div>
      <p className="mt-10 max-w-3xl text-[0.95rem] leading-relaxed text-muted">
        These structures form part of the rulebook used by the organization’s
        payroll configuration.
      </p>
    </Section>
  );
}
