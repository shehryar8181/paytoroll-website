import ButtonLink from "@/components/ui/ButtonLink";
import Photo from "@/components/ui/Photo";
import { ESS_MODULES, WORKSPACES } from "@/content/platform";
import { PLATFORM_IMAGES } from "@/content/platform-images";

const WORKSPACE = WORKSPACES[2];

const LANGUAGES = [
  ["EN", "English", "ltr"],
  ["AR", "العربية", "rtl"],
  ["TH", "ไทย", "ltr"],
];

function ModuleColumn({ items, offset, align }) {
  const right = align === "right";
  return (
    <ol className={`grid content-center gap-7 ${right ? "lg:text-right" : ""}`}>
      {items.map((item, index) => (
        <li key={item.title}>
          <p className={`flex items-baseline gap-3 ${right ? "lg:flex-row-reverse" : ""}`}>
            <span className="mono text-[0.62rem] text-secondary-dark">{String(offset + index + 1).padStart(2, "0")}</span>
            <span className="text-[1.3rem] font-medium tracking-[-0.03em] text-ink">{item.title}</span>
          </p>
          <p className="mt-1.5 text-[0.9rem] leading-relaxed text-muted">{item.body}</p>
        </li>
      ))}
    </ol>
  );
}

export default function EmployeeSelfServiceSection() {
  const left = ESS_MODULES.slice(0, 5);
  const right = ESS_MODULES.slice(5);

  return (
    <section id={WORKSPACE.id} className="relative scroll-mt-28 overflow-clip py-20 md:py-[7vw]">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-[50rem] w-[50rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(30,192,185,0.14),transparent)]" />

      <div className="container-wide relative">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow justify-center">
            {WORKSPACE.name} · {WORKSPACE.audience}
          </p>
          <h2 className="section-title mt-5">
            A dedicated place for employees’{" "}
            <span className="title-accent title-accent-brand">work and payroll information.</span>
          </h2>
          <p className="section-lead mx-auto">
            Employee information, payroll documents, workplace requests and
            everyday services in one dedicated experience.
          </p>
        </div>

        <div className="mt-14 grid gap-12 md:mt-[5vw] lg:grid-cols-[1fr_auto_1fr] lg:gap-[4vw]">
          <ModuleColumn items={left} offset={0} align="right" />

          <div className="relative mx-auto w-[min(20rem,80%)] lg:w-[22vw]">
            <div className="ws-tone-2 overflow-hidden rounded-[2.6rem] p-2.5 shadow-[var(--shadow-lg)]">
              <div className="overflow-hidden rounded-[2.1rem]">
                <Photo id={PLATFORM_IMAGES.employee.id} alt={PLATFORM_IMAGES.employee.alt} ratio="9 / 16" sizes="(min-width: 1024px) 22vw, 80vw" position="60% center" />
              </div>
            </div>
            <div className="absolute -left-6 bottom-10 hidden w-24 overflow-hidden rounded-full ring-[6px] ring-page sm:block">
              <Photo id={PLATFORM_IMAGES.employeePortrait.id} alt={PLATFORM_IMAGES.employeePortrait.alt} ratio="1 / 1" sizes="96px" />
            </div>
            <div className="glass absolute -right-8 top-16 hidden rounded-2xl px-4 py-3 sm:block">
              <p className="mono text-[0.55rem] uppercase tracking-[0.16em] text-muted">Languages</p>
              <p className="mt-1 flex gap-2 text-sm font-medium text-ink">
                {LANGUAGES.map(([code, name, dir]) => (
                  <span key={code} dir={dir}>
                    {name}
                  </span>
                ))}
              </p>
            </div>
          </div>

          <ModuleColumn items={right} offset={5} align="left" />
        </div>

        <div className="mt-14 flex flex-col items-center gap-3 text-center md:mt-[4vw]">
          <p className="text-[0.95rem] text-muted">
            Available interface languages: English, Arabic and Thai, with Arabic
            presented in a right-to-left layout.
          </p>
          <ButtonLink href="/for-employees" variant="ghost">
            Explore the employee experience
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
