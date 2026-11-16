import DemoForm from "@/components/forms/DemoForm";
import Section from "@/components/ui/Section";

export default function DemoFormSection() {
  return (
    <Section
      wide
      title="Tell us about your organization."
      lead="Share a few details so we can understand your business and the payroll model you want to explore."
    >
      <div className="mt-12">
        <DemoForm />
      </div>
    </Section>
  );
}
