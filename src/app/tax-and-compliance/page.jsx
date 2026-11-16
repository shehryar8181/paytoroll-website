import BusinessDetailsSection from "@/components/tax-and-compliance/BusinessDetailsSection";
import CertificatesSection from "@/components/tax-and-compliance/CertificatesSection";
import ComplianceCalendarsSection from "@/components/tax-and-compliance/ComplianceCalendarsSection";
import FilingOutputsSection from "@/components/tax-and-compliance/FilingOutputsSection";
import JurisdictionReadinessSection from "@/components/tax-and-compliance/JurisdictionReadinessSection";
import LocalRulesSection from "@/components/tax-and-compliance/LocalRulesSection";
import RateTablesSection from "@/components/tax-and-compliance/RateTablesSection";
import RegimeToPayrollSection from "@/components/tax-and-compliance/RegimeToPayrollSection";
import RegimesSection from "@/components/tax-and-compliance/RegimesSection";
import TaxClosingCta from "@/components/tax-and-compliance/TaxClosingCta";
import TaxComponentsSection from "@/components/tax-and-compliance/TaxComponentsSection";
import TaxHero from "@/components/tax-and-compliance/TaxHero";
import VariablesSection from "@/components/tax-and-compliance/VariablesSection";

export const metadata = {
  title: "Tax & Compliance",
  description:
    "Configure payroll around jurisdiction-specific tax regimes, components, formulas, certificates, declarations and compliance obligations.",
};

export default function TaxAndCompliancePage() {
  return (
    <>
      <TaxHero />
      <RegimesSection />
      <BusinessDetailsSection />
      <TaxComponentsSection />
      <VariablesSection />
      <RateTablesSection />
      <CertificatesSection />
      <ComplianceCalendarsSection />
      <LocalRulesSection />
      <RegimeToPayrollSection />
      <FilingOutputsSection />
      <JurisdictionReadinessSection />
      <TaxClosingCta />
    </>
  );
}
