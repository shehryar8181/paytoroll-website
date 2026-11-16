import ButtonLink from "@/components/ui/ButtonLink";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { PAY_GROUP_CONTROLS } from "@/content/how-it-works";

const ICONS = ["users", "flow", "calendar", "check", "building"];

function TeamMini() {
  return (
    <div className="mt-6 grid gap-2 sm:grid-cols-3">
      {[
        ["Processing", "users", "bg-secondary/15 text-secondary-dark"],
        ["Local tax", "globe", "bg-violet/10 text-violet"],
        ["Approvals", "shield", "bg-primary/10 text-primary"],
      ].map(([label, icon, tone]) => (
        <span key={label} className="flex items-center gap-2.5 rounded-xl border border-line bg-white px-3 py-2.5 shadow-[var(--shadow-sm)]">
          <span className={`grid h-7 w-7 place-items-center rounded-lg ${tone}`}>
            <Icon name={icon} className="h-3.5 w-3.5" />
          </span>
          <span className="text-xs font-extrabold text-ink">{label}</span>
        </span>
      ))}
    </div>
  );
}

function ProcessMini() {
  return (
    <div className="mt-6 flex flex-wrap gap-1.5">
      {Array.from({ length: 10 }, (_, index) => (
        <span
          key={index}
          className={`mono grid h-7 w-7 place-items-center rounded-lg text-[0.62rem] font-semibold transition-colors duration-300 ${
            index === 3 || index === 8
              ? "border border-dashed border-line text-muted/50"
              : "bg-white text-ink shadow-[var(--shadow-sm)] group-hover:bg-primary group-hover:text-white"
          }`}
          style={{ transitionDelay: `${index * 40}ms` }}
        >
          {index + 1}
        </span>
      ))}
    </div>
  );
}

function CalendarMini() {
  return (
    <div className="mt-6 grid grid-cols-7 gap-1">
      {Array.from({ length: 21 }, (_, index) => {
        const tone =
          index === 12
            ? "bg-primary"
            : index === 17
              ? "bg-secondary"
              : index === 6
                ? "bg-violet"
                : "bg-white";
        return <span key={index} className={`aspect-square rounded-md border border-line ${tone}`} />;
      })}
    </div>
  );
}

function ChecksMini() {
  return (
    <div className="mt-6 grid gap-1.5">
      {[
        ["bg-success", "w-3/4"],
        ["bg-warning", "w-1/2"],
        ["bg-success", "w-2/3"],
      ].map(([dot, width], index) => (
        <span key={index} className="flex items-center gap-2.5 rounded-lg bg-white px-3 py-2 shadow-[var(--shadow-sm)]">
          <span className={`h-2 w-2 rounded-full ${dot}`} />
          <span className={`h-1.5 rounded-full bg-line ${width}`} />
        </span>
      ))}
    </div>
  );
}

function VendorsMini() {
  return (
    <div className="mt-6 flex -space-x-2">
      {["from-primary to-violet", "from-secondary to-secondary-dark", "from-violet to-secondary", "from-ink to-violet"].map((gradient) => (
        <span key={gradient} className={`h-9 w-9 rounded-full bg-gradient-to-br ring-2 ring-white ${gradient}`} />
      ))}
      <span className="mono grid h-9 w-9 place-items-center rounded-full bg-white text-[0.62rem] font-semibold text-muted ring-2 ring-white">
        +
      </span>
    </div>
  );
}

const MINIS = [TeamMini, ProcessMini, CalendarMini, ChecksMini, VendorsMini];

export default function PayGroupConfigSection() {
  return (
    <Section
      tone="white"
      wide
      eyebrow="Payroll operations"
      title="Define how each pay group operates."
      lead="A pay group is a group of employees paid together on the same schedule. Within PaytoRoll’s pay-group model, the organization and service team can define the operating arrangement for that payroll population."
    >
      <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {PAY_GROUP_CONTROLS.map((item, index) => {
          const Mini = MINIS[index];
          return (
            <article
              key={item.title}
              className={`surface group flex flex-col overflow-hidden !bg-page p-6 md:p-7 ${
                index === 0 ? "md:col-span-2" : ""
              }`}
            >
              <div className="flex items-center justify-between gap-4">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-white text-primary shadow-[var(--shadow-sm)] transition-all duration-500 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                  <Icon name={ICONS[index]} className="h-5 w-5" />
                </span>
                <span className="mono text-xs text-muted/60">{String(index + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="mt-6 text-lg font-extrabold text-ink">{item.title}</h3>
              <p className="mt-2.5 max-w-xl text-[0.95rem] leading-relaxed text-muted">{item.body}</p>
              <div aria-hidden className="mt-auto">
                <Mini />
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-[1.5rem] border border-dashed border-line p-6 md:flex-row md:items-center">
        <p className="flex max-w-3xl items-start gap-3 text-[0.95rem] leading-relaxed text-muted">
          <Icon name="sparkle" className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
          The result is a payroll operation with defined responsibilities, rather
          than a generic checklist shared by every client.
        </p>
        <ButtonLink href="/pay-groups" variant="ghost" className="shrink-0">
          Explore pay groups →
        </ButtonLink>
      </div>
    </Section>
  );
}
