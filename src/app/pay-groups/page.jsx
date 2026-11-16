import CalendarSection from "@/components/pay-groups/CalendarSection";
import CreateSection from "@/components/pay-groups/CreateSection";
import DataChecksSection from "@/components/pay-groups/DataChecksSection";
import FlowSection from "@/components/pay-groups/FlowSection";
import PayGroupsClosingCta from "@/components/pay-groups/PayGroupsClosingCta";
import PayGroupsHero from "@/components/pay-groups/PayGroupsHero";
import ProcessSection from "@/components/pay-groups/ProcessSection";
import ServicesTeamSection from "@/components/pay-groups/ServicesTeamSection";
import VendorsSection from "@/components/pay-groups/VendorsSection";
import WhyPayGroupsSection from "@/components/pay-groups/WhyPayGroupsSection";

export const metadata = {
  title: "Pay Groups",
  description:
    "Organize who gets paid together, who owns each payroll stage, calendars, data checks and local partners — configured per payroll population.",
};

export default function PayGroupsPage() {
  return (
    <>
      <PayGroupsHero />
      <WhyPayGroupsSection />
      <CreateSection />
      <ServicesTeamSection />
      <ProcessSection />
      <CalendarSection />
      <DataChecksSection />
      <VendorsSection />
      <FlowSection />
      <PayGroupsClosingCta />
    </>
  );
}
