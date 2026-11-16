import CycleWheel from "@/components/motion/CycleWheel";
import { TEN_STAGES } from "@/content/payroll-cycle";

const WHEEL_STAGES = TEN_STAGES.map((stage) => ({
  n: Number(stage.number),
  name: stage.title,
  summary: stage.headline,
}));

const ACCENTS = ["bg-primary", "bg-violet", "bg-secondary"];

export default function TenStagesSection() {
  return (
    <section id="ten-stages" className="sheet relative bg-white">
      <CycleWheel
        stages={WHEEL_STAGES}
        mobileList={false}
        intro={
          <div>
            <p className="eyebrow">The payroll lifecycle</p>
            <h2 className="section-title mt-5">
              From preparation to filing, in ten defined stages.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted md:text-lg">
              Each stage represents a part of the payroll operation, with its own
              activities and status. People assigned to a stage can work together
              through its collaboration area, keeping the people involved in the
              task connected.
            </p>
          </div>
        }
      />

      <div className="container-wide border-t border-line pb-20 pt-14 md:pb-28">
        <div className="flex items-center gap-4" aria-hidden>
          <span className="mono text-[0.68rem] uppercase tracking-[0.16em] text-muted">Stage detail</span>
          <span className="h-px flex-1 bg-line" />
          <span className="mono text-[0.68rem] text-muted">01 — 10</span>
        </div>

        <ol className="mt-8 grid gap-4 md:grid-cols-2">
          {TEN_STAGES.map((stage, index) => (
            <li
              key={stage.number}
              className={`surface group relative overflow-hidden p-6 md:p-8 ${
                index === TEN_STAGES.length - 1 ? "md:col-span-2" : ""
              }`}
            >
              <span
                aria-hidden
                className="pointer-events-none absolute -right-3 -top-8 select-none text-[8rem] font-black leading-none tracking-[-0.06em] text-ink/[0.035] transition-colors duration-500 group-hover:text-primary/10"
              >
                {stage.number}
              </span>
              <div className="relative flex items-center gap-3">
                <span
                  className={`mono grid h-9 w-9 place-items-center rounded-full text-xs font-semibold text-white transition-transform duration-500 ease-[var(--ease-spring)] group-hover:scale-110 ${
                    ACCENTS[index % ACCENTS.length]
                  }`}
                >
                  {stage.number}
                </span>
                <span className="mono text-[0.66rem] uppercase tracking-[0.14em] text-secondary-dark">
                  Stage {stage.number}
                </span>
              </div>
              <h3 className="relative mt-5 text-xl font-extrabold text-ink">{stage.title}</h3>
              <p className="relative mt-2 text-[0.98rem] font-bold leading-snug text-ink/80">{stage.headline}</p>
              <p className="relative mt-3 max-w-3xl text-[0.95rem] leading-relaxed text-muted">{stage.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
