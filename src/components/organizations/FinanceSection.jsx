import InView from "@/components/motion/InView";
import CapabilityList from "@/components/organizations/CapabilityList";
import Outcome from "@/components/organizations/Outcome";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { FINANCE_CAPABILITIES } from "@/content/organizations";

const ICONS = ["layers", "chart", "users", "settings", "file", "sparkle", "flow"];

const LEDGER = [
  ["5000", "Payroll expense", 0],
  ["5100", "Salaries and wages", 1],
  ["5200", "Employer contributions", 1],
  ["5300", "Benefits", 1],
  ["2100", "Payroll liabilities", 0],
];

const SEGMENTS = ["Cost centre", "Department", "Region"];

function LedgerMock() {
  return (
    <InView
      threshold={0.3}
      data-reveal="scale"
      className="relative rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-2"
    >
      <div className="flex items-center justify-between px-5 py-4">
        <div>
          <p className="mono text-[0.62rem] uppercase tracking-[0.14em] text-white/45">General ledger</p>
          <p className="text-lg font-extrabold text-white">Account tree</p>
        </div>
        <span className="rounded-full bg-secondary/15 px-3 py-1 text-xs font-bold text-[#c45bc2]">Mapped</span>
      </div>

      <ul className="grid gap-1 rounded-[1.35rem] bg-night/60 p-2.5">
        {LEDGER.map(([code, name, depth], index) => (
          <li
            key={code}
            className="flex translate-x-3 items-center gap-3 rounded-xl px-3 py-2.5 opacity-0 transition-all duration-700 ease-[var(--ease-out)] hover:bg-white/[0.05] group-data-[inview=true]/inview:translate-x-0 group-data-[inview=true]/inview:opacity-100"
            style={{ paddingLeft: `${0.75 + depth * 1.4}rem`, transitionDelay: `${200 + index * 110}ms` }}
          >
            {depth ? <span className="h-px w-3 bg-white/25" /> : <Icon name="layers" className="h-4 w-4 text-[#c45bc2]" />}
            <span className="mono text-xs text-white/45">{code}</span>
            <span className="flex-1 text-sm font-bold text-white/85">{name}</span>
            <span className="mono text-[0.62rem] text-white/35">{depth ? "Line" : "Group"}</span>
          </li>
        ))}
      </ul>

      <div className="grid gap-2 p-2.5 sm:grid-cols-[1fr_auto]">
        <div className="flex flex-wrap gap-1.5">
          {SEGMENTS.map((segment) => (
            <span
              key={segment}
              className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1.5 text-xs font-bold text-white/75"
            >
              {segment}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-2 rounded-full bg-primary/20 px-3 py-1.5 text-xs font-bold text-[#c45bc2]">
          <Icon name="chart" className="h-3.5 w-3.5" />
          <span data-count="12" className="mono">12</span> KPIs
        </div>
      </div>
    </InView>
  );
}

export default function FinanceSection() {
  return (
    <Section
      tone="dark"
      wide
      eyebrow="Finance and accounting"
      title="Connect payroll information with your financial structures."
      lead="Payroll is an important part of financial management. Finance teams need to understand how payroll costs are organized and how payroll information relates to their accounting and reporting structures."
      aside={
        <p className="flex items-start gap-3 rounded-[1.35rem] border border-white/10 bg-white/[0.04] p-5 text-base font-semibold leading-relaxed text-white">
          <Icon name="settings" className="mt-0.5 h-5 w-5 shrink-0 text-[#c45bc2]" />
          PaytoRoll provides configuration for organizing these financial outputs.
        </p>
      }
    >
      <div className="mt-14 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <LedgerMock />
        </div>
        <CapabilityList items={FINANCE_CAPABILITIES} icons={ICONS} />
      </div>
      <Outcome>
        Organize payroll accounting, management reporting and employee payslip
        structures within the same platform.
      </Outcome>
    </Section>
  );
}
