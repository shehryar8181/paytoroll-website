import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { APPROACH_ITEMS } from "@/content/data-input";

const METHODS = [
  { icon: "plug", source: "External system", tone: "bg-violet", soft: "bg-violet/10 text-violet" },
  { icon: "upload", source: "Spreadsheet", tone: "bg-secondary", soft: "bg-secondary/15 text-secondary-dark" },
  { icon: "user", source: "Direct input", tone: "bg-primary", soft: "bg-primary/10 text-primary" },
];

export default function ChooseApproachSection() {
  return (
    <Section
      tone="white"
      wide
      align="center"
      title="Different information sources. A structured destination."
      lead="The appropriate data-entry method depends on where the information comes from and how the organization maintains it."
    >
      <div data-draw-trigger className="relative mt-14">
        <div className="grid gap-4 md:grid-cols-3">
          {APPROACH_ITEMS.map((item, index) => {
            const method = METHODS[index];
            return (
              <article key={item.title} className="card-soft group relative flex flex-col p-6 transition-colors duration-500 hover:bg-white md:p-7">
                <div className="flex items-center justify-between">
                  <span className={`mono rounded-full px-2.5 py-1 text-[0.62rem] uppercase tracking-[0.12em] ${method.soft}`}>
                    {method.source}
                  </span>
                  <span className={`grid h-11 w-11 place-items-center rounded-xl text-white transition-transform duration-500 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:scale-110 ${method.tone}`}>
                    <Icon name={method.icon} className="h-5 w-5" />
                  </span>
                </div>
                <h3 className="mt-6 text-lg font-extrabold text-ink">{item.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{item.body}</p>
              </article>
            );
          })}
        </div>

        <div aria-hidden className="relative hidden h-20 md:block">
          {["left-[16.66%]", "left-1/2", "left-[83.33%]"].map((position, index) => (
            <span key={position} className={`absolute top-0 h-10 w-0.5 -translate-x-1/2 bg-line ${position}`}>
              <span data-grow className={`block h-full w-full origin-top ${METHODS[index].tone}`} />
            </span>
          ))}
          <span className="absolute left-[16.66%] right-[16.66%] top-10 h-0.5 bg-line">
            <span data-grow="x" className="block h-full w-full origin-center bg-[image:var(--grad-brand)]" />
          </span>
          <span className="absolute left-1/2 top-10 h-10 w-0.5 -translate-x-1/2 bg-line">
            <span data-grow className="block h-full w-full origin-top bg-ink" />
          </span>
        </div>

        <div className="mx-auto mt-6 flex max-w-md items-center gap-4 rounded-[1.5rem] bg-ink p-5 text-left shadow-[var(--shadow-lg)] md:mt-0">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[image:var(--grad-brand)] text-white">
            <Icon name="layers" />
          </span>
          <div aria-hidden>
            <p className="mono text-[0.6rem] uppercase tracking-[0.14em] text-white/50">Destination</p>
            <p className="text-base font-extrabold text-white">PaytoRoll organization</p>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-2xl space-y-3 text-center text-[0.95rem] leading-relaxed text-muted">
        <p>
          These methods provide different ways to introduce information into the
          wider PaytoRoll environment.
        </p>
        <p>
          Once employee and payroll information is available, it can support the
          relevant organization processes, compensation records and payroll
          preparation activities.
        </p>
      </div>
    </Section>
  );
}
