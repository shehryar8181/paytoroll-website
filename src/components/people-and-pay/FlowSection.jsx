import ButtonLink from "@/components/ui/ButtonLink";
import Section from "@/components/ui/Section";
import StepList from "@/components/ui/StepList";
import { FLOW_STEPS } from "@/content/people-and-pay";

export default function FlowSection() {
  return (
    <Section tone="white" wide>
      <div className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="lg:sticky lg:top-28">
          <h2 className="section-title">People and compensation are part of the same payroll operation.</h2>
          <p className="section-lead">
            Employee information and compensation configuration provide the
            information needed by the wider payroll process. PaytoRoll brings
            these areas together within the Organization Portal.
          </p>
          <div className="mt-8 rounded-[1.5rem] border border-primary/15 bg-[linear-gradient(120deg,rgba(163,26,161,0.07),rgba(30,192,185,0.07))] p-6">
            <p className="text-[0.98rem] font-bold leading-relaxed text-ink">
              People & Pay provides the information structure behind the payroll
              operation. The Payroll Cycle organizes the processing work that
              follows.
            </p>
            <ButtonLink href="/payroll-cycle" variant="ghost" className="mt-5">
              Explore the ten-stage payroll cycle →
            </ButtonLink>
          </div>
        </div>

        <StepList steps={FLOW_STEPS} className="lg:mt-0" />
      </div>
    </Section>
  );
}
