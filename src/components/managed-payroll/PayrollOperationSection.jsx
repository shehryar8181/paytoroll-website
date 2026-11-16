import CycleWheel from "@/components/motion/CycleWheel";
import ButtonLink from "@/components/ui/ButtonLink";
import { CYCLE_STAGES } from "@/content/managed-payroll";

const STAGES = CYCLE_STAGES.map((stage) => ({
  n: Number(stage.number),
  name: stage.title,
  summary: stage.body,
}));

export default function PayrollOperationSection() {
  return (
    <section className="sheet relative bg-white">
      <CycleWheel
        stages={STAGES}
        intro={
          <div>
            <p className="eyebrow">Ten-stage payroll cycle</p>
            <h2 className="section-title mt-5">
              Every payroll period follows a structured process.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted md:text-lg">
              PaytoRoll’s payroll operating model organizes the work into ten
              stages, from preparation through statutory filing.
            </p>
          </div>
        }
      />
      <div className="container-wide flex flex-col items-start justify-between gap-6 border-t border-line pb-16 pt-10 md:flex-row md:items-center">
        <p className="max-w-2xl text-base leading-relaxed text-muted">
          Each stage can be organized around its relevant activities,
          responsibilities and due dates. People assigned to a stage can
          collaborate on the associated work.
        </p>
        <ButtonLink href="/payroll-cycle" variant="ghost" className="shrink-0">
          Explore the payroll cycle →
        </ButtonLink>
      </div>
    </section>
  );
}
