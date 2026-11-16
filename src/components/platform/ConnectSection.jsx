import GlobalPortalShot from "@/components/product/GlobalPortalShot";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import StepList from "@/components/ui/StepList";
import { CONNECT_STEPS } from "@/content/platform";

function Bridge() {
  return (
    <div
      aria-hidden
      data-reveal="clip"
      className="card-soft relative mt-14 grid items-center gap-4 overflow-hidden p-5 sm:grid-cols-[auto_1fr_auto] md:p-6"
    >
      <div className="bg-dots absolute inset-0 opacity-50" />
      <div className="relative flex items-center gap-3 rounded-2xl bg-ink px-4 py-3 text-white shadow-[var(--shadow-md)]">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary">
          <Icon name="globe" className="h-4 w-4" />
        </span>
        <div>
          <p className="mono text-[0.58rem] uppercase tracking-[0.14em] text-white/55">Provider</p>
          <p className="text-sm font-extrabold">Global Portal</p>
        </div>
      </div>

      <div className="relative hidden h-12 items-center sm:flex">
        <div className="relative h-0.5 w-full overflow-hidden rounded-full bg-line">
          <span className="absolute inset-0 -translate-x-full animate-[shimmer_2.6s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-primary to-transparent" />
        </div>
        <span className="absolute left-1/2 top-1/2 inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full border border-primary/25 bg-white px-3.5 py-1.5 text-xs font-extrabold text-primary shadow-[var(--shadow-sm)]">
          <Icon name="link" className="h-3.5 w-3.5" />
          Connect
          <Icon name="arrow" className="h-3 w-3" strokeWidth={2.4} />
        </span>
      </div>

      <div className="relative flex items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3 shadow-[var(--shadow-md)]">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-secondary/15 text-secondary-dark">
          <Icon name="building" className="h-4 w-4" />
        </span>
        <div>
          <p className="mono text-[0.58rem] uppercase tracking-[0.14em] text-muted">Client business</p>
          <p className="text-sm font-extrabold text-ink">Organization Portal</p>
        </div>
        <span className="ml-2 h-2 w-2 animate-pulse rounded-full bg-success" />
      </div>
    </div>
  );
}

export default function ConnectSection() {
  return (
    <Section
      id="connect"
      wide
      eyebrow="Connected provider operations"
      title="Move between client organizations without losing your provider workspace."
      lead="Payroll providers often manage several client organizations and legal entities. Their teams need to work within a client’s organization while retaining access to their broader provider operations."
      aside={
        <p className="border-l-2 border-primary pl-5 text-base font-semibold leading-relaxed text-ink">
          PaytoRoll’s Connect experience bridges the Global Portal and Organization
          Portal.
        </p>
      }
    >
      <Bridge />

      <div className="mt-6 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        <StepList steps={CONNECT_STEPS} className="!mt-6" />
        <div className="space-y-5 lg:sticky lg:top-28 lg:mt-6 lg:self-start">
          <GlobalPortalShot showCaption={false} />
          <div className="surface flex gap-4 p-6">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-[image:var(--grad-brand)] text-white">
              <Icon name="flow" className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-lg font-extrabold text-ink">One connected workflow</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">
                Provider operations remain centralized, while the actual work takes
                place in the relevant organization context.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
