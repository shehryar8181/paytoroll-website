import ConvergeScene from "@/components/home/ConvergeScene";

export default function ProblemSection() {
  return (
    <section className="relative pt-15 md:pt-[7vw]">
      <div className="container-wide">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p className="eyebrow eyebrow-primary">The problem</p>
            <h2 className="section-title mt-5">Payroll is more than a calculation.</h2>
          </div>
          <div className="space-y-8">
            <p
              data-scrub-text
              className="text-[1.3rem] font-normal leading-[1.3] tracking-[-0.025em] text-ink md:text-[2.5vw] lg:text-[1.95vw]"
            >
              Managing payroll means coordinating employee information,
              compensation, country-specific rules, processing teams, approvals,
              payments and statutory obligations.
            </p>
            <p
              data-scrub-text
              className="text-[1.3rem] font-normal leading-[1.3] tracking-[-0.025em] text-ink md:text-[2.5vw] lg:text-[1.95vw]"
            >
              When those responsibilities are spread across disconnected systems
              and spreadsheets, it becomes harder to see who is responsible, what
              needs attention and what happens next.
            </p>
          </div>
        </div>
      </div>

      <ConvergeScene />
    </section>
  );
}
