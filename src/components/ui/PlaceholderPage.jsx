import ButtonLink from "@/components/ui/ButtonLink";
import PageHero from "@/components/ui/PageHero";

export default function PlaceholderPage({ title, lead }) {
  return (
    <PageHero
      eyebrow="Coming next"
      title={title}
      orbitIcons={["file", "shield", "lock", "users", "globe", "settings"]}
      actions={
        <>
          <ButtonLink href="/request-a-demo">Request a demo</ButtonLink>
          <ButtonLink href="/" variant="secondary">
            Back to homepage
          </ButtonLink>
        </>
      }
    >
      <p>{lead}</p>
    </PageHero>
  );
}
