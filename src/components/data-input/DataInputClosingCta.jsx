import ButtonLink from "@/components/ui/ButtonLink";
import ClosingCta from "@/components/ui/ClosingCta";

export default function DataInputClosingCta() {
  return (
    <ClosingCta
      title="Start with organized payroll data."
      secondary={
        <ButtonLink href="/payroll-cycle" variant="secondary" className="min-h-14 px-7 text-base">
          Explore the payroll cycle
        </ButtonLink>
      }
    >
      <p>
        Whether your organization receives information from external systems,
        prepares spreadsheets or enters information directly, PaytoRoll provides
        a structured approach to bringing employee and payroll information into
        one operating environment.
      </p>
      <p>
        Explore how data preparation connects to people management, compensation
        and the payroll cycle.
      </p>
    </ClosingCta>
  );
}
