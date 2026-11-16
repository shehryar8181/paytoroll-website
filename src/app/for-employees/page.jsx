import DocumentsSection from "@/components/employees/DocumentsSection";
import EmployeesClosingCta from "@/components/employees/EmployeesClosingCta";
import EmployeesHero from "@/components/employees/EmployeesHero";
import ExpensesSection from "@/components/employees/ExpensesSection";
import HomeSection from "@/components/employees/HomeSection";
import LeaveSection from "@/components/employees/LeaveSection";
import LoansSection from "@/components/employees/LoansSection";
import PayrollSection from "@/components/employees/PayrollSection";
import ProfileSection from "@/components/employees/ProfileSection";
import RequestsSection from "@/components/employees/RequestsSection";
import SettingsSection from "@/components/employees/SettingsSection";
import TimeSection from "@/components/employees/TimeSection";

export const metadata = {
  title: "For Employees",
  description:
    "PaytoRoll Employee Self-Service is designed to bring payslips, profile, leave, time, expenses, loans, documents and requests into one employee experience.",
};

export default function ForEmployeesPage() {
  return (
    <>
      <EmployeesHero />
      <HomeSection />
      <ProfileSection />
      <PayrollSection />
      <LeaveSection />
      <TimeSection />
      <ExpensesSection />
      <LoansSection />
      <DocumentsSection />
      <RequestsSection />
      <SettingsSection />
      <EmployeesClosingCta />
    </>
  );
}
