import ChooseModelSection from "@/components/organizations/ChooseModelSection";
import CompensationSection from "@/components/organizations/CompensationSection";
import ControlSection from "@/components/organizations/ControlSection";
import EmployeeServicesSection from "@/components/organizations/EmployeeServicesSection";
import FinanceSection from "@/components/organizations/FinanceSection";
import OrganizationsClosingCta from "@/components/organizations/OrganizationsClosingCta";
import OrganizationsHero from "@/components/organizations/OrganizationsHero";
import PayrollOpsSection from "@/components/organizations/PayrollOpsSection";
import PeopleSection from "@/components/organizations/PeopleSection";

export const metadata = {
  title: "Organizations",
  description:
    "Your people, your payroll, your control — manage payroll yourself or engage PaytoRoll Managed Services while retaining approvals and employer responsibilities.",
};

export default function OrganizationsPage() {
  return (
    <>
      <OrganizationsHero />
      <ChooseModelSection />
      <PeopleSection />
      <CompensationSection />
      <PayrollOpsSection />
      <FinanceSection />
      <EmployeeServicesSection />
      <ControlSection />
      <OrganizationsClosingCta />
    </>
  );
}
