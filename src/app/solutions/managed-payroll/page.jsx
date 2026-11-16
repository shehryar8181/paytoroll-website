import ComplianceSection from "@/components/managed-payroll/ComplianceSection";
import CoordinationSection from "@/components/managed-payroll/CoordinationSection";
import HowItWorksSection from "@/components/managed-payroll/HowItWorksSection";
import JurisdictionSection from "@/components/managed-payroll/JurisdictionSection";
import ManagedClosingCta from "@/components/managed-payroll/ManagedClosingCta";
import ManagedHero from "@/components/managed-payroll/ManagedHero";
import PaymentSection from "@/components/managed-payroll/PaymentSection";
import PayrollOperationSection from "@/components/managed-payroll/PayrollOperationSection";
import ServicesTeamSection from "@/components/managed-payroll/ServicesTeamSection";
import StayInControlSection from "@/components/managed-payroll/StayInControlSection";
import WhatWeManageSection from "@/components/managed-payroll/WhatWeManageSection";

export const metadata = {
  title: "Managed Payroll Services",
  description:
    "PaytoRoll Managed Services — our specialists handle payroll processing while your organization retains approvals, payment authorization and employer responsibilities.",
};

export default function ManagedPayrollPage() {
  return (
    <>
      <ManagedHero />
      <WhatWeManageSection />
      <HowItWorksSection />
      <ServicesTeamSection />
      <PayrollOperationSection />
      <StayInControlSection />
      <PaymentSection />
      <ComplianceSection />
      <CoordinationSection />
      <JurisdictionSection />
      <ManagedClosingCta />
    </>
  );
}
