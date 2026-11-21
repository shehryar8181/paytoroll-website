import JourneyStrip from "@/components/home/JourneyStrip";
import AccentTitle from "@/components/ui/AccentTitle";
import ButtonLink from "@/components/ui/ButtonLink";
import { JOURNEY_STEPS } from "@/content/home";

export default function JourneySection() {
  return (
    <section className="relative overflow-x-clip pt-15 md:pt-[6vw]">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="orb -left-32 top-10 h-[28rem] w-[28rem] bg-primary/[0.1]" />
        <div className="orb -right-24 bottom-0 h-[24rem] w-[24rem] bg-secondary/[0.1]" />
      </div>

      <div className="relative container-wide">
        <header className="grid max-w-5xl items-end gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <p className="eyebrow">From client setup to payday</p>
            <h2 className="section-title mt-5">
              <AccentTitle>From onboarding to payday, everything has a place.</AccentTitle>
            </h2>
          </div>
          <div className="lg:pb-2">
            <p className="section-lead mt-0 lg:max-w-none">
              A practical path that shows how the portals, operating model and payroll
              cycle work together.
            </p>
            <ButtonLink href="/how-it-works" variant="ghost" className="mt-6">
              See how it works
            </ButtonLink>
          </div>
        </header>

        <JourneyStrip steps={JOURNEY_STEPS} />
      </div>
    </section>
  );
}
