import InView from "@/components/motion/InView";
import ButtonLink from "@/components/ui/ButtonLink";
import Section from "@/components/ui/Section";
import StepList from "@/components/ui/StepList";
import { CYCLE_STAGES } from "@/content/cycle";
import { PROCESS_ITEMS } from "@/content/pay-groups";

const OWNERS = ["AK", "JM", "RS", "RS", "LT", "LT", "JM", null, "AK", "TP"];
const OWNER_TONES = {
  AK: "bg-primary",
  JM: "bg-violet",
  RS: "bg-secondary",
  LT: "bg-ink",
  TP: "bg-warning",
};

export default function ProcessSection() {
  return (
    <Section
      tone="tint"
      wide
      eyebrow="Process ownership"
      title="Define how each pay group moves through payroll."
      lead="Not every payroll population necessarily needs the same processing activities or responsibilities. The pay-group process configuration is designed to let the organization define how the payroll cycle applies to that group."
    >
      <div className="mt-14 grid items-start gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <InView threshold={0.25} data-reveal="scale" className="lg:sticky lg:top-28">
          <div className="shot-frame p-2">
            <div className="flex items-center justify-between px-4 py-3">
              <div>
                <p className="mono text-[0.6rem] uppercase tracking-[0.14em] text-muted">UK Salaried · Process</p>
                <p className="text-base font-extrabold text-ink">Applicable stages</p>
              </div>
              <span className="mono rounded-full bg-secondary/15 px-2.5 py-1 text-[0.6rem] font-semibold text-secondary-dark">
                9 of 10 enabled
              </span>
            </div>
            <ul className="grid gap-0.5 rounded-[1rem] bg-page p-2">
              {CYCLE_STAGES.map((stage, index) => {
                const owner = OWNERS[index];
                const delay = { transitionDelay: `${250 + index * 90}ms` };
                return (
                  <li
                    key={stage.n}
                    className="flex items-center gap-3 rounded-xl px-3 py-2 transition-colors duration-300 hover:bg-white"
                  >
                    <span className="mono w-5 text-[0.62rem] text-muted">{String(stage.n).padStart(2, "0")}</span>
                    <span className={`flex-1 text-[0.8rem] font-bold ${owner ? "text-ink" : "text-muted/60 line-through"}`}>
                      {stage.name}
                    </span>
                    {owner ? (
                      <span
                        className={`mono grid h-6 w-6 scale-0 place-items-center rounded-full text-[0.52rem] text-white transition-transform duration-500 ease-[var(--ease-spring)] group-data-[inview=true]/inview:scale-100 ${OWNER_TONES[owner]}`}
                        style={delay}
                      >
                        {owner}
                      </span>
                    ) : (
                      <span className="h-6 w-6" />
                    )}
                    <span
                      className={`relative h-5 w-9 rounded-full bg-ink/10 transition-colors duration-500 ${
                        owner ? "group-data-[inview=true]/inview:bg-secondary" : ""
                      }`}
                      style={delay}
                    >
                      <span
                        className={`absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform duration-500 ease-[var(--ease-spring)] ${
                          owner ? "group-data-[inview=true]/inview:translate-x-4" : ""
                        }`}
                        style={delay}
                      />
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </InView>

        <div>
          <StepList steps={PROCESS_ITEMS} className="lg:mt-0" />
          <p className="mt-8 text-[0.95rem] leading-relaxed text-muted">
            This provides a way to organize the payroll process around the
            selected population rather than applying an identical sequence of
            tasks to every group.
          </p>
          <ButtonLink href="/payroll-cycle" variant="ghost" className="mt-5">
            Explore the ten-stage payroll cycle →
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
