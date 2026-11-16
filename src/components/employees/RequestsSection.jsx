import InView from "@/components/motion/InView";
import FloatChip from "@/components/employees/FloatChip";
import ModuleSection from "@/components/employees/ModuleSection";
import Phone from "@/components/employees/Phone";
import Icon from "@/components/ui/Icon";
import { REQUEST_CAPABILITIES } from "@/content/employees";

const ICONS = ["flow", "layers", "arrow", "users"];

const STAGES = ["Submitted", "Manager review", "HR review", "Finance review", "Payroll review"];
const CURRENT = 2;

function RequestsScreen() {
  return (
    <Phone title="My Requests">
      <div className="flex gap-1 rounded-full bg-page p-1">
        <span className="flex-1 rounded-full bg-ink py-1.5 text-center text-[0.66rem] font-bold text-white">My requests</span>
        <span className="flex flex-1 items-center justify-center gap-1.5 py-1.5 text-[0.66rem] font-bold text-muted">
          Approvals
          <span className="mono grid h-4 min-w-4 place-items-center rounded-full bg-primary px-1 text-[0.55rem] text-white">3</span>
        </span>
      </div>

      <div className="mt-3 rounded-[1.25rem] border border-line p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-extrabold text-ink">Salary certificate</p>
            <p className="mono text-[0.56rem] text-muted">Document request</p>
          </div>
          <span className="rounded-full bg-warning/15 px-2 py-0.5 text-[0.58rem] font-bold text-[#b7791f]">In review</span>
        </div>

        <InView as="ol" threshold={0.5} className="relative mt-4 grid gap-3">
          <span className="absolute bottom-3 left-[0.6875rem] top-3 w-0.5 bg-line" />
          <span
            className="absolute left-[0.6875rem] top-3 w-0.5 origin-top scale-y-0 bg-[image:var(--grad-brand)] transition-transform delay-200 duration-[1400ms] ease-[var(--ease-out)] group-data-[inview=true]/inview:scale-y-100"
            style={{ height: `calc(${(CURRENT / (STAGES.length - 1)) * 100}% - 1.5rem)` }}
          />
          {STAGES.map((stage, index) => {
            const done = index < CURRENT;
            const current = index === CURRENT;
            return (
              <li key={stage} className="relative flex items-center gap-3">
                <span
                  className={`relative grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 border-white text-white transition-colors duration-500 ${
                    done
                      ? "bg-line group-data-[inview=true]/inview:bg-secondary"
                      : current
                        ? "bg-line group-data-[inview=true]/inview:bg-primary"
                        : "bg-line"
                  }`}
                  style={{ transitionDelay: `${200 + index * 450}ms` }}
                >
                  {current ? (
                    <span className="absolute inset-0 animate-ping rounded-full bg-primary/30 [animation-duration:2s]" />
                  ) : null}
                  {done ? <Icon name="check" className="h-3 w-3" strokeWidth={3} /> : null}
                  {current ? <span className="h-1.5 w-1.5 rounded-full bg-white" /> : null}
                </span>
                <span className={`flex-1 text-[0.7rem] font-bold ${index <= CURRENT ? "text-ink" : "text-muted"}`}>
                  {stage}
                </span>
                {current ? <span className="mono text-[0.55rem] uppercase tracking-[0.1em] text-primary">Now</span> : null}
              </li>
            );
          })}
        </InView>
      </div>

      <span className="mt-3 flex items-center justify-center rounded-xl border border-line py-2.5 text-[0.68rem] font-extrabold text-muted">
        Withdraw request
      </span>
    </Phone>
  );
}

export default function RequestsSection() {
  return (
    <ModuleSection
      number={9}
      tone="dark"
      eyebrow="Requests and approvals"
      title="Know what’s been submitted and what needs attention."
      lead="Employee requests can involve different people and departments. Employees need visibility into where a request stands and what happens next. My Requests is designed to provide an overview of submitted requests and their progress."
      items={REQUEST_CAPABILITIES}
      icons={ICONS}
      note="This brings employee requests and the people responsible for approving them into one connected workflow."
      strongNote
      visual={
        <>
          <RequestsScreen />
          <FloatChip
            icon="users"
            title="Approvals queue"
            sub="Manager view"
            tone="bg-warning/15 text-[#b7791f]"
            position="-right-4 top-24"
            parallax={70}
          />
        </>
      }
    />
  );
}
