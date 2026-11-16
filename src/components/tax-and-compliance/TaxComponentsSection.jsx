import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import {
  COMPONENT_STRUCTURE,
  COMPONENT_TYPES,
} from "@/content/tax-and-compliance";

const TYPE_ICONS = ["coins", "shield", "layers", "sparkle"];
const STRUCTURE_ICONS = ["file", "building", "user", "sparkle", "layers"];

export default function TaxComponentsSection() {
  return (
    <Section
      wide
      eyebrow="Tax and statutory structures"
      title="Organize individual tax and statutory components."
      lead="A country’s payroll rulebook can involve multiple types of tax and statutory contributions. PaytoRoll’s tax-regime model organizes these requirements into individual components."
    >
      <div className="mt-14 grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        <div className="surface overflow-hidden p-7 md:p-9 lg:sticky lg:top-28">
          <div aria-hidden className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-primary/10" />
          <h3 className="relative text-xl font-extrabold text-ink">
            Depending on the configured regime, components can represent
          </h3>
          <ul className="relative mt-6 grid gap-2.5" data-stagger>
            {COMPONENT_TYPES.map((type, index) => (
              <li
                key={type}
                className="group flex items-center gap-4 rounded-2xl border border-line bg-page px-4 py-3.5 transition-all duration-500 hover:border-primary/30 hover:bg-white hover:shadow-[var(--shadow-sm)]"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-primary shadow-[var(--shadow-sm)] transition-all duration-500 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:bg-primary group-hover:text-white">
                  <Icon name={TYPE_ICONS[index]} className="h-5 w-5" />
                </span>
                <span className="flex-1 text-[0.95rem] font-bold leading-snug text-ink">{type}</span>
                <span className="mono text-[0.62rem] text-muted/70">C{index + 1}</span>
              </li>
            ))}
          </ul>
          <p className="relative mt-6 text-[0.95rem] leading-relaxed text-muted">
            Each tax component has its own structure for maintaining relevant
            information and calculation inputs.
          </p>
        </div>

        <div data-draw-trigger className="relative">
          <div className="flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[image:var(--grad-brand)] text-white shadow-[0_18px_40px_-16px_rgba(163,26,161,0.7)]">
              <Icon name="layers" />
            </span>
            <div>
              <p className="mono text-[0.62rem] uppercase tracking-[0.14em] text-muted">Structure</p>
              <p className="text-lg font-extrabold text-ink">One tax component</p>
            </div>
          </div>

          <div className="relative mt-4 pl-14">
            <div aria-hidden className="absolute bottom-10 left-6 top-0 w-0.5 -translate-x-1/2 rounded-full bg-line">
              <div
                data-grow
                className="h-full w-full origin-top rounded-full bg-[linear-gradient(to_bottom,var(--primary),var(--secondary))]"
              />
            </div>
            <ul className="grid gap-4">
              {COMPONENT_STRUCTURE.map((item, index) => (
                <li key={item.title} className="relative">
                  <span aria-hidden className="absolute -left-8 top-9 h-0.5 w-8 bg-line" />
                  <span aria-hidden className="absolute -left-[2.35rem] top-[1.94rem] h-3 w-3 rounded-full border-2 border-white bg-secondary shadow-[var(--shadow-sm)]" />
                  <article className="surface group flex gap-5 p-5 md:p-6">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[linear-gradient(135deg,var(--primary-soft),var(--secondary-soft))] text-primary transition-all duration-500 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                      <Icon name={STRUCTURE_ICONS[index]} className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="flex items-center gap-3">
                        <h3 className="text-lg font-extrabold text-ink">{item.title}</h3>
                        {index === COMPONENT_STRUCTURE.length - 1 ? (
                          <span className="mono rounded-full bg-secondary/15 px-2 py-0.5 text-[0.6rem] font-semibold text-secondary-dark">
                            Clone
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted">{item.body}</p>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <p className="mt-12 max-w-3xl text-[0.95rem] leading-relaxed text-muted">
        This component-based approach keeps the different parts of a
        jurisdiction’s payroll rulebook organized rather than combining unrelated
        requirements into a single configuration.
      </p>
    </Section>
  );
}
