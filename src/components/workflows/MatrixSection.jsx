import InView from "@/components/motion/InView";
import ProductFrame from "@/components/product/ProductFrame";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { MATRIX_ITEMS } from "@/content/workflows";

const ROLES = ["Manager", "Dept head", "HR", "Finance"];

const MATRIX = [
  ["Employee hiring", [1, 1, 1, 0]],
  ["Salary changes", [1, 2, 1, 1]],
  ["Leave requests", [1, 0, 0, 0]],
  ["Expense claims", [1, 0, 0, 1]],
  ["Employee letters", [0, 0, 1, 0]],
];

const ITEM_ICONS = ["layers", "settings", "users"];

export default function MatrixSection() {
  return (
    <Section
      wide
      eyebrow="Organizational approval structure"
      title="Organize approval responsibilities beyond individual workflows."
      lead="A business needs a consistent way to determine who has authority to approve different types of activities. PaytoRoll’s workflow model includes supporting configuration around the workflow canvas."
    >
      <div className="mt-14 grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <div className="grid gap-3">
          {MATRIX_ITEMS.map((item, index) => (
            <article key={item.title} className="surface group flex gap-5 p-6">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[linear-gradient(135deg,var(--primary-soft),var(--secondary-soft))] text-primary transition-all duration-500 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                <Icon name={ITEM_ICONS[index]} className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-lg font-extrabold text-ink">{item.title}</h3>
                <p className="mt-1.5 text-[0.93rem] leading-relaxed text-muted">{item.body}</p>
              </div>
            </article>
          ))}
        </div>

        <InView threshold={0.35}>
          <ProductFrame title="Configuration · Approval matrix">
            <div className="overflow-x-auto">
              <div className="min-w-[30rem]">
                <div className="mono grid grid-cols-[1.6fr_repeat(4,1fr)] gap-2 px-3 pb-2 text-[0.6rem] uppercase tracking-[0.12em] text-muted">
                  <span>Activity</span>
                  {ROLES.map((role) => (
                    <span key={role} className="text-center">
                      {role}
                    </span>
                  ))}
                </div>
                {MATRIX.map(([activity, cells], row) => (
                  <div
                    key={activity}
                    className="grid grid-cols-[1.6fr_repeat(4,1fr)] items-center gap-2 rounded-xl px-3 py-2.5 transition-colors duration-300 odd:bg-page hover:bg-primary/[0.05]"
                  >
                    <span className="text-[0.8rem] font-bold text-ink">{activity}</span>
                    {cells.map((value, col) => (
                      <span key={col} className="grid place-items-center">
                        {value ? (
                          <span
                            className={`grid h-6 w-6 scale-0 place-items-center rounded-full text-white transition-transform duration-500 ease-[var(--ease-spring)] group-data-[inview=true]/inview:scale-100 ${
                              value === 2 ? "bg-primary" : "bg-secondary"
                            }`}
                            style={{ transitionDelay: `${300 + (row * 4 + col) * 45}ms` }}
                          >
                            {value === 2 ? (
                              <Icon name="flow" className="h-3 w-3" strokeWidth={2.4} />
                            ) : (
                              <Icon name="check" className="h-3 w-3" strokeWidth={3} />
                            )}
                          </span>
                        ) : (
                          <span className="h-1.5 w-1.5 rounded-full bg-ink/10" />
                        )}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-4 border-t border-line pt-4 text-[0.68rem] font-bold text-muted">
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-secondary" />
                Always approves
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-primary" />
                Approves when condition applies
              </span>
            </div>
          </ProductFrame>
        </InView>
      </div>

      <p className="mt-10 max-w-3xl text-[0.95rem] leading-relaxed text-muted">
        Together, these structures help maintain consistency in how
        responsibilities are assigned across business processes.
      </p>
    </Section>
  );
}
