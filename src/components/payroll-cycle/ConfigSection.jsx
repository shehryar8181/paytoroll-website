import InView from "@/components/motion/InView";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import FeatureGrid from "@/components/payroll-cycle/FeatureGrid";
import { CONFIG_ITEMS } from "@/content/payroll-cycle";

const ICONS = ["settings", "calendar", "file", "globe", "card", "coins"];

const TOGGLES = [
  ["Multiple cost centres", true],
  ["Process current-month leavers", true],
  ["Allow negative net pay", false],
  ["Monthly gross-up", true],
];

const PRORATION = ["Calendar days", "Working days", "Actual days", "30/360"];

export default function ConfigSection() {
  return (
    <Section
      tone="white"
      wide
      eyebrow="Payroll configuration"
      title="Set the rules that shape each payroll run."
      aside={
        <p className="text-base leading-relaxed text-muted">
          Payroll operations need configuration that reflects the organization’s
          compensation structures, pay policies and processing requirements.
          PaytoRoll’s payroll configuration design includes several settings for
          establishing how a payroll run behaves.
        </p>
      }
    >
      <div className="grid items-start gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
        <div>
          <FeatureGrid
            items={CONFIG_ITEMS.map((item, index) => ({ ...item, icon: ICONS[index] }))}
            cols="2"
            surface={false}
          />
          <p className="mt-6 max-w-3xl text-[0.95rem] leading-relaxed text-muted">
            These settings provide the configuration model for organizing payroll
            processing around each business and pay group.
          </p>
        </div>

        <InView threshold={0.3} data-reveal="scale" className="lg:sticky lg:top-28 lg:mt-12">
          <div className="shot-frame p-2">
            <div className="flex items-center justify-between px-4 py-3">
              <div>
                <p className="mono text-[0.6rem] uppercase tracking-[0.14em] text-muted">Pay group · UK Salaried</p>
                <p className="text-base font-extrabold text-ink">Payroll settings</p>
              </div>
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary/10 text-primary">
                <Icon name="settings" className="h-4 w-4" />
              </span>
            </div>
            <ul className="grid gap-1 rounded-[1rem] bg-page p-2">
              {TOGGLES.map(([label, on], index) => (
                <li
                  key={label}
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors duration-300 hover:bg-white"
                >
                  <span className="flex-1 text-[0.8rem] font-bold text-ink">{label}</span>
                  <span
                    className={`relative h-5 w-9 rounded-full bg-ink/10 transition-colors duration-500 ${
                      on ? "group-data-[inview=true]/inview:bg-secondary" : ""
                    }`}
                    style={{ transitionDelay: `${300 + index * 140}ms` }}
                  >
                    <span
                      className={`absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform duration-500 ease-[var(--ease-spring)] ${
                        on ? "group-data-[inview=true]/inview:translate-x-4" : ""
                      }`}
                      style={{ transitionDelay: `${300 + index * 140}ms` }}
                    />
                  </span>
                </li>
              ))}
            </ul>
            <div className="px-3 pb-3 pt-4">
              <p className="mono text-[0.6rem] uppercase tracking-[0.14em] text-muted">Default proration</p>
              <div className="mt-2 grid grid-cols-2 gap-1.5">
                {PRORATION.map((option, index) => (
                  <span
                    key={option}
                    className={`rounded-xl border px-3 py-2 text-center text-[0.72rem] font-extrabold transition-all duration-500 ${
                      index === 1
                        ? "border-line bg-white text-muted group-data-[inview=true]/inview:border-primary group-data-[inview=true]/inview:bg-primary group-data-[inview=true]/inview:text-white"
                        : "border-line bg-white text-muted"
                    }`}
                    style={index === 1 ? { transitionDelay: "1000ms" } : undefined}
                  >
                    {option}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </InView>
      </div>
    </Section>
  );
}
