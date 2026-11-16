import CycleShot from "@/components/product/CycleShot";
import ButtonLink from "@/components/ui/ButtonLink";
import Icon from "@/components/ui/Icon";
import PageHero from "@/components/ui/PageHero";

export default function CycleHero() {
  return (
    <PageHero
      eyebrow="Payroll operations"
      title="Every payroll cycle has a process. Make every stage count."
      actions={
        <>
          <ButtonLink href="/request-a-demo">Request a demo</ButtonLink>
          <ButtonLink href="#ten-stages" variant="secondary">
            Explore the ten stages
          </ButtonLink>
        </>
      }
      visual={
        <div className="relative lg:pl-6">
          <div data-parallax="-24">
            <CycleShot />
          </div>

          <div data-parallax="40" className="absolute -left-4 -top-8 hidden md:block lg:-left-8">
            <div className="glass w-56 animate-[float-y_6s_ease-in-out_infinite] rounded-2xl p-3.5">
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary/10 text-primary">
                  <Icon name="clock" className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-extrabold text-ink">Stage 03 · Approval</p>
                  <p className="mono text-[0.62rem] text-muted">In progress</p>
                </div>
              </div>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-ink/5">
                <div className="h-full w-[30%] origin-left animate-[bar-grow-x_2s_1.4s_var(--ease-out)_both] rounded-full bg-[image:var(--grad-brand)]" />
              </div>
            </div>
          </div>

          <div data-parallax="64" className="absolute -bottom-14 right-2 hidden md:block lg:-right-10">
            <div className="glass flex animate-[float-y_7s_ease-in-out_infinite_reverse] items-center gap-3 rounded-2xl px-4 py-3">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-success/15 text-success">
                <Icon name="check" className="h-4 w-4" strokeWidth={2.6} />
              </span>
              <div>
                <p className="text-xs font-extrabold text-ink">Statutory filing</p>
                <p className="mono text-[0.62rem] text-muted">Filed · on time</p>
              </div>
            </div>
          </div>
        </div>
      }
    >
      <p>
        Payroll requires coordinated work across data preparation, calculations,
        reviews, approvals, payments, documents and statutory obligations.
      </p>
      <p>
        PaytoRoll’s ten-stage payroll cycle is designed to organize this work
        into a structured process, with defined activities, responsibilities,
        checks and outputs.
      </p>
      <p>
        From preparing employee inputs to tracking statutory filing activities,
        bring the work behind each payroll period into one connected operating
        environment.
      </p>
    </PageHero>
  );
}
