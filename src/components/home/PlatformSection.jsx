import PortalTabs from "@/components/home/PortalTabs";
import EmployeeShot from "@/components/product/EmployeeShot";
import GlobalPortalShot from "@/components/product/GlobalPortalShot";
import OrganizationPortalShot from "@/components/product/OrganizationPortalShot";
import ButtonLink from "@/components/ui/ButtonLink";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { PLATFORM_FACTS, PLATFORM_PORTALS } from "@/content/home";

const FACT_ICONS = ["layers", "file", "globe"];

export default function PlatformSection() {
  return (
    <Section
      tone="dark"
      wide
      className="py-15 md:py-[6vw] mt-15 md:mt-[6vw]"
      eyebrow="The platform"
      title="Three connected experiences. One payroll operation."
      lead="PaytoRoll brings the different people involved in payroll into connected workspaces, each designed around their responsibilities."
    >
      <PortalTabs
        portals={PLATFORM_PORTALS}
        visuals={[
          <GlobalPortalShot key="global" />,
          <OrganizationPortalShot key="org" />,
          <EmployeeShot key="ess" />,
        ]}
      />

      <div className="mt-16 grid gap-4 lg:grid-cols-[1.2fr_1fr]">
        <div className="surface p-7 md:p-9">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[linear-gradient(135deg,var(--primary),var(--violet))] text-white">
            <Icon name="link" />
          </span>
          <h3 className="mt-6 text-2xl font-extrabold text-ink">A connected provider experience</h3>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">
            Provider users can move from the Global Portal into one or more
            client businesses, work within the relevant organization and return
            to the provider workspace.
          </p>
          <ButtonLink href="/platform" variant="ghost" className="mt-7">
            Explore the PaytoRoll platform
          </ButtonLink>
        </div>
        <ul className="grid gap-4">
          {PLATFORM_FACTS.map((fact, index) => (
            <li key={fact} className="surface flex items-center gap-4 p-5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-secondary/15 text-[#6fe3dd]">
                <Icon name={FACT_ICONS[index]} className="h-5 w-5" />
              </span>
              <span className="text-[0.95rem] font-semibold leading-snug text-white/80">{fact}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
