import InView from "@/components/motion/InView";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { CHECK_ITEMS } from "@/content/pay-groups";

const ICONS = ["flow", "chart", "layers"];

const RESULTS = [
  ["Error", "Bank account missing · 1 employee", "bg-error/10 text-error", "bg-error"],
  ["Warning", "Overtime up 38% vs previous", "bg-warning/15 text-[#b7791f]", "bg-warning"],
  ["Info", "3 joiners after cut-off date", "bg-secondary/15 text-secondary-dark", "bg-secondary"],
];

export default function DataChecksSection() {
  return (
    <Section
      tone="white"
      wide
      eyebrow="Payroll validation"
      title="Define the checks that bring attention to payroll issues."
      lead="Payroll information needs to be reviewed before it moves through processing. PaytoRoll’s pay-group model includes data checks that can be associated with relevant payroll stages, particularly data preparation and payroll processing."
    >
      <div className="mt-14 grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="grid gap-3">
          {CHECK_ITEMS.map((item, index) => (
            <article key={item.title} className="card-soft group flex gap-5 p-6 transition-colors duration-500 hover:bg-white">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[linear-gradient(135deg,var(--primary-soft),var(--secondary-soft))] text-primary transition-all duration-500 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                <Icon name={ICONS[index]} className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-lg font-extrabold text-ink">{item.title}</h3>
                <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted">{item.body}</p>
              </div>
            </article>
          ))}
        </div>

        <InView threshold={0.3} data-reveal="scale">
          <div className="shot-frame p-5 md:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="mono text-[0.6rem] uppercase tracking-[0.14em] text-muted">Stage 02 · Data preparation</p>
                <p className="text-base font-extrabold text-ink">Check rules</p>
              </div>
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary/10 text-primary">
                <Icon name="shield" className="h-4 w-4" />
              </span>
            </div>

            <div className="mt-4 rounded-2xl border border-line bg-page p-4">
              <p className="mono text-[0.6rem] uppercase tracking-[0.14em] text-muted">Logical check</p>
              <div className="mono mt-3 flex flex-wrap items-center gap-1.5 text-[0.68rem]">
                <span className="rounded-lg bg-ink px-2 py-1 font-semibold text-white">IF</span>
                <span className="rounded-lg border border-line bg-white px-2 py-1 text-ink">Bank account</span>
                <span className="text-muted">is empty</span>
                <span className="rounded-lg bg-primary/10 px-2 py-1 font-semibold text-primary">AND</span>
                <span className="rounded-lg border border-line bg-white px-2 py-1 text-ink">Status</span>
                <span className="text-muted">= active</span>
                <span className="rounded-lg bg-violet/10 px-2 py-1 font-semibold text-violet">AND IF</span>
                <span className="rounded-lg border border-line bg-white px-2 py-1 text-ink">Pay method</span>
                <span className="text-muted">= transfer</span>
                <Icon name="arrow" className="mx-1 h-3.5 w-3.5 text-muted" />
                <span className="rounded-lg bg-error/10 px-2 py-1 font-semibold text-error">Error</span>
              </div>
            </div>

            <div className="mt-3 rounded-2xl border border-line bg-page p-4">
              <div className="flex items-center justify-between">
                <p className="mono text-[0.6rem] uppercase tracking-[0.14em] text-muted">Variance check · Overtime</p>
                <span className="mono text-[0.62rem] text-muted">Threshold ±20%</span>
              </div>
              <div className="relative mt-4 h-2.5 rounded-full bg-ink/[0.06]">
                <span className="absolute inset-y-0 left-[30%] w-[40%] rounded-full bg-secondary/25" />
                <span className="absolute -top-1 left-1/2 h-4.5 w-0.5 bg-ink/30" />
                <span
                  className="absolute top-1/2 left-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-warning shadow transition-[left] duration-[1400ms] ease-[var(--ease-out)] group-data-[inview=true]/inview:left-[88%]"
                  style={{ transitionDelay: "400ms" }}
                />
              </div>
              <div className="mono mt-2 flex justify-between text-[0.55rem] text-muted">
                <span>−50%</span>
                <span>0</span>
                <span>+50%</span>
              </div>
            </div>

            <p className="mono mt-5 text-[0.6rem] uppercase tracking-[0.14em] text-muted">Results</p>
            <ul className="mt-2 grid gap-1.5">
              {RESULTS.map(([level, message, chip, dot], index) => (
                <li
                  key={level}
                  className="flex translate-y-2 items-center gap-3 rounded-xl border border-line bg-white px-3 py-2.5 opacity-0 transition-all duration-700 ease-[var(--ease-out)] group-data-[inview=true]/inview:translate-y-0 group-data-[inview=true]/inview:opacity-100"
                  style={{ transitionDelay: `${900 + index * 180}ms` }}
                >
                  <span className={`h-2 w-2 rounded-full ${dot}`} />
                  <span className="flex-1 text-[0.78rem] font-bold text-ink">{message}</span>
                  <span className={`mono rounded-full px-2 py-0.5 text-[0.58rem] font-semibold ${chip}`}>{level}</span>
                </li>
              ))}
            </ul>
          </div>
        </InView>
      </div>

      <p className="mt-12 flex items-center gap-4 rounded-[1.5rem] border border-primary/15 bg-[linear-gradient(120deg,rgba(163,26,161,0.07),rgba(30,192,185,0.07))] p-6 text-lg font-bold leading-snug text-ink md:p-7">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-primary text-white">
          <Icon name="check" className="h-5 w-5" strokeWidth={2.4} />
        </span>
        Outcome: Each pay group can have checks relevant to its own payroll process.
      </p>
    </Section>
  );
}
