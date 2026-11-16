import ComplianceSection from "@/components/payroll-cycle/ComplianceSection";
import ConfigSection from "@/components/payroll-cycle/ConfigSection";
import CycleClosingCta from "@/components/payroll-cycle/CycleClosingCta";
import CycleHero from "@/components/payroll-cycle/CycleHero";
import InsideRunSection from "@/components/payroll-cycle/InsideRunSection";
import OutputsSection from "@/components/payroll-cycle/OutputsSection";
import OverviewSection from "@/components/payroll-cycle/OverviewSection";
import PayGroupSection from "@/components/payroll-cycle/PayGroupSection";
import PaymentSection from "@/components/payroll-cycle/PaymentSection";
import TenStagesSection from "@/components/payroll-cycle/TenStagesSection";

export const metadata = {
  title: "Payroll Cycle",
  description:
    "PaytoRoll’s ten-stage payroll cycle is designed to organize data preparation, calculations, reviews, approvals, payments, documents and statutory filing.",
};

export default function PayrollCyclePage() {
  return (
    <>
      <CycleHero />
      <OverviewSection />
      <PayGroupSection />
      <TenStagesSection />
      <InsideRunSection />
      <OutputsSection />
      <PaymentSection />
      <ConfigSection />
      <ComplianceSection />
      <CycleClosingCta />
    </>
  );
}
