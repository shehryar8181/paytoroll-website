import MethodSwitcher from "@/components/data-input/MethodSwitcher";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { THREE_WAYS } from "@/content/data-input";

export default function ThreeWaysSection() {
  return (
    <Section
      tone="white"
      wide
      title="Work with the data sources your organization already uses."
      aside={
        <p className="text-base leading-relaxed text-muted">
          Different organizations have different ways of preparing and
          maintaining employee and payroll information. PaytoRoll is designed to
          support three data-entry approaches, selected according to the business
          and its requirements.
        </p>
      }
    >
      <div data-reveal="up">
        <MethodSwitcher methods={THREE_WAYS} />
      </div>
      <p className="mt-12 flex items-center gap-4 rounded-[1.5rem] border border-primary/15 bg-[linear-gradient(120deg,rgba(163,26,161,0.07),rgba(30,192,185,0.07))] p-6 text-lg font-bold leading-snug text-ink md:p-7">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-primary text-white">
          <Icon name="layers" className="h-5 w-5" />
        </span>
        The result: Organizations have different ways to introduce the
        information needed by their people and payroll operations.
      </p>
    </Section>
  );
}
