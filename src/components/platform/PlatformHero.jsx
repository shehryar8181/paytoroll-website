import GlobalPortalShot from "@/components/product/GlobalPortalShot";
import ButtonLink from "@/components/ui/ButtonLink";
import Icon from "@/components/ui/Icon";
import PageHero from "@/components/ui/PageHero";

function HeroVisual() {
  return (
    <div className="relative pb-10 pt-6 sm:px-6">
      <GlobalPortalShot />

      <div data-parallax="-30" className="absolute -left-10 -top-7 hidden sm:block">
        <div className="glass flex animate-[float-y_7s_ease-in-out_infinite] items-center gap-3 rounded-2xl px-4 py-3">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-secondary/15 text-secondary-dark">
            <Icon name="building" className="h-4 w-4" />
          </span>
          <div>
            <p className="mono text-[0.58rem] uppercase tracking-[0.14em] text-muted">Workspace 02</p>
            <p className="text-sm font-extrabold text-ink">Organization Portal</p>
          </div>
        </div>
      </div>

      <div data-parallax="40" className="absolute -bottom-12 -right-10 hidden sm:block">
        <div className="glass flex animate-[float-y_8s_ease-in-out_infinite_reverse] items-center gap-3 rounded-2xl px-4 py-3">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-white">
            <Icon name="user" className="h-4 w-4" />
          </span>
          <div>
            <p className="mono text-[0.58rem] uppercase tracking-[0.14em] text-muted">Workspace 03</p>
            <p className="text-sm font-extrabold text-ink">Employee Self-Service</p>
          </div>
          <span className="ml-1 h-2 w-2 animate-pulse rounded-full bg-success" />
        </div>
      </div>
    </div>
  );
}

export default function PlatformHero() {
  return (
    <PageHero
      eyebrow="The PaytoRoll platform"
      title="One platform. Three connected workspaces."
      visual={<HeroVisual />}
      actions={
        <>
          <ButtonLink href="/request-a-demo">Request a demo</ButtonLink>
          <ButtonLink href="/how-it-works" variant="secondary">
            Explore how PaytoRoll works
          </ButtonLink>
        </>
      }
    >
      <p>
        Payroll involves more than one team. Providers manage client
        organizations, HR and finance teams manage employee and payroll
        information, and employees need access to their own records and
        services.
      </p>
      <p>
        PaytoRoll brings these responsibilities together through three
        connected workspaces: Global Portal, Organization Portal and Employee
        Self-Service.
      </p>
      <p>
        Each workspace is designed around the people who use it, while
        remaining part of the same payroll environment.
      </p>
    </PageHero>
  );
}
