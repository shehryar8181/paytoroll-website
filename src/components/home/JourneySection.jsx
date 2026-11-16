import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import StepList from "@/components/ui/StepList";
import { JOURNEY_STEPS } from "@/content/home";

export default function JourneySection() {
  return (
    <section className="sheet relative bg-white">
      <div className="container-wide grid gap-14 py-20 md:py-28 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <p className="eyebrow">From client setup to payday</p>
          <h2 className="section-title mt-5">From onboarding to payday, everything has a place.</h2>
          <p className="section-lead">
            A practical path that shows how the portals, operating model and payroll
            cycle work together.
          </p>
          <ImagePlaceholder
            label="Payroll team reviewing a cycle together"
            ratio="16 / 11"
            className="mt-10 hidden lg:block"
            parallax
          />
        </div>
        <StepList steps={JOURNEY_STEPS} className="lg:mt-0" />
      </div>
    </section>
  );
}
