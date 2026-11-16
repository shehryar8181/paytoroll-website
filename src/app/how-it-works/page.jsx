import BureauSection from "@/components/how-it-works/BureauSection";
import HowItWorksClosingCta from "@/components/how-it-works/HowItWorksClosingCta";
import HowItWorksHero from "@/components/how-it-works/HowItWorksHero";
import InCountryPartnersSection from "@/components/how-it-works/InCountryPartnersSection";
import LifecycleSection from "@/components/how-it-works/LifecycleSection";
import ManagedServicesSection from "@/components/how-it-works/ManagedServicesSection";
import ModelsOverviewSection from "@/components/how-it-works/ModelsOverviewSection";
import PayGroupConfigSection from "@/components/how-it-works/PayGroupConfigSection";
import ResponsibilitySection from "@/components/how-it-works/ResponsibilitySection";
import SaasSection from "@/components/how-it-works/SaasSection";

export const metadata = {
  title: "How it works",
  description:
    "Choose who runs payroll with PaytoRoll: customer-managed SaaS, PaytoRoll Managed Services, or Bureau — with clear processing and approval responsibilities.",
};

export default function HowItWorksPage() {
  return (
    <>
      <HowItWorksHero />
      <ModelsOverviewSection />
      <SaasSection />
      <ManagedServicesSection />
      <BureauSection />
      <InCountryPartnersSection />
      <ResponsibilitySection />
      <PayGroupConfigSection />
      <LifecycleSection />
      <HowItWorksClosingCta />
    </>
  );
}
