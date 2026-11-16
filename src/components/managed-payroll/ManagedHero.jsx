import { ServicesTeamVisual } from "@/components/how-it-works/ServicesTeamVisual";
import ButtonLink from "@/components/ui/ButtonLink";
import Icon from "@/components/ui/Icon";
import PageHero from "@/components/ui/PageHero";

const PIPELINE = [
  ["Prepared", "bg-secondary"],
  ["Reviewed", "bg-violet"],
  ["Approved", "bg-primary"],
];

function HeroVisual() {
  return (
    <div className="relative">
      <div
        aria-hidden
        className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-[radial-gradient(60%_60%_at_30%_20%,rgba(163,26,161,0.22),transparent_70%),radial-gradient(60%_60%_at_80%_90%,rgba(30,192,185,0.22),transparent_70%)] [mask-image:radial-gradient(closest-side,#000_55%,transparent)]"
      />
      <div data-tilt="4">
        <ServicesTeamVisual />
      </div>

      <div aria-hidden className="glass mt-4 flex items-center gap-2 rounded-2xl p-3">
        {PIPELINE.map(([label, dot], index) => (
          <div key={label} className="flex flex-1 items-center gap-2">
            <span className="flex flex-1 items-center gap-2 rounded-xl bg-white px-3 py-2 text-xs font-bold text-ink">
              <span className={`h-2 w-2 rounded-full ${dot}`} />
              {label}
            </span>
            {index < PIPELINE.length - 1 ? <Icon name="arrow" className="h-3.5 w-3.5 shrink-0 text-muted" /> : null}
          </div>
        ))}
      </div>

      <div data-parallax="50" className="absolute -right-5 -top-12 hidden sm:block">
        <div className="glass flex animate-[float-y_7s_ease-in-out_infinite] items-center gap-3 rounded-2xl p-3.5 pr-5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-secondary text-white">
            <Icon name="users" className="h-4 w-4" />
          </span>
          <div>
            <p className="text-sm font-extrabold text-ink">Specialist team</p>
            <p className="mono text-[0.62rem] uppercase tracking-[0.12em] text-muted">Processing</p>
          </div>
        </div>
      </div>

      <div data-parallax="80" className="absolute -bottom-14 -left-10 hidden sm:block">
        <div className="glass flex animate-[float-y_8s_ease-in-out_infinite_reverse] items-center gap-3 rounded-2xl p-3.5 pr-5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-white">
            <Icon name="shield" className="h-4 w-4" />
          </span>
          <div>
            <p className="text-sm font-extrabold text-ink">Client sign-off</p>
            <p className="mono text-[0.62rem] uppercase tracking-[0.12em] text-muted">Your authority</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ManagedHero() {
  return (
    <PageHero
      eyebrow="Payroll processing, managed by PaytoRoll"
      title="Your payroll, managed by our specialists. Your business stays in control."
      visual={<HeroVisual />}
      actions={
        <>
          <ButtonLink href="/request-a-demo">Discuss Managed Payroll</ButtonLink>
          <ButtonLink href="#how-it-works" variant="secondary">
            See How Managed Payroll Works
          </ButtonLink>
        </>
      }
    >
      <p>
        Payroll requires consistent coordination between employee information,
        compensation, calculations, reviews, approvals, payments and statutory
        obligations.
      </p>
      <p>
        With PaytoRoll Managed Services, our payroll team takes responsibility
        for the processing operation while your organization retains ownership
        of its employee information, payroll approval, payment authorization
        and employer responsibilities.
      </p>
      <p>
        You get a dedicated payroll operating arrangement supported by the
        PaytoRoll platform, with defined responsibilities throughout the payroll
        cycle.
      </p>
    </PageHero>
  );
}
