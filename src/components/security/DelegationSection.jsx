import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import FeatureGrid from "@/components/security/FeatureGrid";
import { DELEGATION_ITEMS } from "@/content/security";

function Person({ initials, role, label, gradient, children }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3.5 shadow-[var(--shadow-md)]">
      <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-br text-xs font-black text-white ${gradient}`}>
        {initials}
      </span>
      <div className="min-w-0">
        <p className="mono text-[0.58rem] uppercase tracking-[0.14em] text-muted">{label}</p>
        <p className="truncate text-sm font-extrabold text-ink">{role}</p>
        {children}
      </div>
    </div>
  );
}

function DelegationFlow() {
  return (
    <div
      aria-hidden
      data-reveal="clip"
      className="relative mt-14 overflow-hidden rounded-[1.75rem] border border-line bg-white/70 p-6 backdrop-blur md:p-8"
    >
      <div className="bg-dots mask-radial absolute inset-0 opacity-50" />
      <div className="relative grid items-center gap-5 md:grid-cols-[1fr_auto_1fr]">
        <Person initials="FD" label="User" role="Finance director" gradient="from-primary to-violet" />

        <div className="flex flex-col items-center gap-2">
          <div className="relative hidden h-0.5 w-40 overflow-hidden rounded-full bg-line md:block">
            <span className="absolute inset-0 -translate-x-full animate-[shimmer_2.4s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-violet to-transparent" />
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border border-violet/25 bg-violet/10 px-3.5 py-1.5 text-xs font-extrabold text-violet">
            <Icon name="link" className="h-3.5 w-3.5" />
            Acts on behalf
          </span>
        </div>

        <Person initials="ES" label="Delegate" role="Executive secretary" gradient="from-secondary to-secondary-dark">
          <span className="mt-1.5 flex flex-wrap gap-1.5">
            <span className="inline-flex items-center gap-1 rounded-full bg-success/15 px-2 py-0.5 text-[0.6rem] font-bold text-[#0b8a62]">
              <Icon name="plus" className="h-2.5 w-2.5" strokeWidth={3} />
              Approvals
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-error/10 px-2 py-0.5 text-[0.6rem] font-bold text-error">
              <Icon name="lock" className="h-2.5 w-2.5" strokeWidth={2.6} />
              Bank details
            </span>
          </span>
        </Person>
      </div>
    </div>
  );
}

export default function DelegationSection() {
  return (
    <Section
      tone="tint"
      wide
      eyebrow="Delegated access"
      title="Keep authorized work moving when responsibilities are delegated."
      lead="Some organizational arrangements require one person to act on behalf of another. PaytoRoll supports delegate or secretary access within the organization environment."
    >
      <DelegationFlow />
      <FeatureGrid
        items={DELEGATION_ITEMS.map((item, index) => ({ ...item, icon: index === 0 ? "link" : "settings" }))}
        cols="2"
      />
      <p className="mt-8 flex max-w-3xl items-start gap-3 text-base font-bold leading-relaxed text-ink">
        <Icon name="shield" className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
        This makes delegated access a distinct permission arrangement rather
        than simply sharing another person’s account.
      </p>
    </Section>
  );
}
