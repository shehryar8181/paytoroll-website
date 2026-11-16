import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { WHY_ITEMS } from "@/content/pay-groups";

const ICONS = ["users", "coins", "user", "flow", "shield"];

const BRANCHES = [
  { name: "UK Salaried", chips: ["Monthly", "GBP"], tone: "bg-primary", ring: "border-primary/30" },
  { name: "US Hourly", chips: ["Bi-weekly", "USD"], tone: "bg-violet", ring: "border-violet/30" },
  { name: "UAE Staff", chips: ["Monthly", "AED"], tone: "bg-secondary", ring: "border-secondary/40" },
];

export default function WhyPayGroupsSection() {
  return (
    <Section
      tone="white"
      wide
      title="One organization can have different payroll operations."
      aside={
        <div className="space-y-4 text-base leading-relaxed text-muted">
          <p>
            Different employee populations may follow different payroll
            arrangements. They may have different pay periods, currencies,
            processing teams, calendars and approval requirements.
          </p>
          <p>
            Rather than treating every employee as part of one generic payroll
            process, PaytoRoll’s pay-group model provides a way to organize each
            population around its own requirements.
          </p>
        </div>
      }
    >
      <div className="mt-14 grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <div data-reveal="scale" data-draw-trigger aria-hidden className="card-soft relative overflow-hidden p-6 md:p-10">
          <div className="bg-dots mask-radial absolute inset-0 opacity-60" />
          <div className="relative flex flex-col items-center">
            <div className="flex items-center gap-3 rounded-2xl border border-line bg-white px-5 py-3.5 shadow-[var(--shadow-md)]">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-ink text-white">
                <Icon name="building" className="h-5 w-5" />
              </span>
              <div>
                <p className="mono text-[0.6rem] uppercase tracking-[0.14em] text-muted">Organization</p>
                <p className="text-sm font-extrabold text-ink">Acme Group Ltd</p>
              </div>
            </div>

            <div className="relative h-10 w-0.5 bg-line">
              <div data-grow className="h-full w-full origin-top bg-primary" />
            </div>
            <div className="relative h-0.5 w-[68%] bg-line">
              <div data-grow="x" className="h-full w-full origin-center bg-[image:var(--grad-brand)]" />
            </div>

            <div className="grid w-full grid-cols-3 gap-3">
              {BRANCHES.map((branch) => (
                <div key={branch.name} className="flex flex-col items-center">
                  <div className="h-8 w-0.5 bg-line">
                    <div data-grow className={`h-full w-full origin-top ${branch.tone}`} />
                  </div>
                  <div
                    className={`w-full rounded-2xl border bg-white p-3 text-center shadow-[var(--shadow-sm)] transition-transform duration-500 ease-[var(--ease-spring)] hover:-translate-y-1 ${branch.ring}`}
                  >
                    <span className={`mx-auto block h-1.5 w-8 rounded-full ${branch.tone}`} />
                    <p className="mt-2 text-[0.78rem] font-extrabold text-ink">{branch.name}</p>
                    <div className="mt-2 flex flex-wrap justify-center gap-1">
                      {branch.chips.map((chip) => (
                        <span key={chip} className="mono rounded-full bg-page px-1.5 py-0.5 text-[0.55rem] text-muted">
                          {chip}
                        </span>
                      ))}
                    </div>
                    <div className="mt-2.5 flex justify-center -space-x-1.5">
                      {["opacity-100", "opacity-70", "opacity-40"].map((opacity) => (
                        <span key={opacity} className={`h-4 w-4 rounded-full border-2 border-white ${branch.tone} ${opacity}`} />
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <ol data-stagger className="grid gap-3">
          {WHY_ITEMS.map((item, index) => (
            <li key={item.title} className="group flex items-start gap-5 border-b border-line pb-4 last:border-b-0">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[linear-gradient(135deg,var(--primary-soft),var(--secondary-soft))] text-primary transition-all duration-500 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                <Icon name={ICONS[index]} className="h-5 w-5" />
              </span>
              <div className="flex-1">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-lg font-extrabold text-ink">{item.title}</h3>
                  <span className="mono text-xs text-muted/60 transition-colors group-hover:text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="mt-1 text-[0.95rem] leading-relaxed text-muted">{item.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <p className="mt-12 rounded-[1.5rem] border border-primary/15 bg-[linear-gradient(120deg,rgba(163,26,161,0.07),rgba(30,192,185,0.07))] p-6 text-lg font-bold leading-relaxed text-ink md:p-8 md:text-xl">
        The result: Each pay group has its own defined payroll arrangement within
        the wider organization.
      </p>
    </Section>
  );
}
