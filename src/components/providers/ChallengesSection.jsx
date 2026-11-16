import Icon from "@/components/ui/Icon";
import { PROVIDER_CHALLENGES } from "@/content/providers";

const ICONS = ["building", "flow", "globe", "users", "link"];

const CLIENTS = [
  ["NH", "from-primary to-violet"],
  ["CP", "from-secondary to-secondary-dark"],
  ["AE", "from-violet to-secondary"],
  ["MR", "from-[#d03f9e] to-primary"],
  ["LT", "from-secondary to-violet"],
];

export default function ChallengesSection() {
  const [featured, ...rest] = PROVIDER_CHALLENGES;

  return (
    <section className="relative py-20 md:py-28">
      <div className="container-wide grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 className="section-title">
            Every client has its own payroll operation. Your team needs one way
            to manage them.
          </h2>
          <p className="section-lead">
            As a payroll provider, your operations extend beyond individual
            payroll calculations. You need to manage client information, legal
            entities, employee records, local rules, processing teams, approvals
            and reporting across different organizations.
          </p>
          <p className="mt-8 rounded-[1.5rem] border border-primary/15 bg-[linear-gradient(120deg,rgba(163,26,161,0.07),rgba(30,192,185,0.07))] p-6 text-lg font-bold leading-relaxed text-ink md:text-xl">
            PaytoRoll brings these activities into one provider environment.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <article className="surface group relative overflow-hidden p-7 sm:col-span-2 md:p-9">
            <div className="flex flex-col gap-8 md:flex-row md:items-center">
              <div className="flex-1">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[image:var(--grad-brand)] text-white transition-transform duration-500 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:scale-110">
                  <Icon name={ICONS[0]} />
                </span>
                <h3 className="mt-6 text-2xl font-extrabold leading-tight text-ink">{featured.title}</h3>
                <p className="mt-2.5 text-base leading-relaxed text-muted">{featured.body}</p>
              </div>
              <div aria-hidden className="relative h-40 w-full md:w-56">
                {CLIENTS.map(([initials, gradient], index) => (
                  <span
                    key={initials}
                    className="absolute left-1/2 flex w-44 -translate-x-1/2 items-center gap-2.5 rounded-2xl border border-line bg-white px-3 py-2.5 shadow-[var(--shadow-sm)] transition-transform duration-700 ease-[var(--ease-out)] group-hover:translate-y-[var(--fan)]"
                    style={{
                      top: `${index * 1.6}rem`,
                      zIndex: index,
                      "--fan": `${(index - 2) * 0.35}rem`,
                    }}
                  >
                    <span className={`grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br ${gradient} text-[0.6rem] font-black text-white`}>
                      {initials}
                    </span>
                    <span className="h-2 flex-1 rounded-full bg-page" />
                  </span>
                ))}
              </div>
            </div>
          </article>

          {rest.map((item, index) => (
            <article key={item.title} className="surface group flex flex-col p-6">
              <div className="flex items-center justify-between">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-[linear-gradient(135deg,var(--primary-soft),var(--secondary-soft))] text-primary transition-all duration-500 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                  <Icon name={ICONS[index + 1]} className="h-5 w-5" />
                </span>
                <span className="mono text-xs text-muted/60 transition-colors group-hover:text-primary">
                  {String(index + 2).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-extrabold leading-snug text-ink">{item.title}</h3>
              <p className="mt-2 text-[0.93rem] leading-relaxed text-muted">{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
