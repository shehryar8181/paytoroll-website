import CycleWheel from "@/components/motion/CycleWheel";
import ButtonLink from "@/components/ui/ButtonLink";
import { CYCLE_STAGES } from "@/content/cycle";
import { CYCLE_FACTS } from "@/content/home";

export default function PayrollCycleSection() {
  return (
    <section className="sheet relative bg-white">
      <CycleWheel
        stages={CYCLE_STAGES}
        intro={
          <div>
            <p className="eyebrow">Payroll cycle</p>
            <h2 className="section-title mt-5">
              From preparation to filing, with a defined process at every stage.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted md:text-lg">
              Payroll involves more than calculating salaries. PaytoRoll is designed
              around ten stages, helping teams understand the work,
              responsibilities and outputs involved throughout a payroll cycle.
            </p>
          </div>
        }
      />
      <div className="container-wide flex flex-col items-start justify-between gap-6 border-t border-line pb-16 pt-10 md:flex-row md:items-center">
        <p className="max-w-2xl text-base leading-relaxed text-muted">
          Each pay group can have its own processing team, activities, calendar
          and data checks. {CYCLE_FACTS[0]}
        </p>
        <ButtonLink href="/payroll-cycle">Explore the payroll cycle</ButtonLink>
      </div>
    </section>
  );
}
