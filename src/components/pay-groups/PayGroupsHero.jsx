import PayGroupsVisual from "@/components/pay-groups/PayGroupsVisual";
import ButtonLink from "@/components/ui/ButtonLink";
import PageHero from "@/components/ui/PageHero";

export default function PayGroupsHero() {
  return (
    <PageHero
      eyebrow="Payroll configuration"
      title="Every payroll population has its own way of working."
      actions={
        <>
          <ButtonLink href="/request-a-demo">Request a demo</ButtonLink>
          <ButtonLink href="/payroll-cycle" variant="secondary">
            Explore the payroll cycle
          </ButtonLink>
        </>
      }
      visual={<PayGroupsVisual />}
    >
      <p>
        Employees are not always paid through one common payroll schedule.
        Organizations may have different employee populations, pay periods,
        currencies, payroll responsibilities and processing requirements.
      </p>
      <p>PaytoRoll uses pay groups to organize these differences.</p>
      <p>
        A pay group defines who gets paid together, the payroll process that
        applies to them, the people responsible for processing and approval, and
        the checks associated with each payroll cycle.
      </p>
    </PageHero>
  );
}
