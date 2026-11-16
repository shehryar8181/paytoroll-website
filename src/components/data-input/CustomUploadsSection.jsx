import UploadWizard from "@/components/data-input/UploadWizard";
import BulletList from "@/components/ui/BulletList";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import {
  TEMPLATE_AREAS,
  TEMPLATE_TAGS,
  UPLOAD_STEPS,
} from "@/content/data-input";

export default function CustomUploadsSection() {
  return (
    <Section
      tone="dark"
      wide
      eyebrow="Structured data imports"
      title="Bring spreadsheet information into a defined data structure."
      lead="Spreadsheets are commonly used to prepare employee and payroll information. PaytoRoll’s custom upload model is designed to let organizations create templates for different information categories and map incoming columns to the relevant data fields."
    >
      <div data-reveal="up" className="mt-14">
        <UploadWizard steps={UPLOAD_STEPS} />
      </div>

      <div className="mt-14 grid gap-4 md:grid-cols-2">
        <article className="surface p-7 md:p-8">
          <div className="flex items-center gap-4">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-secondary/15 text-[#6fe3dd]">
              <Icon name="building" className="h-5 w-5" />
            </span>
            <h3 className="text-xl font-extrabold text-ink">Templates by area</h3>
          </div>
          <p className="mt-4 text-[0.95rem] text-muted">
            Templates are designed for different areas of the organization:
          </p>
          <div className="mt-5">
            <BulletList items={TEMPLATE_AREAS} columns={2} />
          </div>
        </article>
        <article className="surface p-7 md:p-8">
          <div className="flex items-center gap-4">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-primary/20 text-[#ef8bed]">
              <Icon name="file" className="h-5 w-5" />
            </span>
            <h3 className="text-xl font-extrabold text-ink">Templates by data type</h3>
          </div>
          <p className="mt-4 text-[0.95rem] text-muted">
            They can also be categorized according to the information being
            imported:
          </p>
          <div className="mt-5">
            <BulletList items={TEMPLATE_TAGS} tone="primary" columns={2} />
          </div>
        </article>
      </div>

      <p className="mt-8 max-w-3xl border-l-2 border-secondary pl-5 text-[0.95rem] leading-relaxed text-muted">
        This structure helps organizations organize incoming files around the
        type of information they contain.
      </p>
    </Section>
  );
}
