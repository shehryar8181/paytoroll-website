import InView from "@/components/motion/InView";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";

const RECORD_SECTIONS = [
  ["Particulars", "user", ["w-2/3", "w-1/2"]],
  ["Contact", "link", ["w-3/5", "w-2/5"]],
  ["Employment", "building", ["w-1/2", "w-3/4"]],
];

function RecordMock() {
  return (
    <InView threshold={0.4} aria-hidden className="relative rounded-[1.25rem] border border-line bg-page p-3">
      <div className="flex items-center gap-3 px-2 pb-3 pt-1">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-[linear-gradient(135deg,var(--secondary),var(--violet))] text-xs font-black text-white">
          SK
        </span>
        <div>
          <p className="text-sm font-extrabold text-ink">Employee record</p>
          <p className="mono text-[0.62rem] text-muted">People module · view access</p>
        </div>
      </div>
      <div className="grid gap-2">
        {RECORD_SECTIONS.map(([label, icon, widths]) => (
          <div key={label} className="flex items-center gap-3 rounded-xl bg-white px-3 py-3 shadow-[var(--shadow-sm)]">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-secondary/12 text-secondary-dark">
              <Icon name={icon} className="h-4 w-4" />
            </span>
            <div className="flex-1">
              <p className="text-xs font-extrabold text-ink">{label}</p>
              <div className="mt-1.5 flex gap-1.5">
                {widths.map((width) => (
                  <span key={width} className={`h-1.5 rounded-full bg-line ${width}`} />
                ))}
              </div>
            </div>
            <Icon name="check" className="h-4 w-4 text-success" strokeWidth={2.6} />
          </div>
        ))}

        <div className="relative overflow-hidden rounded-xl border border-dashed border-primary/35 bg-white px-3 py-3">
          <div className="flex items-center gap-3 transition-[filter] duration-700 group-data-[inview=true]/inview:blur-[3px]">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary/10 text-primary">
              <Icon name="card" className="h-4 w-4" />
            </span>
            <div className="flex-1">
              <p className="text-xs font-extrabold text-ink">Bank details</p>
              <p className="mono mt-1 text-[0.68rem] text-muted">IBAN •••• •••• 4821</p>
            </div>
          </div>
          <div className="absolute inset-0 grid scale-90 place-items-center opacity-0 transition-all delay-300 duration-500 ease-[var(--ease-spring)] group-data-[inview=true]/inview:scale-100 group-data-[inview=true]/inview:opacity-100">
            <span className="inline-flex items-center gap-2 rounded-full bg-ink px-3.5 py-1.5 text-xs font-extrabold text-white shadow-[var(--shadow-md)]">
              <Icon name="lock" className="h-3.5 w-3.5" />
              Restricted section
            </span>
          </div>
        </div>
      </div>
    </InView>
  );
}

export default function SectionPermissionsSection() {
  return (
    <Section wide>
      <div className="grid items-center gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <div>
          <p className="eyebrow eyebrow-primary">Granular access control</p>
          <h2 className="section-title mt-5">
            Access to a module does not mean access to every detail.
          </h2>
          <div className="mt-7 space-y-4 text-base leading-relaxed text-muted md:text-lg">
            <p>Some employee information is more sensitive than other information.</p>
            <p>
              A user may need access to employee records without needing access to
              every section within those records.
            </p>
            <p className="font-bold text-ink">
              PaytoRoll supports section-level permissions that allow access to be
              restricted within a module.
            </p>
          </div>
        </div>

        <div className="surface p-6 md:p-8">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-white">
              <Icon name="layers" className="h-5 w-5" />
            </span>
            <h3 className="text-lg font-extrabold text-ink">Example: Employee information</h3>
          </div>
          <div className="mt-5">
            <RecordMock />
          </div>
          <p className="mt-6 text-[0.95rem] leading-relaxed text-muted">
            A user may be allowed to access the People module and view employee
            particulars while remaining restricted from sensitive information such
            as bank details.
          </p>
          <p className="mt-3 text-[0.95rem] font-semibold leading-relaxed text-ink">
            This allows organizations to distinguish between general
            employee-record access and access to specific information within those
            records.
          </p>
        </div>
      </div>
    </Section>
  );
}
