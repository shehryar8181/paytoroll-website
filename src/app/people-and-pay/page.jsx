import CatalogueSection from "@/components/people-and-pay/CatalogueSection";
import DirectorySection from "@/components/people-and-pay/DirectorySection";
import EntriesSection from "@/components/people-and-pay/EntriesSection";
import FlexibleRecordsSection from "@/components/people-and-pay/FlexibleRecordsSection";
import FlowSection from "@/components/people-and-pay/FlowSection";
import LifecycleSection from "@/components/people-and-pay/LifecycleSection";
import PeoplePayClosingCta from "@/components/people-and-pay/PeoplePayClosingCta";
import PeoplePayHero from "@/components/people-and-pay/PeoplePayHero";
import RatesSection from "@/components/people-and-pay/RatesSection";
import RecordsSection from "@/components/people-and-pay/RecordsSection";

export const metadata = {
  title: "People & Pay",
  description:
    "Organize employee records, employment information, pay elements, compensation rates and period inputs in one connected organization workspace.",
};

export default function PeopleAndPayPage() {
  return (
    <>
      <PeoplePayHero />
      <DirectorySection />
      <LifecycleSection />
      <RecordsSection />
      <FlexibleRecordsSection />
      <CatalogueSection />
      <RatesSection />
      <EntriesSection />
      <FlowSection />
      <PeoplePayClosingCta />
    </>
  );
}
