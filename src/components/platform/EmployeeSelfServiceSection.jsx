import EmployeeShot from "@/components/product/EmployeeShot";
import ButtonLink from "@/components/ui/ButtonLink";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { ESS_MODULES } from "@/content/platform";

const MODULE_ICONS = ["layers", "user", "card", "calendar", "clock", "coins", "chart", "file", "flow", "settings"];

const LANGUAGES = [
  ["EN", "English", "ltr"],
  ["AR", "العربية", "rtl"],
  ["TH", "ไทย", "ltr"],
];

export default function EmployeeSelfServiceSection() {
  return (
    <Section
      id="employee-self-service"
      tone="tint"
      wide
      eyebrow="The employee experience"
      title="Give employees a dedicated place for their work and payroll information."
      lead="Employees interact with payroll differently from the teams who process it. Employee Self-Service brings employee information, payroll documents, workplace requests and everyday services into one dedicated experience."
    >
      <div className="mt-14 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <div className="space-y-6 lg:sticky lg:top-28 lg:self-start">
          <EmployeeShot />
          <div className="surface p-6">
            <div aria-hidden className="flex flex-wrap gap-2">
              {LANGUAGES.map(([code, name, dir]) => (
                <span
                  key={code}
                  dir={dir}
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-page px-3 py-1.5 text-sm font-extrabold text-ink transition-colors duration-300 hover:border-primary/40 hover:bg-primary/5"
                >
                  <span className="mono rounded-full bg-primary/10 px-1.5 py-0.5 text-[0.6rem] font-semibold text-primary">
                    {code}
                  </span>
                  {name}
                </span>
              ))}
            </div>
            <p className="mt-4 text-[0.95rem] font-semibold leading-relaxed text-ink">
              Available interface languages: English, Arabic and Thai, with Arabic
              presented in a right-to-left layout.
            </p>
            <ButtonLink href="/for-employees" variant="ghost" className="mt-5">
              Explore the employee experience →
            </ButtonLink>
          </div>
        </div>

        <div data-stagger className="grid gap-3 sm:grid-cols-2">
          {ESS_MODULES.map((item, index) => (
            <article key={item.title} className="surface group p-5 md:p-6">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[linear-gradient(135deg,var(--primary-soft),var(--secondary-soft))] text-primary transition-all duration-500 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                  <Icon name={MODULE_ICONS[index]} className="h-[1.1rem] w-[1.1rem]" />
                </span>
                <h3 className="text-base font-extrabold text-ink">{item.title}</h3>
              </div>
              <p className="mt-3 text-[0.93rem] leading-relaxed text-muted">{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}
