import DemoClosingCta from "@/components/request-a-demo/DemoClosingCta";
import DemoFormSection from "@/components/request-a-demo/DemoFormSection";
import DemoHero from "@/components/request-a-demo/DemoHero";
import NextStepsSection from "@/components/request-a-demo/NextStepsSection";
import OfferingsSection from "@/components/request-a-demo/OfferingsSection";

export const metadata = {
  title: "Request a Demo",
  description:
    "Tell us about your organization and the PaytoRoll payroll model you want to explore.",
};

export default function RequestADemoPage() {
  return (
    <>
      <DemoHero />
      <OfferingsSection />
      <div id="demo-form">
        <DemoFormSection />
      </div>
      <NextStepsSection />
      <DemoClosingCta />
    </>
  );
}
