import GlobalPortalShot from "@/components/product/GlobalPortalShot";
import ButtonLink from "@/components/ui/ButtonLink";
import Icon from "@/components/ui/Icon";
import PageHero from "@/components/ui/PageHero";

function HeroVisual() {
  return (
    <div className="relative">
      <GlobalPortalShot />

      <div data-parallax="45" className="absolute -left-6 -top-10 hidden sm:block">
        <div className="glass flex animate-[float-y_7s_ease-in-out_infinite] items-center gap-3 rounded-2xl p-3.5 pr-5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-secondary text-white">
            <Icon name="link" className="h-4 w-4" />
          </span>
          <div>
            <p className="text-sm font-extrabold text-ink">Connected</p>
            <p className="mono text-[0.62rem] uppercase tracking-[0.12em] text-muted">Organization Portal</p>
          </div>
        </div>
      </div>

      <div data-parallax="80" className="absolute -bottom-14 -right-10 hidden sm:block">
        <div className="glass w-52 animate-[float-y_8s_ease-in-out_infinite_reverse] rounded-2xl p-4">
          <div className="flex items-center justify-between">
            <span className="mono text-[0.6rem] uppercase tracking-[0.14em] text-muted">Portfolio</span>
            <Icon name="building" className="h-4 w-4 text-primary" />
          </div>
          <div className="mt-3 flex -space-x-2">
            {["from-primary to-violet", "from-secondary to-secondary-dark", "from-violet to-secondary", "from-[#d03f9e] to-primary"].map(
              (gradient) => (
                <span key={gradient} className={`h-8 w-8 rounded-full border-2 border-white bg-gradient-to-br ${gradient}`} />
              ),
            )}
          </div>
          <p className="mt-2 text-sm font-extrabold text-ink">Client organizations</p>
        </div>
      </div>
    </div>
  );
}

export default function ProvidersHero() {
  return (
    <PageHero
      eyebrow="Payroll software for service providers"
      title="Manage more payroll clients from one connected platform."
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
        Running a payroll service means coordinating multiple client
        organizations, legal entities, employees, payroll teams and local
        requirements.
      </p>
      <p>
        PaytoRoll gives payroll providers a central workspace to manage their
        client portfolio, configure shared payroll structures, coordinate
        processing teams and work directly inside client organizations.
      </p>
      <p>
        Whether you operate a payroll bureau, provide outsourced payroll
        services or manage payroll operations as part of a wider employment
        service, PaytoRoll provides a connected environment for your
        operations.
      </p>
    </PageHero>
  );
}
