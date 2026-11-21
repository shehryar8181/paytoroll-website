import CycleWheel from "@/components/motion/CycleWheel";
import AccentTitle from "@/components/ui/AccentTitle";
import ButtonLink from "@/components/ui/ButtonLink";
import Icon from "@/components/ui/Icon";
import { CYCLE_STAGES } from "@/content/cycle";
import { CYCLE_FACTS } from "@/content/home";

export default function PayrollCycleSection() {
  return (
    <section className="container-wide relative">
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
        <div className="bg-dots absolute inset-0 opacity-25 [mask-image:radial-gradient(ellipse_at_75%_40%,black_18%,transparent_72%)]" />
      </div>

      <div className="relative">
        <CycleWheel
          stages={CYCLE_STAGES}
          intro={
            <div>
              <p className="eyebrow">Payroll cycle</p>
              <h2 className="section-title mt-5">
                <AccentTitle>
                  From preparation to filing, with a defined process at every stage.
                </AccentTitle>
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted md:text-md">
                Payroll involves more than calculating salaries. PaytoRoll is designed
                around ten stages, helping teams understand the work,
                responsibilities and outputs involved throughout a payroll cycle.
              </p>
            </div>
          }
        />
      </div>

      <div className="relative bg-grad-deep rounded-3xl">
        <div className="flex flex-col items-start justify-between gap-6 py-8 px-7 md:flex-row md:items-center md:gap-10">
          <div className="flex max-w-2xl items-center gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white text-ink ring-1 ring-line">
              <Icon name="users" className="h-5 w-5" />
            </span>
            <div>
              <p className="text-lg font-semibold tracking-[-0.02em] text-white">
                Built around your pay groups
              </p>
              <p className="mt-1.5 text-base leading-relaxed text-zinc-300">
                Each pay group can have its own processing team, activities, calendar
                and data checks. {CYCLE_FACTS[0]}
              </p>
            </div>
          </div>
          <ButtonLink href="/payroll-cycle" variant="inverse" className="shrink-0 self-stretch md:self-center">
            Explore the payroll cycle
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
