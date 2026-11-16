import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";

const EARNINGS = [72, 54, 40];
const DEDUCTIONS = [60, 46, 34];

function Rows({ widths, tone }) {
  return (
    <div className="grid gap-2">
      {widths.map((width, index) => (
        <div key={index} className="flex items-center justify-between gap-3">
          <span className="h-1.5 rounded-full bg-ink/10" style={{ width: `${width}%` }} />
          <span className={`h-1.5 w-10 rounded-full ${tone}`} />
        </div>
      ))}
    </div>
  );
}

export default function PayslipTemplatesSection() {
  return (
    <Section
      tone="tint"
      wide
      eyebrow="Employee pay documents"
      title="Organize how employee payroll information is presented."
    >
      <div className="mt-12 grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <div className="space-y-4 text-base leading-relaxed text-muted md:text-lg">
          <p>
            Payslips are an important payroll output. They show employees the
            earnings, deductions and other information associated with their pay.
          </p>
          <p>PaytoRoll’s reporting setup includes payslip template configuration.</p>
          <p>
            Maintain the document template used for employee payslips, including
            the associated file upload.
          </p>
          <p className="flex items-start gap-3 rounded-2xl border border-dashed border-primary/30 bg-white/60 p-5 text-[0.95rem] font-semibold text-ink">
            <Icon name="user" className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
            The payroll and employee experiences are connected through the wider
            platform, with payslips forming part of the employee payroll
            information.
          </p>
        </div>

        <div aria-hidden data-reveal="scale" className="group relative mx-auto w-full max-w-md">
          <div className="absolute inset-x-8 -bottom-4 top-6 rotate-3 rounded-[1.5rem] border border-line bg-white/60 shadow-[var(--shadow-md)] transition-transform duration-700 ease-[var(--ease-out)] group-hover:rotate-6" />
          <div className="relative rounded-[1.5rem] border border-line bg-white p-6 shadow-[var(--shadow-lg)] transition-transform duration-700 ease-[var(--ease-out)] group-hover:-translate-y-2 group-hover:-rotate-1">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[image:var(--grad-brand)] text-white">
                  <span className="h-3.5 w-3.5 rounded-[30%] bg-white/95" />
                </span>
                <div className="grid gap-1.5">
                  <span className="h-2 w-24 rounded-full bg-ink/15" />
                  <span className="h-1.5 w-16 rounded-full bg-ink/8" />
                </div>
              </div>
              <span className="mono rounded-full bg-primary/10 px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.12em] text-primary">
                Payslip
              </span>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 rounded-xl bg-page p-3">
              {["Employee", "Period"].map((label) => (
                <div key={label}>
                  <p className="mono text-[0.56rem] uppercase tracking-[0.12em] text-muted">{label}</p>
                  <span className="mt-1.5 block h-1.5 w-3/4 rounded-full bg-ink/12" />
                </div>
              ))}
            </div>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <p className="mono mb-3 text-[0.6rem] uppercase tracking-[0.12em] text-secondary-dark">Earnings</p>
                <Rows widths={EARNINGS} tone="bg-secondary/40" />
              </div>
              <div>
                <p className="mono mb-3 text-[0.6rem] uppercase tracking-[0.12em] text-primary">Deductions</p>
                <Rows widths={DEDUCTIONS} tone="bg-primary/30" />
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between rounded-xl bg-ink px-4 py-3 text-white">
              <span className="mono text-[0.62rem] uppercase tracking-[0.14em] text-white/60">Net pay</span>
              <span className="h-2.5 w-20 rounded-full bg-[image:var(--grad-brand)]" />
            </div>
          </div>

          <div data-parallax="30" className="absolute -bottom-8 -left-6 md:-left-12">
            <div className="glass flex animate-[float-y_6s_ease-in-out_infinite] items-center gap-3 rounded-2xl px-4 py-3">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-secondary/15 text-secondary-dark">
                <Icon name="upload" className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-extrabold text-ink">payslip-template.pdf</p>
                <div className="mt-1.5 h-1 w-28 overflow-hidden rounded-full bg-ink/8">
                  <div className="h-full origin-left animate-[progress-x_2.4s_var(--ease-out)_infinite] rounded-full bg-secondary" />
                </div>
              </div>
            </div>
          </div>

          <div className="absolute -right-3 -top-4 md:-right-8">
            <span className="glass flex items-center gap-2 rounded-full px-3 py-2 text-[0.7rem] font-extrabold text-ink">
              <Icon name="file" className="h-3.5 w-3.5 text-primary" />
              Template · Active
            </span>
          </div>
        </div>
      </div>
    </Section>
  );
}
