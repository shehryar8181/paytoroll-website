import ConvergeChips from "@/components/home/ConvergeChips";

export default function ProblemSection() {
  return (
    <section className="relative pt-15 md:pt-[6vw]">
      <div className="container-wide">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p className="eyebrow eyebrow-primary">The problem</p>
            <h2 className="section-title mt-5">Payroll is more than a calculation.</h2>
          </div>
          <div className="space-y-8">
            <p data-scrub-text className="text-[1.25rem] md:text-[2.4vw] lg:text-[1.75vw] font-normal leading-[1.35] tracking-[-0.02em] text-ink">
              Managing payroll means coordinating employee information,
              compensation, country-specific rules, processing teams, approvals,
              payments and statutory obligations.
            </p>
            <p data-scrub-text className="text-[1.25rem] md:text-[2.4vw] lg:text-[1.75vw] font-normal leading-[1.35] tracking-[-0.02em] text-ink">
              When those responsibilities are spread across disconnected systems
              and spreadsheets, it becomes harder to see who is responsible, what
              needs attention and what happens next.
            </p>
            <p className="relative overflow-hidden rounded-[1.5rem] border border-line bg-white p-6 pl-8 text-lg font-bold leading-relaxed text-ink shadow-[var(--shadow-sm)] before:absolute before:inset-y-0 before:left-0 before:w-1.5 before:bg-[image:var(--grad-brand)] before:content-[''] md:p-8 md:pl-10 md:text-xl">
              PaytoRoll brings the people, information and processes behind payroll
              into one connected operating environment.
            </p>
          </div>
        </div>

        <ConvergeChips />
      </div>
    </section>
  );
}
