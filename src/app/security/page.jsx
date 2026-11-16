import AuditSection from "@/components/security/AuditSection";
import DelegationSection from "@/components/security/DelegationSection";
import FieldRulesSection from "@/components/security/FieldRulesSection";
import LanguageSection from "@/components/security/LanguageSection";
import RolesSection from "@/components/security/RolesSection";
import SectionPermissionsSection from "@/components/security/SectionPermissionsSection";
import SecurityClosingCta from "@/components/security/SecurityClosingCta";
import SecurityHero from "@/components/security/SecurityHero";
import SignInSection from "@/components/security/SignInSection";
import UserControlSection from "@/components/security/UserControlSection";

export const metadata = {
  title: "Security & Control",
  description:
    "Organize user roles, permissions, business access, delegation, field rules and audit history across PaytoRoll’s connected workspaces.",
};

export default function SecurityPage() {
  return (
    <>
      <SecurityHero />
      <RolesSection />
      <SectionPermissionsSection />
      <UserControlSection />
      <DelegationSection />
      <SignInSection />
      <FieldRulesSection />
      <AuditSection />
      <LanguageSection />
      <SecurityClosingCta />
    </>
  );
}
