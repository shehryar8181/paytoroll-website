import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { ONBOARDING_STEPS } from "@/content/people-and-pay";

const ICONS = ["user", "building", "layers", "coins"];
const SAVED = ["Saved", "Saved", "Draft", "Not started"];

export default function LifecycleSection() {
  return (
    <Section
      wide
      eyebrow="Employee lifecycle"
      title="Organize employee information from the start of employment."
      aside={
        <div className="space-y-4 text-base leading-relaxed text-muted">
          <p>
            Bringing someone into an organization involves more than recording
            their name and job title. Employee information needs to be
            established across personal details, work arrangements, job
            information and compensation.
          </p>
          <p className="font-bold text-ink">
            PaytoRoll’s employee onboarding experience is organized into four
            steps.
          </p>
        </div>
      }
    >
      <div data-draw-trigger className="relative mt-14">
        <div aria-hidden className="absolute left-[12.5%] right-[12.5%] top-6 hidden h-0.5 rounded-full bg-line lg:block">
          <div data-grow="x" className="h-full w-full origin-left rounded-full bg-[image:var(--grad-brand)]" />
        </div>
        <ol className="relative grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {ONBOARDING_STEPS.map((step, index) => (
            <li key={step.number} className="group flex flex-col items-center text-center">
              <span className="relative z-10 grid h-12 w-12 place-items-center rounded-2xl border border-line bg-white text-primary shadow-[var(--shadow-sm)] transition-all duration-500 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:scale-110 group-hover:border-primary group-hover:bg-primary group-hover:text-white">
                <Icon name={ICONS[index]} className="h-5 w-5" />
              </span>
              <div data-lift className="surface mt-5 flex w-full flex-1 flex-col p-6">
                <span className="mono text-xs text-secondary-dark">Step {step.number}</span>
                <h3 className="mt-2 text-lg font-extrabold text-ink">{step.title}</h3>
                <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-muted">{step.body}</p>
                <span
                  aria-hidden
                  className={`mono mx-auto mt-5 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.6rem] font-semibold ${
                    index < 2
                      ? "bg-success/15 text-success"
                      : index === 2
                        ? "bg-violet/10 text-violet"
                        : "bg-ink/[0.06] text-muted"
                  }`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${index < 2 ? "bg-success" : index === 2 ? "animate-pulse bg-violet" : "bg-ink/25"}`} />
                  {SAVED[index]}
                </span>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-[1.2fr_0.8fr]">
        <article className="surface relative overflow-hidden p-7 md:p-8">
          <div className="grid items-center gap-6 sm:grid-cols-[1fr_auto]">
            <div>
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-violet/10 text-violet">
                <Icon name="clock" className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-xl font-extrabold text-ink">Save and resume drafts</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">
                Each onboarding step can be saved independently, allowing an
                incomplete draft to be resumed rather than requiring the entire
                process to be completed at once.
              </p>
            </div>
            <div aria-hidden className="relative mx-auto grid h-28 w-28 place-items-center">
              <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90">
                <circle cx="50" cy="50" r="42" fill="none" stroke="var(--line)" strokeWidth="8" />
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  stroke="url(#draft-grad)"
                  strokeWidth="8"
                  strokeLinecap="round"
                  pathLength="100"
                  strokeDasharray="100"
                  strokeDashoffset="25"
                />
                <defs>
                  <linearGradient id="draft-grad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#a31aa1" />
                    <stop offset="100%" stopColor="#7e1480" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="text-center">
                <p className="text-xl font-black text-ink">3/4</p>
                <p className="mono text-[0.55rem] uppercase tracking-[0.12em] text-muted">Draft</p>
              </div>
            </div>
          </div>
        </article>
        <article className="surface p-7 md:p-8">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary">
            <Icon name="arrow" className="h-5 w-5" />
          </span>
          <h3 className="mt-5 text-xl font-extrabold text-ink">Offboarding</h3>
          <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">
            When an employee leaves the organization, use the dedicated
            offboarding action to manage the departure process.
          </p>
        </article>
      </div>

      <p className="mt-10 rounded-[1.5rem] border border-primary/15 bg-[linear-gradient(120deg,rgba(163,26,161,0.07),rgba(30,192,185,0.07))] p-6 text-lg font-bold leading-relaxed text-ink md:p-8">
        Outcome: A structured employee onboarding journey that brings personal,
        work, job and compensation information together.
      </p>
    </Section>
  );
}
