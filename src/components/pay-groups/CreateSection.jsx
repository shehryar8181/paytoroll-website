import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { CREATE_ITEMS } from "@/content/pay-groups";

const VALUES = [
  { icon: "building", value: "Acme Group Ltd · UK entity" },
  { icon: "file", value: "UK Salaried" },
  { icon: "clock", options: ["Weekly", "Bi-weekly", "Monthly"], selected: 2 },
  { icon: "coins", value: "GBP — Pound sterling" },
  { icon: "globe", value: "United Kingdom" },
  { icon: "calendar", value: "01 Jan 2026" },
  { icon: "users", people: true },
];

export default function CreateSection() {
  return (
    <Section wide>
      <div className="grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="lg:sticky lg:top-28">
          <p className="eyebrow">Pay-group setup</p>
          <h2 className="section-title mt-5">Start with the people and how they are paid.</h2>
          <p className="section-lead">
            Creating a pay group establishes the basic information needed to
            organize a payroll population.
          </p>
          <p className="mt-8 flex items-start gap-3 rounded-[1.25rem] border border-dashed border-line p-5 text-[0.95rem] leading-relaxed text-muted">
            <Icon name="layers" className="mt-0.5 h-5 w-5 shrink-0 text-secondary-dark" />
            These details establish the foundation for the processing
            arrangement, calendar and checks associated with the group.
          </p>
        </div>

        <div data-draw-trigger className="surface overflow-hidden p-0 shadow-[var(--shadow-lg)]">
          <div className="flex items-center justify-between gap-4 border-b border-line bg-[#fbf9fc] px-6 py-4">
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-white">
                <Icon name="plus" className="h-4 w-4" strokeWidth={2.4} />
              </span>
              <span className="text-base font-extrabold text-ink">New pay group</span>
            </div>
            <span className="mono text-[0.62rem] uppercase tracking-[0.14em] text-muted">
              {CREATE_ITEMS.length} fields
            </span>
          </div>
          <div aria-hidden className="h-1 bg-line">
            <div data-grow="x" className="h-full origin-left bg-[image:var(--grad-brand)]" />
          </div>

          <ol className="divide-y divide-line">
            {CREATE_ITEMS.map((item, index) => {
              const field = VALUES[index];
              return (
                <li
                  key={item.title}
                  className="group grid gap-3 px-6 py-5 transition-colors duration-300 hover:bg-primary/[0.025] md:grid-cols-[1fr_1fr] md:items-center md:gap-6"
                >
                  <div className="flex items-start gap-3">
                    <span className="mono mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ink/[0.06] text-[0.6rem] font-semibold text-muted transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                      {index + 1}
                    </span>
                    <div>
                      <h3 className="text-base font-extrabold text-ink">{item.title}</h3>
                      <p className="mt-1 text-[0.9rem] leading-relaxed text-muted">{item.body}</p>
                    </div>
                  </div>

                  <div aria-hidden>
                    {field.options ? (
                      <div className="flex gap-1 rounded-xl border border-line bg-page p-1">
                        {field.options.map((option, optionIndex) => (
                          <span
                            key={option}
                            className={`flex-1 rounded-lg px-2 py-1.5 text-center text-[0.72rem] font-extrabold ${
                              optionIndex === field.selected ? "bg-white text-ink shadow-[var(--shadow-sm)]" : "text-muted"
                            }`}
                          >
                            {option}
                          </span>
                        ))}
                      </div>
                    ) : field.people ? (
                      <div className="flex items-center justify-between rounded-xl border border-line bg-white px-3 py-2">
                        <div className="flex -space-x-2">
                          {["bg-primary", "bg-violet", "bg-secondary", "bg-warning", "bg-ink"].map((tone) => (
                            <span key={tone} className={`h-6 w-6 rounded-full border-2 border-white ${tone}`} />
                          ))}
                        </div>
                        <span className="mono text-[0.68rem] font-semibold text-primary">248 selected</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2.5 rounded-xl border border-line bg-white px-3 py-2.5 transition-colors duration-300 group-hover:border-primary/40">
                        <Icon name={field.icon} className="h-4 w-4 text-muted" />
                        <span className="flex-1 truncate text-[0.82rem] font-bold text-ink">{field.value}</span>
                        <Icon name="check" className="h-3.5 w-3.5 text-success" strokeWidth={2.6} />
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </Section>
  );
}
