import AccessControlSection from "@/components/platform/AccessControlSection";
import ConnectSection from "@/components/platform/ConnectSection";
import EmployeeSelfServiceSection from "@/components/platform/EmployeeSelfServiceSection";
import GlobalPortalSection from "@/components/platform/GlobalPortalSection";
import OperatingModelsSection from "@/components/platform/OperatingModelsSection";
import OrganizationPortalSection from "@/components/platform/OrganizationPortalSection";
import PlatformClosingCta from "@/components/platform/PlatformClosingCta";
import PlatformHero from "@/components/platform/PlatformHero";
import PlatformIntroSection from "@/components/platform/PlatformIntroSection";

export const metadata = {
  title: "Platform",
  description:
    "One platform with three connected workspaces: Global Portal, Organization Portal and Employee Self-Service — plus Connect, operating models and access control.",
};

export default function PlatformPage() {
  return (
    <>
      <PlatformHero />
      <PlatformIntroSection />
      <GlobalPortalSection />
      <OrganizationPortalSection />
      <EmployeeSelfServiceSection />
      <ConnectSection />
      <OperatingModelsSection />
      <AccessControlSection />
      <PlatformClosingCta />
    </>
  );
}
