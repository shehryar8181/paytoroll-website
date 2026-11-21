import BulletList from "@/components/ui/BulletList";
import ButtonLink from "@/components/ui/ButtonLink";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { MANAGED_OURS, MANAGED_YOURS } from "@/content/home";

export default function ManagedPayrollSection() {
  return (
    <Section
      wide
      eyebrow="Managed payroll"
      title="We manage the processing. You retain control."
      className="pt-15 md:pt-[6vw]"
      aside={
        <div className="space-y-4 text-base leading-relaxed text-muted">
          <p>
            Outsourcing payroll does not mean giving up control of important
            business decisions.
          </p>
          <p>
            With PaytoRoll Managed Services, our payroll team takes ownership of
            the processing work while your organization retains its approval
            responsibilities.
          </p>
        </div>
      }
    >
      <div className="relative mt-14 grid gap-4 lg:grid-cols-2 lg:gap-6">
        <div
          aria-hidden
          className="absolute left-1/2 top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 lg:block"
        >
          <span className="relative grid h-16 w-16 place-items-center rounded-full border-4 border-page bg-[image:var(--grad-brand)] text-white shadow-[var(--shadow-md)]">
            <span className="absolute inset-0 animate-ping rounded-full bg-primary/20 [animation-duration:2.6s]" />
            <Icon name="link" className="h-6 w-6" />
          </span>
        </div>

        <div className="surface overflow-hidden p-7 md:p-10">
          <div aria-hidden className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-secondary/10" />
          <div className="relative flex items-center gap-4">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-secondary text-white">
              <Icon name="users" />
            </span>
            <div>
              <p className="mono text-[0.66rem] uppercase tracking-[0.14em] text-secondary-dark">Processing</p>
              <h3 className="text-xl font-extrabold text-ink">PaytoRoll’s team handles</h3>
            </div>
          </div>
          <div className="relative mt-7">
            <BulletList items={MANAGED_OURS} tone="secondary" />
          </div>
        </div>

        <div className="surface overflow-hidden p-7 md:p-10">
          <div aria-hidden className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-primary/10" />
          <div className="relative flex items-center gap-4">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primary text-white">
              <Icon name="shield" />
            </span>
            <div>
              <p className="mono text-[0.66rem] uppercase tracking-[0.14em] text-primary">Control</p>
              <h3 className="text-xl font-extrabold text-ink">Your organization retains</h3>
            </div>
          </div>
          <div className="relative mt-7">
            <BulletList items={MANAGED_YOURS} tone="primary" />
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-col bg-grad-deep items-start justify-between gap-6 rounded-3xl p-6 md:flex-row md:items-center">
        <p className="flex max-w-3xl items-start gap-3 text-[0.95rem] text-zinc-300">
          <Icon name="globe" className="mt-0.5 h-5 w-5 shrink-0 text-white" />
          An optional in-country tax partner can also participate in local tax and
          filing activities where the operating arrangement requires it.
        </p>
        <ButtonLink href="/solutions/managed-payroll" variant="inverse" className="shrink-0">
          Learn about managed payroll services
        </ButtonLink>
      </div>
    </Section>
  );
}
