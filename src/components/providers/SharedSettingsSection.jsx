import InView from "@/components/motion/InView";
import Outcome from "@/components/organizations/Outcome";
import BulletList from "@/components/ui/BulletList";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { SHARED_SETTINGS, TAX_REGIME_ITEMS } from "@/content/providers";

const RATES = [
  ["USD", "1.0000", 62],
  ["EUR", "0.9214", 48],
  ["GBP", "0.7891", 74],
];

const HOLIDAYS = [3, 11, 12, 24];

const FORMATS = [
  ["Phone number", "+00 ••• ••• ••••"],
  ["National ID", "•••-••••-•••••••-•"],
];

function FxMock() {
  return (
    <ul aria-hidden className="mt-6 grid gap-1.5">
      {RATES.map(([code, rate, width], index) => (
        <li key={code} className="flex items-center gap-3 rounded-xl bg-page px-3 py-2">
          <span className="mono w-9 text-xs font-semibold text-ink">{code}</span>
          <span className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-white">
            <span
              className="absolute inset-y-0 left-0 origin-left animate-[bar-grow-x_1.4s_var(--ease-out)_both] rounded-full bg-[image:var(--grad-brand)]"
              style={{ width: `${width}%`, animationDelay: `${index * 140}ms` }}
            />
          </span>
          <span className="mono text-[0.68rem] text-muted">{rate}</span>
        </li>
      ))}
    </ul>
  );
}

function HolidayMock() {
  return (
    <div aria-hidden className="mt-6 grid grid-cols-7 gap-1 rounded-xl bg-page p-2">
      {Array.from({ length: 28 }, (_, index) => index + 1).map((day) => (
        <span
          key={day}
          className={`mono grid aspect-square place-items-center rounded-md text-[0.58rem] transition-colors ${
            HOLIDAYS.includes(day) ? "bg-secondary font-bold text-white" : "bg-white text-muted hover:bg-primary/10"
          }`}
        >
          {day}
        </span>
      ))}
    </div>
  );
}

function FormatMock() {
  return (
    <div aria-hidden className="mt-6 grid gap-2">
      {FORMATS.map(([label, mask]) => (
        <div key={label} className="rounded-xl border border-line bg-white px-3 py-2 focus-within:border-primary">
          <p className="mono text-[0.58rem] uppercase tracking-[0.12em] text-muted">{label}</p>
          <p className="mono mt-0.5 text-sm text-ink">
            {mask}
            <span className="ml-0.5 inline-block h-3.5 w-px translate-y-0.5 animate-pulse bg-primary" />
          </p>
        </div>
      ))}
      <span className="flex items-center gap-1.5 text-[0.68rem] font-bold text-secondary-dark">
        <Icon name="arrow" className="h-3 w-3 rotate-90" />
        Inherited by client organizations
      </span>
    </div>
  );
}

const MOCKS = [<FxMock key="fx" />, <HolidayMock key="holidays" />, <FormatMock key="formats" />];
const ICONS = ["coins", "calendar", "settings"];

export default function SharedSettingsSection() {
  return (
    <Section
      tone="tint"
      wide
      eyebrow="Centralized configuration"
      title="Establish shared structures for your payroll operations."
      lead="Payroll providers work with different organizations and jurisdictional requirements. PaytoRoll provides a provider-level configuration model for maintaining shared information and structures."
    >
      <div className="surface mt-14 grid gap-10 overflow-hidden p-7 md:p-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[image:var(--grad-brand)] text-white">
            <Icon name="globe" />
          </span>
          <h3 className="mt-6 text-2xl font-extrabold text-ink">Tax-regime structures</h3>
          <p className="mt-2 text-base text-muted">
            Maintain configurable country tax-regime structures containing:
          </p>
          <div className="mt-6">
            <BulletList items={TAX_REGIME_ITEMS} tone="primary" columns={2} />
          </div>
          <p className="mt-7 flex items-start gap-2.5 text-[0.95rem] leading-relaxed text-muted">
            <Icon name="shield" className="mt-0.5 h-5 w-5 shrink-0 text-secondary-dark" />
            These structures provide a foundation for configuring payroll around
            different jurisdictional requirements. Actual statutory readiness and
            service availability must be confirmed for each jurisdiction.
          </p>
        </div>

        <InView threshold={0.3} aria-hidden className="relative rounded-[1.5rem] bg-ink p-2">
          <div className="flex items-center justify-between px-4 py-3">
            <p className="mono text-[0.6rem] uppercase tracking-[0.14em] text-white/50">Provider configuration</p>
            <span className="rounded-full bg-secondary/20 px-2.5 py-0.5 text-[0.66rem] font-bold text-[#6fe3dd]">Shared</span>
          </div>
          <div className="grid gap-1.5 rounded-[1.1rem] bg-night/70 p-2">
            {["Regime A", "Regime B", "Regime C"].map((regime, index) => (
              <div key={regime} className="rounded-xl bg-white/[0.04] p-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-white/85">{regime}</span>
                  <span className="mono text-[0.6rem] text-white/40">{6 - index} / 6</span>
                </div>
                <div className="mt-2 grid grid-cols-6 gap-1">
                  {Array.from({ length: 6 }, (_, cell) => (
                    <span
                      key={cell}
                      className={`h-1.5 rounded-full bg-white/10 transition-colors duration-500 ${
                        cell < 6 - index ? "group-data-[inview=true]/inview:bg-secondary" : ""
                      }`}
                      style={{ transitionDelay: `${300 + index * 250 + cell * 80}ms` }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </InView>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {SHARED_SETTINGS.map((item, index) => (
          <article key={item.title} className="surface group flex flex-col p-6 md:p-7">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-[linear-gradient(135deg,var(--primary-soft),var(--secondary-soft))] text-primary transition-all duration-500 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
              <Icon name={ICONS[index]} className="h-5 w-5" />
            </span>
            <h3 className="mt-5 text-lg font-extrabold text-ink">{item.title}</h3>
            <p className="mt-2 flex-1 text-[0.93rem] leading-relaxed text-muted">{item.body}</p>
            {MOCKS[index]}
          </article>
        ))}
      </div>

      <Outcome>
        Maintain shared provider-level structures instead of approaching every
        client setup as an entirely separate configuration exercise.
      </Outcome>
    </Section>
  );
}
