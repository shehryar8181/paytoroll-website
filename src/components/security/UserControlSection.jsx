import InView from "@/components/motion/InView";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { USER_CONTROL_ITEMS } from "@/content/security";

const ITEM_ICONS = ["user", "building", "layers"];

const OVERRIDES = [
  ["plus", "Payroll reports", "Allow", "bg-success/20 text-[#5ee0b5]"],
  ["lock", "Salary changes", "Deny", "bg-error/20 text-[#ff9a9a]"],
];

const BUSINESSES = [
  ["Northwind Holdings", true],
  ["Northwind UAE", true],
  ["Atlas EOR Partners", false],
];

function AccessMock() {
  return (
    <InView
      threshold={0.3}
      aria-hidden
      data-reveal="scale"
      className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-2"
    >
      <div className="flex items-center gap-3 px-4 py-4">
        <span className="grid h-11 w-11 place-items-center rounded-full bg-[linear-gradient(135deg,var(--primary),var(--violet))] text-xs font-black text-white">
          HR
        </span>
        <div className="flex-1">
          <p className="mono text-[0.6rem] uppercase tracking-[0.14em] text-white/45">User access</p>
          <p className="text-base font-extrabold text-white">Role group · HR operations</p>
        </div>
      </div>

      <div className="grid gap-2 rounded-[1.35rem] bg-night/60 p-3">
        <p className="mono px-1 text-[0.6rem] uppercase tracking-[0.14em] text-white/40">Individual overrides</p>
        {OVERRIDES.map(([icon, label, verdict, tone], index) => (
          <div
            key={label}
            className="flex translate-x-4 items-center gap-3 rounded-xl bg-white/[0.05] px-3 py-2.5 opacity-0 transition-all duration-700 ease-[var(--ease-out)] group-data-[inview=true]/inview:translate-x-0 group-data-[inview=true]/inview:opacity-100"
            style={{ transitionDelay: `${300 + index * 150}ms` }}
          >
            <span className={`grid h-7 w-7 place-items-center rounded-lg ${tone}`}>
              <Icon name={icon} className="h-3.5 w-3.5" strokeWidth={2.4} />
            </span>
            <span className="flex-1 text-sm font-bold text-white/85">{label}</span>
            <span className={`mono rounded-full px-2 py-0.5 text-[0.6rem] font-semibold ${tone}`}>{verdict}</span>
          </div>
        ))}

        <p className="mono mt-2 px-1 text-[0.6rem] uppercase tracking-[0.14em] text-white/40">Business access</p>
        {BUSINESSES.map(([name, allowed], index) => (
          <div
            key={name}
            className={`flex items-center gap-3 rounded-xl px-3 py-2.5 ${allowed ? "bg-white/[0.05]" : "border border-dashed border-white/10"}`}
          >
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-white/[0.06] text-white/70">
              <Icon name="building" className="h-3.5 w-3.5" />
            </span>
            <span className={`flex-1 text-sm font-bold ${allowed ? "text-white/85" : "text-white/35"}`}>{name}</span>
            <span
              className={`relative h-5 w-9 rounded-full transition-colors duration-500 ${
                allowed ? "bg-white/10 group-data-[inview=true]/inview:bg-secondary" : "bg-white/10"
              }`}
              style={{ transitionDelay: `${700 + index * 140}ms` }}
            >
              <span
                className={`absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform duration-500 ease-[var(--ease-spring)] ${
                  allowed ? "group-data-[inview=true]/inview:translate-x-4" : "opacity-40"
                }`}
                style={{ transitionDelay: `${700 + index * 140}ms` }}
              />
            </span>
          </div>
        ))}
      </div>
    </InView>
  );
}

export default function UserControlSection() {
  return (
    <Section
      tone="dark"
      wide
      eyebrow="User-specific control"
      title="Define access for each user and organization."
      lead="Role groups establish a common permission structure, but individual responsibilities may differ. PaytoRoll includes additional controls for managing access at the user and business level."
    >
      <div className="mt-14 grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        <div className="lg:sticky lg:top-28">
          <AccessMock />
        </div>
        <div className="grid gap-4">
          {USER_CONTROL_ITEMS.map((item, index) => (
            <article key={item.title} className="surface group grid gap-5 p-6 sm:grid-cols-[auto_1fr] md:p-7">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-secondary/15 text-[#c45bc2] transition-all duration-500 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                <Icon name={ITEM_ICONS[index]} />
              </span>
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-lg font-extrabold text-ink">{item.title}</h3>
                  <span className="mono text-xs text-white/35">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <p className="mt-2.5 text-[0.95rem] leading-relaxed text-muted">{item.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}
