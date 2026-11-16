import GlobalPortalShot from "@/components/product/GlobalPortalShot";
import HeroFit from "@/components/ui/HeroFit";
import ButtonLink from "@/components/ui/ButtonLink";
import Icon from "@/components/ui/Icon";
import Marquee from "@/components/ui/Marquee";

const CAPABILITIES = [
  ["globe", "Global Portal"],
  ["building", "Organization Portal"],
  ["user", "Employee Self-Service"],
  ["clock", "Ten-stage payroll cycle"],
  ["layers", "Multi-entity operations"],
  ["file", "Configurable tax regimes"],
  ["flow", "Workflows & approvals"],
  ["chart", "Finance & reporting"],
  ["shield", "Role-based access"],
];

const AUDIENCES = ["Payroll providers", "In-house payroll teams", "Managed payroll"];

export default function HeroSection() {
  return (
    <section
      data-hero
      className="relative flex min-h-svh flex-col overflow-hidden pt-[calc(var(--header-h)+1.75rem)]"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="bg-grid mask-radial absolute inset-0" />
        <div className="orb -right-24 top-10 h-[34rem] w-[34rem] animate-[float-y_10s_ease-in-out_infinite] bg-primary/25" />
        <div className="orb -left-40 top-1/3 h-[30rem] w-[30rem] animate-[float-y_12s_ease-in-out_infinite_reverse] bg-secondary/25" />
        <div className="orb left-1/3 top-0 h-64 w-64 bg-violet/15" />
      </div>

      <HeroFit className="container-wide grid items-center gap-16 py-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p data-hero-item className="eyebrow">
            Payroll software & managed services
          </p>

          <h1 data-hero-item className="display-title mt-6">
            <span className="split-line">
              <span data-line className="inline-block">
                Payroll operations.
              </span>
            </span>
            <span className="split-line">
              <span data-line className="relative inline-block">
                <span className="text-gradient">Your way.</span>
                <svg
                  aria-hidden
                  viewBox="0 0 300 24"
                  preserveAspectRatio="none"
                  className="absolute -bottom-1 left-0 h-4 w-full text-secondary"
                >
                  <path
                    d="M3 18 C 70 4, 160 4, 297 14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="5"
                    strokeLinecap="round"
                    className="[stroke-dasharray:320] [stroke-dashoffset:320] animate-[draw-line_1.4s_1.4s_var(--ease-out)_forwards]"
                  />
                </svg>
              </span>
            </span>
          </h1>

          <p data-hero-item className="mt-6 max-w-xl text-base leading-relaxed text-ink/80 md:text-lg">
            Manage payroll with your own team, have PaytoRoll’s specialists
            process it for you, or give your payroll bureau the tools to serve
            its clients.
          </p>
          <p data-hero-item className="mt-4 max-w-xl text-base leading-relaxed text-muted">
            PaytoRoll connects payroll teams, organizations and employees through
            one structured platform for multi-entity payroll operations.
          </p>

          <div data-hero-item className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/request-a-demo" className="min-h-14 px-7 text-base">
              Request a demo
            </ButtonLink>
            <ButtonLink href="/platform" variant="secondary" className="min-h-14 px-7 text-base">
              Explore the platform
            </ButtonLink>
          </div>

          <div data-hero-item className="mt-7">
            <p className="text-sm text-muted">
              For payroll providers, in-house payroll teams and organizations that
              want a managed payroll service.
            </p>
            <div className="mt-3 flex flex-wrap gap-2" aria-hidden>
              {AUDIENCES.map((audience, index) => (
                <span
                  key={audience}
                  className="glass inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold text-ink"
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      ["bg-primary", "bg-violet", "bg-secondary"][index]
                    }`}
                  />
                  {audience}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div data-hero-item data-reveal="scale" className="relative hidden lg:block lg:pl-6">
          <div data-parallax="-30">
            <GlobalPortalShot />
          </div>

          <div data-parallax="40" className="absolute -left-12 -top-10 hidden md:block">
          <div className="glass w-56 animate-[float-y_6s_ease-in-out_infinite] rounded-2xl p-3.5">
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-success/15 text-success">
                <Icon name="check" className="h-4 w-4" strokeWidth={2.6} />
              </span>
              <div>
                <p className="text-xs font-extrabold text-ink">Payroll results</p>
                <p className="mono text-[0.62rem] text-muted">Sent to approvers</p>
              </div>
            </div>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-ink/5">
              <div className="h-full w-full origin-left animate-[bar-grow-x_2.4s_1.6s_var(--ease-out)_both] rounded-full bg-[image:var(--grad-brand)]" />
            </div>
          </div>
          </div>

          <div data-parallax="70" className="absolute -bottom-8 right-2 hidden md:block lg:-right-6">
          <div className="glass flex animate-[float-y_7s_ease-in-out_infinite_reverse] items-center gap-3 rounded-2xl px-4 py-3">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary/10 text-primary">
              <Icon name="globe" className="h-4 w-4" />
            </span>
            <div className="mono flex gap-1 text-[0.7rem] font-medium">
              {["EN", "العربية", "ไทย"].map((lang, index) => (
                <span
                  key={lang}
                  className={`rounded-full px-2 py-1 ${index === 0 ? "bg-ink text-white" : "text-muted"}`}
                >
                  {lang}
                </span>
              ))}
            </div>
          </div>
          </div>

          <div data-parallax="20" className="absolute -right-3 -top-6 hidden lg:block">
            <div className="relative h-24 w-24 animate-[spin-slow_20s_linear_infinite] rounded-full border border-dashed border-primary/30">
              <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-primary shadow-[0_0_20px_var(--primary)]" />
            </div>
          </div>
        </div>
      </HeroFit>

      <div data-hero-item className="relative mt-4 shrink-0 border-y border-line/80 bg-white/60 py-4">
        <Marquee
          items={CAPABILITIES}
          duration={45}
          gap="2.5rem"
          renderItem={([icon, label]) => (
            <span className="flex items-center gap-3 text-sm font-bold text-ink/70">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-primary shadow-[var(--shadow-sm)]">
                <Icon name={icon} className="h-4 w-4" />
              </span>
              {label}
              <span className="ml-7 text-primary/40">✦</span>
            </span>
          )}
        />
      </div>
    </section>
  );
}
