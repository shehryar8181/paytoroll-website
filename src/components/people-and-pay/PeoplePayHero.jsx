import ProfileVisual from "@/components/people-and-pay/ProfileVisual";
import ButtonLink from "@/components/ui/ButtonLink";
import PageHero from "@/components/ui/PageHero";

export default function PeoplePayHero() {
  return (
    <PageHero
      eyebrow="Employee and compensation management"
      title="Organize your people. Structure the information behind their pay."
      actions={
        <>
          <ButtonLink href="/request-a-demo">Request a demo</ButtonLink>
          <ButtonLink href="/platform" variant="secondary">
            Explore the payroll platform
          </ButtonLink>
        </>
      }
      visual={<ProfileVisual />}
    >
      <p>
        Payroll depends on accurate employee information and well-organized
        compensation details.
      </p>
      <p>
        PaytoRoll brings employee records, employment information, pay elements,
        compensation rates and supporting policies into one connected
        organization workspace.
      </p>
      <p>
        Maintain the information associated with your employees and organize the
        components used throughout payroll operations.
      </p>
    </PageHero>
  );
}
