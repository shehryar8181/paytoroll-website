import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { PROVIDER_REPORTING } from "@/content/finance-and-reporting";

const PROVIDER_ICONS = ["file", "layers", "chart"];
const CLIENTS = ["Client organization A", "Client organization B", "Client organization C"];

export default function ProviderReportingSection() {
  return (
    <Section
      tone="dark"
      wide
      eyebrow="Global reporting"
      title="Keep provider reporting separate from individual client reporting."
    >
      <div className="mt-12 grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <div className="space-y-4 text-base leading-relaxed text-muted md:text-lg">
            <p>
              Payroll providers have reporting requirements beyond the individual
              organizations they manage.
            </p>
            <p className="flex items-center gap-3 font-semibold text-white">
              The Global Portal includes provider-level reporting structures for:
              <Icon name="arrow" className="hidden h-5 w-5 shrink-0 text-[#ef8bed] lg:block" />
            </p>
          </div>
        </div>

        <div data-draw-trigger className="relative">
          <div className="surface relative overflow-hidden p-6 md:p-7">
            <div aria-hidden className="orb -right-16 -top-16 h-48 w-48 bg-primary/30" />
            <div className="relative flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-primary text-white">
                <Icon name="globe" className="h-5 w-5" />
              </span>
              <div>
                <p className="mono text-[0.62rem] uppercase tracking-[0.14em] text-white/45">Provider context</p>
                <p className="text-lg font-extrabold text-white">Global Portal</p>
              </div>
            </div>
            <ul className="relative mt-5 grid gap-2 sm:grid-cols-3">
              {PROVIDER_REPORTING.map((item, index) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.05] px-3 py-3 text-sm font-bold text-white/85 transition-colors duration-300 hover:bg-white/[0.09]"
                >
                  <Icon name={PROVIDER_ICONS[index]} className="h-4 w-4 shrink-0 text-[#ef8bed]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div aria-hidden className="relative my-3 flex items-center gap-3 px-2">
            <span className="h-px flex-1 border-t border-dashed border-white/20" />
            <span className="mono rounded-full border border-white/15 px-3 py-1 text-[0.6rem] uppercase tracking-[0.14em] text-white/50">
              Distinct contexts
            </span>
            <span className="h-px flex-1 border-t border-dashed border-white/20" />
          </div>

          <div aria-hidden className="grid gap-3 sm:grid-cols-3">
            {CLIENTS.map((client) => (
              <div
                key={client}
                className="rounded-[1.25rem] border border-white/10 bg-white/[0.03] p-4 transition-all duration-500 hover:-translate-y-1 hover:border-secondary/40"
              >
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-secondary/15 text-[#6fe3dd]">
                  <Icon name="building" className="h-4 w-4" />
                </span>
                <p className="mt-3 text-[0.78rem] font-extrabold text-white/85">{client}</p>
                <div className="mt-3 flex h-8 items-end gap-1">
                  {[50, 80, 35, 65].map((height, index) => (
                    <span key={index} className="flex-1 rounded-t-sm bg-secondary/40" style={{ height: `${height}%` }} />
                  ))}
                </div>
                <p className="mono mt-2 text-[0.56rem] uppercase tracking-[0.12em] text-white/40">Own reporting</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-12 grid gap-4 md:grid-cols-2">
        <p className="text-base leading-relaxed text-muted md:text-lg">
          These provider-level reporting capabilities sit alongside the
          reporting configuration within each client organization.
        </p>
        <p className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-[0.95rem] font-semibold text-white">
          <Icon name="shield" className="mt-0.5 h-5 w-5 shrink-0 text-[#6fe3dd]" />
          This gives providers and client organizations distinct reporting
          contexts within the connected PaytoRoll environment.
        </p>
      </div>
    </Section>
  );
}
