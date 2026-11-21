import ProductFrame from "@/components/product/ProductFrame";
import ButtonLink from "@/components/ui/ButtonLink";
import Icon from "@/components/ui/Icon";
import PageHero from "@/components/ui/PageHero";

const PERMISSIONS = [
  ["People module", "users", "on"],
  ["Employee particulars", "user", "on"],
  ["Bank details", "card", "locked"],
  ["Payroll approval", "check", "on"],
];

function Toggle() {
  return (
    <span className="relative h-5 w-9 shrink-0 rounded-full bg-secondary">
      <span className="absolute left-0.5 top-0.5 h-4 w-4 translate-x-4 rounded-full bg-white shadow" />
    </span>
  );
}

function HeroVisual() {
  return (
    <div className="relative pb-8 sm:pr-6">
      <ProductFrame title="Users · Role groups">
        <div className="flex items-center gap-3 rounded-2xl border border-line bg-page px-3.5 py-3">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-[linear-gradient(135deg,var(--primary),var(--violet))] text-xs font-black text-white">
            PA
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-extrabold text-ink">Payroll approver</p>
            <p className="mono text-[0.62rem] text-muted">Role group · 2 businesses</p>
          </div>
          <span className="rounded-full bg-primary/10 px-2.5 py-1 text-[0.62rem] font-bold text-primary">
            +1 override
          </span>
        </div>

        <ul className="mt-3 grid gap-2">
          {PERMISSIONS.map(([label, icon, state]) => {
            const locked = state === "locked";
            return (
              <li
                key={label}
                className={`flex items-center gap-3 rounded-xl border px-3 py-2.5 ${
                  locked ? "border-dashed border-primary/30 bg-primary/[0.03]" : "border-line bg-white"
                }`}
              >
                <span
                  className={`grid h-8 w-8 place-items-center rounded-lg ${
                    locked ? "bg-primary/10 text-primary" : "bg-secondary/12 text-secondary-dark"
                  }`}
                >
                  <Icon name={icon} className="h-4 w-4" />
                </span>
                <span className="flex-1 text-sm font-bold text-ink">{label}</span>
                {locked ? (
                  <span className="flex items-center gap-2">
                    <span className="mono select-none text-xs tracking-[0.2em] text-muted blur-[3px]">
                      ••••4821
                    </span>
                    <Icon name="lock" className="h-4 w-4 text-primary" />
                  </span>
                ) : (
                  <Toggle />
                )}
              </li>
            );
          })}
        </ul>

        <div className="mt-3 flex items-center justify-between gap-3 rounded-xl bg-ink px-3.5 py-2.5 text-white">
          <span className="flex items-center gap-2 text-xs font-bold">
            <Icon name="clock" className="h-3.5 w-3.5 text-[#c45bc2]" />
            Audit log
          </span>
          <span className="mono text-[0.6rem] text-white/60">before → after recorded</span>
        </div>
      </ProductFrame>

      <div data-parallax="-30" className="absolute -right-10 -top-7 hidden sm:block">
        <div className="glass flex animate-[float-y_7s_ease-in-out_infinite] items-center gap-2.5 rounded-2xl px-3.5 py-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-xl bg-success/15 text-[#0b8a62]">
            <Icon name="shield" className="h-4 w-4" />
          </span>
          <span className="text-xs font-extrabold text-ink">MFA verified</span>
        </div>
      </div>
      <div data-parallax="35" className="absolute -bottom-14 -left-10 hidden sm:block">
        <div className="glass flex animate-[float-y_8s_ease-in-out_infinite_reverse] items-center gap-2.5 rounded-2xl px-3.5 py-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-xl bg-violet/10 text-violet">
            <Icon name="link" className="h-4 w-4" />
          </span>
          <span className="text-xs font-extrabold text-ink">Delegate access</span>
        </div>
      </div>
    </div>
  );
}

export default function SecurityHero() {
  return (
    <PageHero
      eyebrow="Access, permissions & control"
      title="Give every user access to the work they are responsible for."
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
        Payroll information involves different people, organizations and
        responsibilities. Provider staff, HR teams, payroll administrators,
        finance users, managers and employees do not all need access to the
        same information.
      </p>
      <p>
        PaytoRoll provides controls for organizing user roles, permissions,
        business access, delegation and recorded activity across its connected
        workspaces.
      </p>
      <p>
        Define what users can access, manage how responsibilities are assigned
        and maintain visibility into changes recorded across the platform.
      </p>
    </PageHero>
  );
}
