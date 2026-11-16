import ChallengesSection from "@/components/providers/ChallengesSection";
import CollaborationSection from "@/components/providers/CollaborationSection";
import ConnectSection from "@/components/providers/ConnectSection";
import InCountryPartnersSection from "@/components/providers/InCountryPartnersSection";
import PortfolioSection from "@/components/providers/PortfolioSection";
import ProviderReportingSection from "@/components/providers/ProviderReportingSection";
import ProvidersClosingCta from "@/components/providers/ProvidersClosingCta";
import ProvidersHero from "@/components/providers/ProvidersHero";
import SharedSettingsSection from "@/components/providers/SharedSettingsSection";
import TeamAccessSection from "@/components/providers/TeamAccessSection";

export const metadata = {
  title: "Payroll Providers & Bureaus",
  description:
    "Manage more payroll clients from one connected platform — Global Portal, Connect, shared configuration, team access and client collaboration.",
};

export default function PayrollProvidersPage() {
  return (
    <>
      <ProvidersHero />
      <ChallengesSection />
      <PortfolioSection />
      <ConnectSection />
      <SharedSettingsSection />
      <TeamAccessSection />
      <InCountryPartnersSection />
      <ProviderReportingSection />
      <CollaborationSection />
      <ProvidersClosingCta />
    </>
  );
}
