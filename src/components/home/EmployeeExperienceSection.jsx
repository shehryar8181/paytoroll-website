import LanguagePhone from "@/components/home/LanguagePhone";
import ButtonLink from "@/components/ui/ButtonLink";
import Section from "@/components/ui/Section";
import { ESS_ITEMS } from "@/content/home";

export default function EmployeeExperienceSection() {
  return (
    <Section tone="tint" wide className="mt-15 overflow-clip md:!mt-[7vw]">
      <div className="grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
        <div>
          <p className="eyebrow eyebrow-primary">Employee experience</p>
          <h2 className="section-title mt-5">
            Payroll doesn’t end <span className="title-accent title-accent-brand">with the payroll team.</span>
          </h2>
          <p className="section-lead">
            Employees need access to their own information without having to
            contact HR for every update or document. The PaytoRoll Employee
            Self-Service portal is designed to bring everyday employee services
            together.
          </p>

          <ol className="mt-10 grid gap-x-10 sm:grid-cols-2">
            {ESS_ITEMS.map((item, index) => (
              <li
                key={item}
                className="flex items-baseline gap-4 border-t border-line py-3.5 text-[0.95rem] leading-snug text-ink/80"
              >
                <span className="mono text-[0.62rem] tabular-nums text-primary">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {item}
              </li>
            ))}
          </ol>

          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <ButtonLink href="/for-employees" variant="ghost">
              Explore Employee Self-Service
            </ButtonLink>
            <p className="text-sm text-muted">Available interface languages: English, Arabic and Thai.</p>
          </div>
        </div>
        <LanguagePhone />
      </div>
    </Section>
  );
}
