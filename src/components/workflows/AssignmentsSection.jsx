import ProductFrame from "@/components/product/ProductFrame";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { ASSIGNMENT_DESTINATIONS } from "@/content/workflows";

const ICONS = ["user", "building", "users", "coins", "settings", "shield", "layers", "sparkle"];

export default function AssignmentsSection() {
  return (
    <Section
      wide
      eyebrow="Approval routing"
      title="Send each task to the people responsible for it."
      lead="Different organizational activities require different people to review or approve them. PaytoRoll’s workflow model includes several assignment destinations."
    >
      <div className="mt-14 grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        <div className="lg:sticky lg:top-28">
          <ProductFrame title="Workflow step · Assignment">
            <p className="mono text-[0.6rem] uppercase tracking-[0.12em] text-muted">Step 02 · Approval</p>
            <p className="mt-1 text-base font-extrabold text-ink">Assign this step to</p>
            <div className="mt-4 flex items-center justify-between rounded-xl border-2 border-primary/40 bg-white px-3.5 py-2.5 shadow-[0_0_0_4px_rgba(163,26,161,0.08)]">
              <span className="flex items-center gap-2.5 text-sm font-bold text-ink">
                <Icon name="user" className="h-4 w-4 text-primary" />
                Reporting manager
              </span>
              <Icon name="arrow" className="h-4 w-4 rotate-90 text-muted" />
            </div>
            <ul aria-hidden className="mt-2 grid gap-0.5 rounded-xl border border-line bg-white p-1.5 shadow-[var(--shadow-md)]">
              {ASSIGNMENT_DESTINATIONS.map((item, index) => (
                <li
                  key={item.title}
                  className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[0.8rem] font-bold transition-colors duration-200 ${
                    index === 0 ? "bg-primary/[0.07] text-primary" : "text-ink hover:bg-page"
                  }`}
                >
                  <Icon name={ICONS[index]} className="h-3.5 w-3.5 shrink-0 opacity-70" />
                  <span className="flex-1">{item.title}</span>
                  {index === 0 ? <Icon name="check" className="h-3.5 w-3.5" strokeWidth={2.6} /> : null}
                </li>
              ))}
            </ul>
          </ProductFrame>
        </div>

        <div>
          <div className="grid gap-3 sm:grid-cols-2">
            {ASSIGNMENT_DESTINATIONS.map((item, index) => (
              <article key={item.title} className="surface group flex gap-4 p-5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[linear-gradient(135deg,var(--primary-soft),var(--secondary-soft))] text-primary transition-all duration-500 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                  <Icon name={ICONS[index]} className="h-[1.1rem] w-[1.1rem]" />
                </span>
                <div>
                  <h3 className="text-base font-extrabold text-ink">{item.title}</h3>
                  <p className="mt-1 text-[0.9rem] leading-relaxed text-muted">{item.body}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-8 text-[0.95rem] leading-relaxed text-muted">
            This provides different ways to organize approval and task
            responsibilities around the people and roles involved.
          </p>
        </div>
      </div>
    </Section>
  );
}
