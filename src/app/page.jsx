import ClosingCtaSection from "@/components/home/ClosingCtaSection";
import EmployeeExperienceSection from "@/components/home/EmployeeExperienceSection";
import HeroSection from "@/components/home/HeroSection";
import JourneySection from "@/components/home/JourneySection";
import ManagedPayrollSection from "@/components/home/ManagedPayrollSection";
import ModulesSection from "@/components/home/ModulesSection";
import OfferingsSection from "@/components/home/OfferingsSection";
import PayrollCycleSection from "@/components/home/PayrollCycleSection";
import PlatformSection from "@/components/home/PlatformSection";
import ProblemSection from "@/components/home/ProblemSection";
import StatsBand from "@/components/home/StatsBand";
import TaxConfigSection from "@/components/home/TaxConfigSection";
import RenderWindow from "@/components/motion/RenderWindow";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsBand />
      <ProblemSection />
      <PlatformSection />
      <OfferingsSection />
      <ModulesSection />
      <PayrollCycleSection />
      <ManagedPayrollSection />
      <JourneySection />
      <TaxConfigSection />
      <EmployeeExperienceSection />
      <ClosingCtaSection />
      <RenderWindow />
    </>
  );
}
