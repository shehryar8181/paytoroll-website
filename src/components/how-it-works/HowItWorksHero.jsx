import { ServicesTeamVisual } from "@/components/how-it-works/ServicesTeamVisual";
import ButtonLink from "@/components/ui/ButtonLink";
import PageHero from "@/components/ui/PageHero";

export default function HowItWorksHero() {
  return (
    <PageHero
      eyebrow="Payroll operating models"
      title="Choose who runs payroll. Keep the operation connected."
      visual={<ServicesTeamVisual />}
      actions={
        <>
          <ButtonLink href="/request-a-demo">Request a demo</ButtonLink>
          <ButtonLink href="/platform" variant="secondary">
            Explore the PaytoRoll platform
          </ButtonLink>
        </>
      }
    >
      <p>
        Every organization has a different way of managing payroll. Some
        prefer to operate everything internally. Others want a specialist
        team to manage processing. Payroll bureaus need technology that lets
        them deliver payroll services to their own clients.
      </p>
      <p>
        PaytoRoll supports all three models through one connected platform:
        customer-managed SaaS, PaytoRoll Managed Services and Bureau.
      </p>
      <p>
        Choose the level of operational involvement that works for your
        business while maintaining visibility, defined responsibilities and
        customer-side approval controls.
      </p>
    </PageHero>
  );
}
