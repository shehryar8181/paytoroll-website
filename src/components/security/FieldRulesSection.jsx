import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import FeatureGrid from "@/components/security/FeatureGrid";
import { FIELD_RULE_ITEMS, FIELD_TYPES } from "@/content/security";

const RULE_ICONS = ["layers", "check", "settings", "file", "globe", "building"];
const TYPE_GLYPHS = ["Aa", "12", "0.00", "@", "+", "31", "≡", "##", "↑"];

function FieldMock() {
  return (
    <div aria-hidden className="relative rounded-[1.35rem] border border-line bg-white p-4 shadow-[var(--shadow-md)] md:p-5">
      <div className="flex items-center justify-between">
        <span className="mono text-[0.6rem] uppercase tracking-[0.14em] text-muted">Field rules · Preview</span>
        <span className="mono rounded-full bg-secondary/15 px-2 py-0.5 text-[0.58rem] font-semibold text-secondary-dark">AE</span>
      </div>
      <div className="mt-4 grid gap-2.5">
        <div className="rounded-xl border border-line px-3.5 py-2">
          <p className="mono text-[0.56rem] uppercase tracking-[0.14em] text-muted">
            National ID <span className="text-primary">*</span>
          </p>
          <p className="mono text-sm font-semibold text-ink">784-1990-XXXXXXX-X</p>
        </div>
        <div className="rounded-xl border-2 border-secondary px-3.5 py-2 shadow-[0_0_0_4px_rgba(30,192,185,0.14)]">
          <p className="mono text-[0.56rem] uppercase tracking-[0.14em] text-secondary-dark">Phone</p>
          <p className="mono flex items-center text-sm font-semibold text-ink">
            +971 50 123
            <span className="ml-0.5 h-4 w-px animate-pulse bg-ink" />
            <span className="text-muted/50">&nbsp;XXXX</span>
          </p>
        </div>
        <div className="flex items-center justify-between rounded-xl border border-line px-3.5 py-2.5">
          <span className="text-sm font-bold text-ink">Visa category</span>
          <span className="flex items-center gap-1.5 text-xs font-bold text-muted">
            Choose
            <Icon name="arrow" className="h-3 w-3 rotate-90" />
          </span>
        </div>
        <div className="flex items-center justify-between rounded-xl border border-dashed border-line bg-page px-3.5 py-2.5 opacity-70">
          <span className="text-sm font-bold text-muted line-through decoration-muted/40">Middle name</span>
          <span className="mono rounded-full bg-ink/8 px-2 py-0.5 text-[0.58rem] font-semibold text-muted">Hidden</span>
        </div>
      </div>
    </div>
  );
}

export default function FieldRulesSection() {
  return (
    <Section
      tone="white"
      wide
      eyebrow="Data-entry configuration"
      title="Define how information is captured across your organization."
      lead="Different forms collect different kinds of information. The fields available to users need to reflect the organization’s requirements and the type of data being entered. PaytoRoll’s field-rule configuration model provides controls for defining how fields behave."
    >
      <FeatureGrid
        items={FIELD_RULE_ITEMS.map((item, index) => ({ ...item, icon: RULE_ICONS[index] }))}
        cols="3"
        surface={false}
      />

      <div className="card-soft relative mt-5 grid items-center gap-10 overflow-hidden p-7 md:p-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div aria-hidden className="orb -bottom-24 -left-24 h-64 w-64 bg-secondary/15" />
        <div className="relative">
          <h3 className="text-xl font-extrabold text-ink md:text-2xl">Documented field types include</h3>
          <ul data-stagger className="mt-6 flex flex-wrap gap-2.5">
            {FIELD_TYPES.map((type, index) => (
              <li
                key={type}
                className="group inline-flex items-center gap-2.5 rounded-full border border-line bg-white py-1.5 pl-1.5 pr-4 text-sm font-extrabold text-ink shadow-[var(--shadow-sm)] transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/30"
              >
                <span
                  aria-hidden
                  className="mono grid h-7 min-w-7 place-items-center rounded-full bg-primary/10 px-1.5 text-[0.62rem] font-semibold text-primary transition-colors group-hover:bg-primary group-hover:text-white"
                >
                  {TYPE_GLYPHS[index]}
                </span>
                {type}
              </li>
            ))}
          </ul>
          <p className="mt-7 text-[0.95rem] leading-relaxed text-muted">
            This provides a configurable approach to employee and business
            data-entry requirements.
          </p>
        </div>
        <FieldMock />
      </div>
    </Section>
  );
}
