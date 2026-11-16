import InView from "@/components/motion/InView";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import FeatureGrid from "@/components/finance-and-reporting/FeatureGrid";
import {
  ACCOUNT_NODE_FIELDS,
  ACCOUNTING_ITEMS,
} from "@/content/finance-and-reporting";

const TREE = [
  ["5000", "Payroll expenses", 0],
  ["5100", "Salaries and wages", 1],
  ["5110", "Basic pay", 2, true],
  ["5120", "Overtime", 2],
  ["5200", "Employer contributions", 1],
  ["5210", "Pension", 2],
  ["2100", "Payroll liabilities", 0],
];

const NODE_VALUES = ["5110", "Basic pay", "Profit and loss", "5100 · Salaries and wages", "01"];

export default function AccountingSection() {
  return (
    <Section
      wide
      eyebrow="General-ledger configuration"
      title="Organize how payroll results relate to your accounts."
      lead="Payroll costs need to be represented within the organization’s accounting structure. PaytoRoll provides an accounting structure that organizes general-ledger information in a hierarchical tree."
    >
      <InView threshold={0.3} className="mt-14 grid items-stretch gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <div aria-hidden className="surface overflow-hidden p-6 md:p-7">
          <div className="flex items-center justify-between">
            <p className="mono text-[0.62rem] uppercase tracking-[0.14em] text-muted">Accounting structure</p>
            <span className="mono rounded-full bg-page px-2.5 py-1 text-[0.6rem] text-muted">7 nodes</span>
          </div>
          <ul className="mt-4 grid gap-1">
            {TREE.map(([code, name, depth, selected], index) => (
              <li
                key={code}
                className="relative -translate-x-3 opacity-0 transition-all duration-700 ease-[var(--ease-out)] group-data-[inview=true]/inview:translate-x-0 group-data-[inview=true]/inview:opacity-100"
                style={{ paddingLeft: `${depth * 1.6}rem`, transitionDelay: `${200 + index * 90}ms` }}
              >
                {depth > 0 ? (
                  <span
                    className="absolute top-0 h-1/2 w-3 rounded-bl-md border-b-2 border-l-2 border-line"
                    style={{ left: `${depth * 1.6 - 0.9}rem` }}
                  />
                ) : null}
                <span
                  className={`flex items-center gap-3 rounded-xl px-3 py-2 text-[0.85rem] transition-colors duration-300 ${
                    selected
                      ? "bg-primary/[0.07] ring-1 ring-primary/30"
                      : "hover:bg-page"
                  }`}
                >
                  <Icon
                    name={depth === 2 ? "file" : "layers"}
                    className={`h-4 w-4 shrink-0 ${depth === 0 ? "text-primary" : depth === 1 ? "text-violet" : "text-secondary-dark"}`}
                  />
                  <span className="mono text-[0.7rem] text-muted">{code}</span>
                  <span className={`font-bold ${selected ? "text-primary" : "text-ink"}`}>{name}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="surface p-6 md:p-7">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-white">
              <Icon name="settings" className="h-5 w-5" />
            </span>
            <h3 className="text-lg font-extrabold text-ink">Maintain nodes containing</h3>
          </div>
          <dl className="mt-5 grid gap-2">
            {ACCOUNT_NODE_FIELDS.map((field, index) => (
              <div
                key={field}
                className="flex items-center justify-between gap-4 rounded-xl border border-line bg-page px-4 py-3"
              >
                <dt className="text-[0.9rem] font-bold text-ink">{field}</dt>
                <dd aria-hidden className="mono m-0 truncate text-right text-[0.7rem] text-muted">
                  {NODE_VALUES[index]}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </InView>

      <FeatureGrid items={ACCOUNTING_ITEMS} cols="3" />
      <p className="mt-8 max-w-3xl text-[0.95rem] leading-relaxed text-muted">
        This provides a defined framework for organizing payroll accounting
        information in relation to the organization’s accounts.
      </p>
    </Section>
  );
}
