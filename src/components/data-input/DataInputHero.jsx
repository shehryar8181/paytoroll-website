import DataFlowVisual from "@/components/data-input/DataFlowVisual";
import ButtonLink from "@/components/ui/ButtonLink";
import PageHero from "@/components/ui/PageHero";

export default function DataInputHero() {
  return (
    <PageHero
      eyebrow="Payroll data management"
      title="Bring your payroll data together, your way."
      actions={
        <>
          <ButtonLink href="/request-a-demo">Request a demo</ButtonLink>
          <ButtonLink href="/payroll-cycle" variant="secondary">
            Explore the payroll cycle
          </ButtonLink>
        </>
      }
      visual={<DataFlowVisual />}
    >
      <p>
        Payroll starts with information from different sources. Employee
        records, compensation details, salary changes, overtime, benefits and
        other payroll inputs all need to reach the right place before processing
        begins.
      </p>
      <p>
        PaytoRoll provides three ways to bring information into the
        organization: integrations, custom Excel uploads and manual entry.
      </p>
      <p>
        Choose the method that fits your business and organize incoming
        information around the relevant payroll and employee records.
      </p>
    </PageHero>
  );
}
