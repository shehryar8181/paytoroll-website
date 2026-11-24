import AccentTitle from "@/components/ui/AccentTitle";
import ButtonLink from "@/components/ui/ButtonLink";
import Icon from "@/components/ui/Icon";
import { JOURNEY_STEPS } from "@/content/home";

const PHASES = [
  { label: "Setup", icon: "building" },
  { label: "Records", icon: "upload" },
  { label: "Team", icon: "users" },
  { label: "Review", icon: "check" },
  { label: "Payday", icon: "coins" },
];

// The route rises and falls through five stops; each stop's height sets how
// far its card hangs below the line.
const STOPS = [58, 26, 62, 30, 54];
const ROUTE = STOPS.map((y, index) => {
  const x = 100 + index * 200;
  if (index === 0) return `M 0 ${y + 14} C 40 ${y + 14}, 60 ${y}, ${x} ${y}`;
  const previous = STOPS[index - 1];
  return `C ${x - 100} ${previous}, ${x - 100} ${y}, ${x} ${y}`;
}).join(" ") + ` C 940 ${STOPS[4]}, 960 ${STOPS[4] - 14}, 1000 ${STOPS[4] - 14}`;

export default function JourneySection() {
  return (
    <section className="relative overflow-x-clip pt-15 md:pt-[7vw]">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="orb -left-32 top-10 h-[28rem] w-[28rem] bg-primary/[0.1]" />
        <div className="orb -right-24 bottom-0 h-[24rem] w-[24rem] bg-secondary/[0.1]" />
      </div>

      <div className="container-wide relative">
        <header className="grid items-end gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <p className="eyebrow">From client setup to payday</p>
            <h2 className="section-title mt-5">
              <AccentTitle>From onboarding to payday, everything has a place.</AccentTitle>
            </h2>
          </div>
          <div className="lg:pb-2">
            <p className="section-lead mt-0 lg:max-w-none">
              A practical path that shows how the portals, operating model and
              payroll cycle work together.
            </p>
            <ButtonLink href="/how-it-works" variant="ghost" className="mt-6">
              See how it works
            </ButtonLink>
          </div>
        </header>

        <div data-draw-trigger className="relative mt-14 md:mt-[5vw]">
          {/* Route line: drawn by scroll on desktop. */}
          <svg
            aria-hidden
            viewBox="0 0 1000 90"
            preserveAspectRatio="none"
            className="absolute inset-x-0 top-0 hidden h-[9rem] w-full lg:block"
          >
            <defs>
              <linearGradient id="journey-route" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#a31aa1" />
                <stop offset="100%" stopColor="#1ec0b9" />
              </linearGradient>
            </defs>
            <path
              d={ROUTE}
              fill="none"
              stroke="var(--line)"
              strokeWidth="2"
              strokeDasharray="2 7"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
            <path
              data-draw
              data-draw-start="top 78%"
              data-draw-end="top 18%"
              d={ROUTE}
              fill="none"
              stroke="url(#journey-route)"
              strokeWidth="3"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          {/* Mobile and tablet: a vertical rail. */}
          <span aria-hidden className="absolute bottom-6 left-[1.4rem] top-6 w-px bg-line lg:hidden">
            <span data-grow="y" className="absolute inset-0 origin-top bg-[image:linear-gradient(to_bottom,#a31aa1,#1ec0b9)]" />
          </span>

          <ol className="relative grid gap-5 lg:grid-cols-5 lg:gap-4">
            {JOURNEY_STEPS.map((step, index) => {
              const phase = PHASES[index];
              const last = index === JOURNEY_STEPS.length - 1;
              return (
                <li
                  key={step.title}

                  className="relative pl-14 lg:pl-0 lg:pt-[var(--stop)]"
                  style={{ "--stop": `${(STOPS[index] / 90) * 9}rem` }}
                >
                  <span
                    className={`absolute left-0 top-5 grid h-11 w-11 place-items-center rounded-full ring-[6px] ring-page lg:left-1/2 lg:top-[var(--stop)] lg:-translate-x-1/2 lg:-translate-y-1/2 ${
                      last ? "bg-[image:var(--grad-brand)] text-white" : "bg-white text-primary shadow-[var(--shadow-sm)]"
                    }`}
                  >
                    <Icon name={phase.icon} className="h-4 w-4" />
                  </span>

                  <div
                    className={`relative overflow-hidden rounded-[1.75rem] p-6 lg:mt-12 lg:p-7 ${
                      last ? "bg-grad-deep text-white" : "bg-white text-ink ring-1 ring-line"
                    }`}
                  >
                    <span
                      aria-hidden
                      className={`text-outline pointer-events-none absolute -right-2 -top-5 select-none text-[6.5rem] font-medium leading-none tracking-[-0.06em] ${
                        last
                          ? "[--outline:rgba(255,255,255,0.3)]"
                          : "[--outline:color-mix(in_srgb,var(--primary)_26%,transparent)]"
                      }`}
                    >
                      {step.number}
                    </span>
                    <p className={`title-accent relative text-[1.5rem] leading-none ${last ? "!text-[#e9a3e7]" : "title-accent-brand"}`}>
                      {phase.label}
                    </p>
                    <h3 className={`relative mt-10 text-[1.3rem] font-medium leading-[1.1] tracking-[-0.035em] ${last ? "!text-white" : ""}`}>
                      {step.title}
                    </h3>
                    <p className={`relative mt-3 text-[0.9rem] leading-relaxed ${last ? "text-white/70" : "text-muted"}`}>
                      {step.body}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
