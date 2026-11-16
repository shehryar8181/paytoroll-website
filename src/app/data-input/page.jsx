import ChooseApproachSection from "@/components/data-input/ChooseApproachSection";
import CustomUploadsSection from "@/components/data-input/CustomUploadsSection";
import DataInputClosingCta from "@/components/data-input/DataInputClosingCta";
import DataInputHero from "@/components/data-input/DataInputHero";
import IntegrationsSection from "@/components/data-input/IntegrationsSection";
import PeopleImportsSection from "@/components/data-input/PeopleImportsSection";
import ThreeWaysSection from "@/components/data-input/ThreeWaysSection";
import ValidationSection from "@/components/data-input/ValidationSection";

export const metadata = {
  title: "Data Input",
  description:
    "Bring payroll data into PaytoRoll through integrations, custom Excel uploads or manual entry — with staging and review before commit.",
};

export default function DataInputPage() {
  return (
    <>
      <DataInputHero />
      <ThreeWaysSection />
      <IntegrationsSection />
      <CustomUploadsSection />
      <ValidationSection />
      <PeopleImportsSection />
      <ChooseApproachSection />
      <DataInputClosingCta />
    </>
  );
}
