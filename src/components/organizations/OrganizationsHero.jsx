import OrganizationPortalShot from "@/components/product/OrganizationPortalShot";
import ButtonLink from "@/components/ui/ButtonLink";
import Icon from "@/components/ui/Icon";
import PageHero from "@/components/ui/PageHero";

function HeroVisual() {
  return (
    <div className="relative">
      <OrganizationPortalShot />

      <div data-parallax="40" className="absolute -left-6 -top-8 hidden sm:block">
        <div className="glass flex animate-[float-y_7s_ease-in-out_infinite] items-center gap-3 rounded-2xl p-3.5 pr-5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-success/15 text-success">
            <Icon name="check" className="h-4 w-4" strokeWidth={2.6} />
          </span>
          <div>
            <p className="text-sm font-extrabold text-ink">Payroll approved</p>
            <p className="mono text-[0.62rem] uppercase tracking-[0.12em] text-muted">Your sign-off</p>
          </div>
        </div>
      </div>

      <div data-parallax="70" className="absolute -bottom-14 -right-10 hidden sm:block">
        <div className="glass flex animate-[float-y_8s_ease-in-out_infinite_reverse] items-center gap-3 rounded-2xl p-3.5 pr-5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-white">
            <Icon name="lock" className="h-4 w-4" />
          </span>
          <div>
            <p className="text-sm font-extrabold text-ink">Employer control</p>
            <p className="mono text-[0.62rem] uppercase tracking-[0.12em] text-muted">Retained</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function OrganizationsHero() {
  return (
    <PageHero
      eyebrow="Payroll for organizations"
      title="Your people. Your payroll. Your control."
      visual={<HeroVisual />}
      actions={
        <>
          <ButtonLink href="/request-a-demo">Request a demo</ButtonLink>
          <ButtonLink href="/platform" variant="secondary">
            Explore the PaytoRoll platform
          </ButtonLink>
        </>
      }
    >
      <p>
        Managing payroll means keeping employee information, compensation,
        approvals and financial records organized while making sure the right
        people are involved at every stage.
      </p>
      <p>
        PaytoRoll gives organizations a connected environment for managing
        people and payroll operations, with the flexibility to process payroll
        using their own team or engage PaytoRoll’s specialists to handle
        processing.
      </p>
      <p>
        Keep ownership of your employee information and approval
        responsibilities while choosing how payroll gets managed.
      </p>
    </PageHero>
  );
}
