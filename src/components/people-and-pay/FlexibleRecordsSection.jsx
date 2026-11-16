import InView from "@/components/motion/InView";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { FLEXIBLE_RECORD_ITEMS } from "@/content/people-and-pay";

const COLUMNS = [
  ["Certification", "Text"],
  ["Issued by", "Text"],
  ["Valid until", "Date"],
  ["Attachment", "File"],
];

const PERMISSIONS = [
  ["People", true],
  ["Employment", true],
  ["Bank details", false],
];

function Badge({ icon }) {
  return (
    <span className="grid h-11 w-11 place-items-center rounded-xl bg-[linear-gradient(135deg,var(--primary-soft),var(--secondary-soft))] text-primary transition-all duration-500 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
      <Icon name={icon} className="h-5 w-5" />
    </span>
  );
}

export default function FlexibleRecordsSection() {
  const [documentTypes, dataHolders, jobRoles, fieldRules, permissions] = FLEXIBLE_RECORD_ITEMS;

  return (
    <Section
      tone="tint"
      wide
      eyebrow="Flexible employee records"
      title="Keep employee information adaptable to your organization."
      lead="Different organizations need to maintain different supporting information about their employees. PaytoRoll’s People configuration includes structures for defining additional information and the fields associated with employee records."
    >
      <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <article className="surface group relative overflow-hidden p-7 md:col-span-2 md:p-9">
          <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <Badge icon="layers" />
              <h3 className="mt-6 text-2xl font-extrabold text-ink">{dataHolders.title}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{dataHolders.body}</p>
            </div>
            <div aria-hidden className="rounded-2xl border border-line bg-page p-4">
              <div className="flex items-center justify-between">
                <span className="text-[0.8rem] font-extrabold text-ink">Professional licences</span>
                <span className="mono rounded-full bg-primary/10 px-2 py-0.5 text-[0.56rem] font-semibold text-primary">Data holder</span>
              </div>
              <ul className="mt-3 grid gap-1.5">
                {COLUMNS.map(([name, type], index) => (
                  <li
                    key={name}
                    className="flex items-center gap-2.5 rounded-xl border border-line bg-white px-3 py-2 transition-transform duration-300 hover:translate-x-1"
                  >
                    <span className="mono text-[0.58rem] text-muted">{String(index + 1).padStart(2, "0")}</span>
                    <span className="flex-1 text-[0.75rem] font-bold text-ink">{name}</span>
                    <span className="mono rounded-md bg-page px-1.5 py-0.5 text-[0.56rem] text-muted">{type}</span>
                  </li>
                ))}
                <li className="flex items-center justify-center gap-1.5 rounded-xl border border-dashed border-line py-2 text-[0.7rem] font-bold text-muted">
                  <Icon name="plus" className="h-3 w-3" strokeWidth={2.6} />
                  Add column
                </li>
              </ul>
            </div>
          </div>
        </article>

        <article className="surface group p-7">
          <Badge icon="file" />
          <h3 className="mt-6 text-lg font-extrabold text-ink">{documentTypes.title}</h3>
          <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{documentTypes.body}</p>
          <div aria-hidden className="mt-5 flex flex-wrap gap-1.5">
            {["Passport", "Visa", "Work permit", "Contract"].map((type) => (
              <span key={type} className="mono rounded-full border border-line bg-page px-2 py-0.5 text-[0.6rem] text-muted">
                {type}
              </span>
            ))}
          </div>
        </article>

        <article className="surface group p-7">
          <Badge icon="users" />
          <h3 className="mt-6 text-lg font-extrabold text-ink">{jobRoles.title}</h3>
          <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{jobRoles.body}</p>
        </article>

        <article className="surface group p-7">
          <Badge icon="settings" />
          <h3 className="mt-6 text-lg font-extrabold text-ink">{fieldRules.title}</h3>
          <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{fieldRules.body}</p>
        </article>

        <InView as="article" threshold={0.4} className="theme-dark group relative overflow-hidden rounded-[1.35rem] p-7">
          <div aria-hidden className="orb -right-10 -top-10 h-40 w-40 bg-primary/40" />
          <span className="relative grid h-11 w-11 place-items-center rounded-xl bg-white/10 text-[#ef8bed]">
            <Icon name="lock" className="h-5 w-5" />
          </span>
          <h3 className="relative mt-6 text-lg font-extrabold text-ink">{permissions.title}</h3>
          <p className="relative mt-2 text-[0.95rem] leading-relaxed text-muted">{permissions.body}</p>
          <ul aria-hidden className="relative mt-5 grid gap-1.5">
            {PERMISSIONS.map(([area, allowed], index) => (
              <li key={area} className="flex items-center gap-3 rounded-xl bg-white/[0.05] px-3 py-2">
                <span className="flex-1 text-[0.75rem] font-bold text-white/80">{area}</span>
                <span
                  className={`mono inline-flex scale-75 items-center gap-1 rounded-full px-2 py-0.5 text-[0.56rem] font-semibold opacity-0 transition-all duration-500 ease-[var(--ease-spring)] group-data-[inview=true]/inview:scale-100 group-data-[inview=true]/inview:opacity-100 ${
                    allowed ? "bg-secondary/20 text-[#6fe3dd]" : "bg-error/20 text-[#ff9b9b]"
                  }`}
                  style={{ transitionDelay: `${300 + index * 200}ms` }}
                >
                  <Icon name={allowed ? "check" : "lock"} className="h-3 w-3" strokeWidth={2.4} />
                  {allowed ? "Access" : "Restricted"}
                </span>
              </li>
            ))}
          </ul>
        </InView>
      </div>

      <p className="mt-8 flex items-start gap-4 text-lg font-bold leading-relaxed text-ink">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-primary text-white">
          <Icon name="check" className="h-5 w-5" strokeWidth={2.4} />
        </span>
        Outcome: Employee records can reflect the organization’s information
        requirements while access remains governed by defined permissions.
      </p>
    </Section>
  );
}
