import FloatChip from "@/components/employees/FloatChip";
import ModuleSection from "@/components/employees/ModuleSection";
import Phone from "@/components/employees/Phone";
import Icon from "@/components/ui/Icon";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import { DOCUMENT_CAPABILITIES } from "@/content/employees";

const ICONS = ["file", "check", "upload", "plus"];

const DOCS = [
  ["Employment contract", "PDF", "bg-primary/10 text-primary", null],
  ["Workplace policy", "Policy", "bg-warning/15 text-[#b7791f]", "Acknowledge"],
  ["Offer letter", "PDF", "bg-violet/10 text-violet", null],
];

const REQUESTS = ["Salary certificate", "NOC", "Visa letter"];

function DocumentsScreen() {
  return (
    <Phone title="Documents">
      <div className="flex items-center gap-2 rounded-xl border border-line px-3 py-2">
        <Icon name="sparkle" className="h-3.5 w-3.5 text-muted" />
        <span className="text-[0.66rem] text-muted">Search documents</span>
      </div>

      <ul className="mt-3 grid gap-1.5">
        {DOCS.map(([name, type, tone, action]) => (
          <li key={name} className="group flex items-center gap-3 rounded-xl border border-line px-3 py-2.5 transition-colors hover:border-primary/30">
            <span className={`grid h-8 w-8 place-items-center rounded-lg ${tone}`}>
              <Icon name="file" className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[0.7rem] font-extrabold text-ink">{name}</p>
              <p className="mono text-[0.56rem] text-muted">{type}</p>
            </div>
            {action ? (
              <span className="relative overflow-hidden rounded-full bg-primary px-2 py-0.5 text-[0.56rem] font-bold text-white">
                {action}
                <span className="absolute inset-0 -translate-x-full animate-[shimmer_2.6s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-white/50 to-transparent" />
              </span>
            ) : (
              <Icon name="arrow" className="h-3.5 w-3.5 text-muted transition-transform group-hover:translate-x-0.5" />
            )}
          </li>
        ))}
      </ul>

      <div className="mt-3 rounded-[1.25rem] bg-page p-3">
        <p className="mono px-1 text-[0.58rem] uppercase tracking-[0.14em] text-muted">Request a document</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {REQUESTS.map((request) => (
            <span key={request} className="flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[0.62rem] font-bold text-ink">
              <Icon name="plus" className="h-3 w-3 text-primary" />
              {request}
            </span>
          ))}
        </div>
      </div>

      <span className="mt-3 flex items-center justify-center gap-2 rounded-xl border-2 border-dashed border-line py-3 text-[0.68rem] font-bold text-muted">
        <Icon name="upload" className="h-3.5 w-3.5" />
        Upload a personal document
      </span>
    </Phone>
  );
}

export default function DocumentsSection() {
  return (
    <ModuleSection
      number={8}
      reverse
      eyebrow="Employee documents"
      title="Keep important employment documents accessible."
      lead="Employees regularly need access to contracts, letters, workplace policies and personal documents. The Documents area is designed to provide a central place for these materials and related requests."
      items={DOCUMENT_CAPABILITIES}
      icons={ICONS}
      note="Give employees a more organized way to access documents and request the information they need."
      visual={
        <div className="relative">
          <div aria-hidden className="absolute left-0 top-10 hidden w-full translate-x-[22%] rotate-6 scale-90 opacity-80 md:block">
            <Phone title="Viewer">
              <ImagePlaceholder label="Employment letter document viewer" ratio="9 / 15" className="!rounded-[1.1rem]" />
            </Phone>
          </div>
          <div className="relative md:-translate-x-[14%]">
            <DocumentsScreen />
          </div>
          <FloatChip
            icon="check"
            title="Policy acknowledged"
            sub="Just now"
            tone="bg-success/15 text-success"
            position="left-0 bottom-16"
            parallax={70}
          />
        </div>
      }
    />
  );
}
