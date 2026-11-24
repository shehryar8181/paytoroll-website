import CycleScene from "@/components/home/CycleScene";
import ButtonLink from "@/components/ui/ButtonLink";
import Icon from "@/components/ui/Icon";
import { CYCLE_STAGES } from "@/content/cycle";
import { CYCLE_FACTS } from "@/content/home";

export default function PayrollCycleSection() {
  return (
    <section className="theme-dark relative mx-2 mt-15 overflow-clip rounded-[1.75rem] !bg-[#24101f] md:mx-[1vw] md:mt-[6vw] md:rounded-[2.2vw]">
      <CycleScene
        stages={CYCLE_STAGES}
        intro={
          <>
            <p className="eyebrow">Payroll cycle</p>
            <h2 className="section-title mt-5">
              From preparation to filing, <span className="title-accent">a defined process at every stage.</span>
            </h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-white/65">
              Payroll involves more than calculating salaries. PaytoRoll is
              designed around ten stages, helping teams understand the work,
              responsibilities and outputs involved throughout a payroll cycle.
            </p>
          </>
        }
      />

      <div className="relative border-t border-white/10">
        <div className="container-wide flex flex-col items-start justify-between gap-6 py-9 md:flex-row md:items-center md:gap-10">
          <div className="flex max-w-2xl items-center gap-5">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white text-primary">
              <Icon name="users" className="h-5 w-5" />
            </span>
            <div>
              <p className="text-lg font-medium tracking-[-0.02em] text-white">Built around your pay groups</p>
              <p className="mt-1.5 text-[0.95rem] leading-relaxed text-white/65">
                Each pay group can have its own processing team, activities,
                calendar and data checks. {CYCLE_FACTS[0]}
              </p>
            </div>
          </div>
          <ButtonLink href="/payroll-cycle" variant="inverse" className="shrink-0">
            Explore the payroll cycle
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
