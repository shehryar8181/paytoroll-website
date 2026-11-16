import Section from "@/components/ui/Section";
import FeatureGrid from "@/components/data-input/FeatureGrid";
import Icon from "@/components/ui/Icon";
import { PEOPLE_IMPORT_ITEMS } from "@/content/data-input";

const ICONS = ["user", "globe", "users", "card", "file", "layers"];

const PIPELINE = [
  ["upload", "Upload"],
  ["link", "Mapping"],
  ["layers", "Staging"],
  ["chart", "Review"],
  ["check", "Approval"],
  ["lock", "Commit"],
];

export default function PeopleImportsSection() {
  return (
    <Section
      wide
      eyebrow="People data"
      title="Organize employee information beyond basic profile details."
      aside={
        <p className="text-base leading-relaxed text-muted">
          Employee records can contain different types of personal, employment
          and supporting information. PaytoRoll’s shared Excel import path is
          designed to support the import of several employee-data categories.
        </p>
      }
    >
      <FeatureGrid
        items={PEOPLE_IMPORT_ITEMS.map((item, index) => ({ ...item, icon: ICONS[index] }))}
        cols="3"
      />

      <div data-draw-trigger className="surface mt-10 overflow-hidden p-6 md:p-8">
        <div className="relative">
          <div aria-hidden className="absolute left-5 right-5 top-5 hidden h-0.5 rounded-full bg-line md:block">
            <div data-grow="x" className="h-full w-full origin-left rounded-full bg-[image:var(--grad-brand)]" />
          </div>
          <ol aria-hidden className="relative grid grid-cols-3 gap-y-5 md:grid-cols-6">
            {PIPELINE.map(([icon, label], index) => (
              <li key={label} className="group flex flex-col items-center gap-2 text-center">
                <span
                  className={`grid h-10 w-10 place-items-center rounded-full border shadow-[var(--shadow-sm)] transition-all duration-500 ease-[var(--ease-spring)] group-hover:scale-110 ${
                    index === PIPELINE.length - 1
                      ? "border-primary bg-primary text-white"
                      : "border-line bg-white text-primary group-hover:border-primary group-hover:bg-primary group-hover:text-white"
                  }`}
                >
                  <Icon name={icon} className="h-4 w-4" />
                </span>
                <span className="text-xs font-extrabold text-ink">{label}</span>
              </li>
            ))}
          </ol>
        </div>
        <p className="mx-auto mt-7 max-w-2xl text-center text-[0.95rem] leading-relaxed text-muted">
          Each of these categories can be handled through the shared import
          process of upload, mapping, staging, review, approval and commit.
        </p>
      </div>
    </Section>
  );
}
