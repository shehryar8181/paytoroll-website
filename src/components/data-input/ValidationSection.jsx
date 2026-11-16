import InView from "@/components/motion/InView";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import StepList from "@/components/ui/StepList";
import { VALIDATION_STEPS } from "@/content/data-input";

const ROWS = [
  { row: 12, name: "A. Rahman", field: "IBAN", value: "AE07 0331 2345…", status: "ok" },
  { row: 13, name: "L. Okafor", field: "Email", value: "l.okafor@", status: "error", note: "Invalid email" },
  { row: 14, name: "S. Duarte", field: "Start date", value: "2026-11-01", status: "ok" },
  { row: 15, name: "K. Mehta", field: "IBAN", value: "—", status: "error", note: "Missing value" },
  { row: 16, name: "J. Lindqvist", field: "Phone", value: "+46 70 123…", status: "warn", note: "Format" },
];

const STATUS = {
  ok: "bg-success/15 text-success",
  warn: "bg-warning/15 text-[#b7791f]",
  error: "bg-error/10 text-error",
};

export default function ValidationSection() {
  return (
    <Section
      tone="tint"
      wide
      eyebrow="Data validation"
      title="Identify import issues before employee records are updated."
      lead="Importing a spreadsheet should involve more than selecting a file and sending its contents directly into the employee records. PaytoRoll’s shared employee-data import process is designed to provide a review stage before information is committed."
    >
      <div className="mt-14 grid items-start gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <StepList steps={VALIDATION_STEPS} className="lg:mt-0" />

        <InView threshold={0.3} data-reveal="scale" className="lg:sticky lg:top-28">
          <div className="shot-frame">
            <div className="flex items-center justify-between gap-3 border-b border-line bg-[#fbf9fc] px-5 py-4">
              <div>
                <p className="mono text-[0.6rem] uppercase tracking-[0.14em] text-muted">Staging · employees_contact.xlsx</p>
                <p className="text-base font-extrabold text-ink">Review import</p>
              </div>
              <div className="mono flex gap-1.5 text-[0.6rem] font-semibold">
                <span className="rounded-full bg-success/15 px-2 py-0.5 text-success">246 valid</span>
                <span className="rounded-full bg-error/10 px-2 py-0.5 text-error">2 errors</span>
              </div>
            </div>
            <div className="overflow-x-auto">
              <div className="min-w-[30rem]">
                <div className="mono grid grid-cols-[2.5rem_1.2fr_0.8fr_1.2fr_0.9fr] gap-3 px-5 py-2.5 text-[0.56rem] uppercase tracking-[0.12em] text-muted">
                  <span>Row</span>
                  <span>Employee</span>
                  <span>Field</span>
                  <span>Value</span>
                  <span>Result</span>
                </div>
                {ROWS.map((item, index) => (
                  <div
                    key={item.row}
                    className={`relative grid grid-cols-[2.5rem_1.2fr_0.8fr_1.2fr_0.9fr] items-center gap-3 border-t border-line px-5 py-2.5 text-[0.75rem] transition-colors duration-700 ${
                      item.status === "error" ? "group-data-[inview=true]/inview:bg-error/[0.05]" : ""
                    }`}
                    style={{ transitionDelay: `${500 + index * 150}ms` }}
                  >
                    {item.status === "error" ? (
                      <span
                        className="absolute inset-y-0 left-0 w-0.5 origin-top scale-y-0 bg-error transition-transform duration-500 group-data-[inview=true]/inview:scale-y-100"
                        style={{ transitionDelay: `${500 + index * 150}ms` }}
                      />
                    ) : null}
                    <span className="mono text-[0.65rem] text-muted">{item.row}</span>
                    <span className="font-bold text-ink">{item.name}</span>
                    <span className="text-muted">{item.field}</span>
                    <span className={`mono truncate text-[0.68rem] ${item.status === "error" ? "text-error" : "text-ink"}`}>
                      {item.value}
                    </span>
                    <span
                      className={`mono w-fit scale-75 rounded-full px-2 py-0.5 text-[0.58rem] font-semibold opacity-0 transition-all duration-500 ease-[var(--ease-spring)] group-data-[inview=true]/inview:scale-100 group-data-[inview=true]/inview:opacity-100 ${STATUS[item.status]}`}
                      style={{ transitionDelay: `${500 + index * 150}ms` }}
                    >
                      {item.note ?? "Valid"}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-[#fbf9fc] px-5 py-4">
              <span className="flex items-center gap-2 text-[0.75rem] font-bold text-muted">
                <Icon name="shield" className="h-4 w-4 text-secondary-dark" />
                Staged · awaiting approval
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-[0.75rem] font-extrabold text-white">
                <Icon name="check" className="h-3.5 w-3.5" strokeWidth={2.6} />
                Approve and commit
              </span>
            </div>
          </div>
        </InView>
      </div>

      <p className="mt-12 flex items-center gap-4 rounded-[1.5rem] bg-ink p-6 text-lg font-bold leading-snug text-white md:p-7">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white/10 text-[#6fe3dd]">
          <Icon name="check" className="h-5 w-5" strokeWidth={2.4} />
        </span>
        The result: Employee information goes through a review and approval step
        before it is committed to the relevant records.
      </p>
    </Section>
  );
}
