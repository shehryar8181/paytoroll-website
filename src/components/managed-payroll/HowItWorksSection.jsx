import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import Section from "@/components/ui/Section";
import StepList from "@/components/ui/StepList";
import { HOW_IT_WORKS_STEPS } from "@/content/managed-payroll";

export default function HowItWorksSection() {
  return (
    <Section id="how-it-works" tone="white" wide>
      <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 className="section-title">A defined process from onboarding to ongoing payroll.</h2>
          <p className="section-lead">
            A managed payroll engagement begins with understanding the
            organization, configuring its payroll environment and assigning
            responsibilities.
          </p>
          <div className="mt-10 hidden items-end gap-4 lg:flex">
            <span className="text-[6rem] font-black leading-none tracking-[-0.06em] text-ink">
              <span data-count={HOW_IT_WORKS_STEPS.length} data-pad="2">
                {String(HOW_IT_WORKS_STEPS.length).padStart(2, "0")}
              </span>
            </span>
            <span className="mono pb-4 text-[0.68rem] uppercase tracking-[0.14em] text-muted">
              Defined steps
            </span>
          </div>
          <ImagePlaceholder
            label="PaytoRoll specialists onboarding a client payroll"
            ratio="16 / 11"
            className="mt-8 hidden lg:block"
            parallax
          />
        </div>
        <StepList steps={HOW_IT_WORKS_STEPS} className="lg:mt-0" />
      </div>
    </Section>
  );
}
