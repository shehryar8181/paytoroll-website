import BulletList from "@/components/ui/BulletList";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import {
  EMPLOYMENT_ITEMS,
  PERSONAL_ITEMS,
} from "@/content/people-and-pay";

function EffectiveTimeline({ segments }) {
  return (
    <div aria-hidden className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
      <div className="flex h-2 gap-1">
        {segments.map(([label, width, tone]) => (
          <span key={label} className={`h-full rounded-full ${tone}`} style={{ width }} />
        ))}
      </div>
      <div className="mono mt-2 flex gap-1 text-[0.58rem] text-white/50">
        {segments.map(([label, width]) => (
          <span key={label} className="truncate" style={{ width }}>
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function RecordsSection() {
  return (
    <Section
      tone="dark"
      wide
      eyebrow="Employee information"
      title="Maintain more than basic employee details."
      lead="Each employee has personal and employment information that supports their relationship with the organization and its payroll operation. PaytoRoll organizes these details into dedicated record areas."
    >
      <div className="mt-14 grid gap-4 lg:grid-cols-2 lg:gap-6">
        <article className="surface overflow-hidden p-7 md:p-9">
          <div aria-hidden className="absolute -right-16 -top-16 h-48 w-48 orb bg-primary/15" />
          <div className="relative flex items-center gap-4">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primary text-white">
              <Icon name="user" />
            </span>
            <div>
              <p className="mono text-[0.66rem] uppercase tracking-[0.14em] text-[#ef8bed]">Record area</p>
              <h3 className="text-xl font-extrabold text-ink">Personal information</h3>
            </div>
          </div>
          <p className="relative mt-6 text-[0.95rem] text-muted">Maintain:</p>
          <div className="relative mt-4">
            <BulletList items={PERSONAL_ITEMS} tone="primary" columns={2} />
          </div>
          <p className="relative mt-6 text-[0.95rem] leading-relaxed text-muted">
            Bank and wallet records support effective dating, allowing changes to
            be associated with their relevant start and end periods.
          </p>
          <EffectiveTimeline
            segments={[
              ["Bank A · Jan–Jun", "45%", "bg-white/20"],
              ["Bank B · Jul →", "55%", "bg-primary"],
            ]}
          />
        </article>

        <article className="surface overflow-hidden p-7 md:p-9">
          <div aria-hidden className="absolute -right-16 -top-16 h-48 w-48 orb bg-secondary/15" />
          <div className="relative flex items-center gap-4">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-secondary text-white">
              <Icon name="building" />
            </span>
            <div>
              <p className="mono text-[0.66rem] uppercase tracking-[0.14em] text-[#6fe3dd]">Record area</p>
              <h3 className="text-xl font-extrabold text-ink">Employment information</h3>
            </div>
          </div>
          <p className="relative mt-6 text-[0.95rem] leading-relaxed text-muted">
            Maintain information associated with the employee’s role and
            relationship with the organization. This includes:
          </p>
          <div className="relative mt-4">
            <BulletList items={EMPLOYMENT_ITEMS} columns={2} />
          </div>
          <p className="relative mt-6 text-[0.95rem] leading-relaxed text-muted">
            Employment information can also be effective-dated to preserve
            changes over time.
          </p>
          <EffectiveTimeline
            segments={[
              ["Analyst · 2024", "35%", "bg-white/20"],
              ["Senior · 2025", "30%", "bg-white/35"],
              ["Lead · 2026 →", "35%", "bg-secondary"],
            ]}
          />
        </article>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2 lg:gap-6">
        <article className="surface flex gap-5 p-6 md:p-7">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/[0.07] text-[#6fe3dd]">
            <Icon name="shield" className="h-5 w-5" />
          </span>
          <div>
            <h3 className="text-lg font-extrabold text-ink">Employee authorisation documents</h3>
            <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">
              Keep supporting documents associated with employee authorizations,
              including work permits and visas with their attachments.
            </p>
          </div>
        </article>
        <article className="surface flex gap-5 p-6 md:p-7">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/[0.07] text-[#ef8bed]">
            <Icon name="layers" className="h-5 w-5" />
          </span>
          <div>
            <h3 className="text-lg font-extrabold text-ink">A consolidated employee profile</h3>
            <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">
              Access an individual’s information through a profile that brings
              the different employee record sections together.
            </p>
          </div>
        </article>
      </div>

      <p className="mt-8 flex items-start gap-4 rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-6 text-lg font-bold leading-relaxed text-white md:p-7">
        <Icon name="check" className="mt-1 h-5 w-5 shrink-0 text-[#6fe3dd]" strokeWidth={2.4} />
        Outcome: Personal and employment information is organized as part of the
        employee’s wider record rather than being maintained only in disconnected
        files.
      </p>
    </Section>
  );
}
