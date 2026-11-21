import LanguagePhone from "@/components/home/LanguagePhone";
import BulletList from "@/components/ui/BulletList";
import ButtonLink from "@/components/ui/ButtonLink";
import Section from "@/components/ui/Section";
import { ESS_ITEMS } from "@/content/home";

export default function EmployeeExperienceSection() {
  return (
    <Section tone="tint" wide className="mt-15 py-15 md:!mt-[6vw] md:py-[6vw]">
      <div className="grid items-center gap-16 lg:grid-cols-[1fr_1fr]">
        <div>
          <p className="eyebrow eyebrow-primary">Employee experience</p>
          <h2 className="section-title mt-5">Payroll doesn’t end with the payroll team.</h2>
          <p className="section-lead">
            Employees need access to their own information without having to
            contact HR for every update or document. The PaytoRoll Employee
            Self-Service portal is designed to bring everyday employee services
            together.
          </p>
          <div className="mt-9">
            <BulletList items={ESS_ITEMS} tone="primary" />
          </div>
          <p className="mt-7 text-sm font-bold text-ink">
            Available interface languages: English, Arabic and Thai.
          </p>
          <ButtonLink href="/for-employees" variant="ghost" className="mt-6">
            Explore Employee Self-Service
          </ButtonLink>
        </div>
        <LanguagePhone />
      </div>
    </Section>
  );
}
