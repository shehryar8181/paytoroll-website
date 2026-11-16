import Outcome from "@/components/organizations/Outcome";
import Icon from "@/components/ui/Icon";

const KPIS = [
  ["Clients", 24, "building"],
  ["Entities", 61, "layers"],
  ["Reports", 18, "chart"],
];

const BARS = [38, 54, 46, 70, 62, 84, 76, 92];

const ORG_STRUCTURES = ["Accounting structures", "Reporting segments", "Report definitions", "Payslip templates", "KPI configuration"];

function ReportingVisual() {
  return (
    <div aria-hidden className="relative pb-28">
      <div data-reveal="scale" className="shot-frame relative z-10 p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="mono text-[0.6rem] uppercase tracking-[0.14em] text-muted">Global Portal</p>
            <p className="text-base font-extrabold text-ink">Provider reporting</p>
          </div>
          <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">Provider level</span>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2">
          {KPIS.map(([label, value, icon]) => (
            <div key={label} className="rounded-2xl border border-line bg-page p-3">
              <Icon name={icon} className="h-4 w-4 text-primary" />
              <p className="mt-2 text-2xl font-black tracking-[-0.03em] text-ink">
                <span data-count={value}>{value}</span>
              </p>
              <p className="mono text-[0.58rem] uppercase tracking-[0.12em] text-muted">{label}</p>
            </div>
          ))}
        </div>
        <div className="mt-3 flex h-20 items-end gap-1.5 rounded-2xl border border-line bg-page p-3">
          {BARS.map((height, index) => (
            <span
              key={index}
              className="flex-1 origin-bottom animate-[bar-rise_1.2s_var(--ease-out)_both] rounded-t-md bg-[linear-gradient(to_top,var(--primary),#d55bd3)] opacity-80 last:bg-[linear-gradient(to_top,var(--secondary-dark),var(--secondary))]"
              style={{ height: `${height}%`, animationDelay: `${index * 70}ms` }}
            />
          ))}
        </div>
      </div>

      <div className="absolute inset-x-8 bottom-0 z-0 rounded-[1.25rem] border border-dashed border-line bg-white/60 p-4 pt-24 backdrop-blur md:inset-x-12">
        <p className="mono text-[0.6rem] uppercase tracking-[0.14em] text-secondary-dark">Organization level · separate</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {ORG_STRUCTURES.map((item) => (
            <span key={item} className="rounded-full border border-line bg-white px-2.5 py-1 text-[0.66rem] font-bold text-muted">
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ProviderReportingSection() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="container-wide grid items-center gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <div>
          <p className="eyebrow">Provider operations visibility</p>
          <h2 className="section-title mt-5">Maintain reporting structures across your provider operations.</h2>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-muted md:text-lg">
            <p>
              Provider-level reporting helps your team work with reporting
              definitions, artifacts and KPI information within the Global
              Portal.
            </p>
            <p>
              Maintain reporting definitions and organize the reporting
              information used across provider operations.
            </p>
            <p>
              This sits alongside the organization’s own accounting structures,
              reporting segments, report definitions, payslip templates and KPI
              configuration.
            </p>
          </div>
        </div>
        <ReportingVisual />
      </div>
      <div className="container-wide">
        <Outcome className="mt-14">
          Keep provider-level reporting separate from the individual client’s
          payroll and accounting configuration while working within one
          connected platform.
        </Outcome>
      </div>
    </section>
  );
}
