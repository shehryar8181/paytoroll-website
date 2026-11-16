import AccountingSection from "@/components/finance-and-reporting/AccountingSection";
import CycleReportingSection from "@/components/finance-and-reporting/CycleReportingSection";
import DynamicGroupsSection from "@/components/finance-and-reporting/DynamicGroupsSection";
import FinanceClosingCta from "@/components/finance-and-reporting/FinanceClosingCta";
import FinanceFlowSection from "@/components/finance-and-reporting/FinanceFlowSection";
import FinanceHero from "@/components/finance-and-reporting/FinanceHero";
import KpiSection from "@/components/finance-and-reporting/KpiSection";
import PayslipTemplatesSection from "@/components/finance-and-reporting/PayslipTemplatesSection";
import ProviderReportingSection from "@/components/finance-and-reporting/ProviderReportingSection";
import ReportDefinitionsSection from "@/components/finance-and-reporting/ReportDefinitionsSection";
import SegmentsSection from "@/components/finance-and-reporting/SegmentsSection";

export const metadata = {
  title: "Finance & Reporting",
  description:
    "Connect payroll with accounting structures, reporting segments, dynamic groups, report definitions, payslip templates and KPI definitions.",
};

export default function FinanceAndReportingPage() {
  return (
    <>
      <FinanceHero />
      <AccountingSection />
      <SegmentsSection />
      <DynamicGroupsSection />
      <ReportDefinitionsSection />
      <PayslipTemplatesSection />
      <KpiSection />
      <CycleReportingSection />
      <ProviderReportingSection />
      <FinanceFlowSection />
      <FinanceClosingCta />
    </>
  );
}
