import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import StepList from "@/components/ui/StepList";
import { PAYMENT_STEPS } from "@/content/managed-payroll";

const LANES = [
  { label: "Processing team", span: 2, tone: "bg-secondary", text: "text-secondary-dark", icon: "users" },
  { label: "Your authorization", span: 1, tone: "bg-primary", text: "text-primary", icon: "lock" },
  { label: "Banking arrangement", span: 3, tone: "bg-violet", text: "text-violet", icon: "building" },
];

function PaymentTrack() {
  return (
    <div aria-hidden data-draw-trigger className="relative mt-14 hidden md:block">
      <div className="absolute left-[8.33%] right-[8.33%] top-6 h-0.5 rounded-full bg-line">
        <div
          data-grow="x"
          className="h-full w-full origin-left rounded-full bg-[linear-gradient(90deg,var(--secondary),var(--primary)_50%,var(--violet))]"
        />
      </div>
      <div className="relative grid grid-cols-6">
        {PAYMENT_STEPS.map((step, index) => {
          const gate = index === 2;
          return (
            <div key={step.number} className="flex flex-col items-center">
              <span
                className={`mono relative grid h-12 w-12 place-items-center rounded-full border-4 border-[#f6f7fa] text-xs font-semibold shadow-[var(--shadow-sm)] ${
                  gate ? "bg-primary text-white" : "bg-white text-ink"
                }`}
              >
                {gate ? (
                  <>
                    <span className="absolute inset-0 animate-ping rounded-full bg-primary/25 [animation-duration:2.4s]" />
                    <Icon name="lock" className="h-4 w-4" />
                  </>
                ) : (
                  step.number
                )}
              </span>
            </div>
          );
        })}
      </div>
      <div className="mt-4 grid grid-cols-6 gap-2">
        {LANES.map((lane) => {
          return (
            <div
              key={lane.label}
              style={{ gridColumn: `span ${lane.span} / span ${lane.span}` }}
              className="flex flex-col items-center gap-2"
            >
              <span className={`h-1 w-full rounded-full ${lane.tone} opacity-30`} />
              <span className={`mono inline-flex items-center gap-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.14em] ${lane.text}`}>
                <Icon name={lane.icon} className="h-3.5 w-3.5" />
                {lane.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function PaymentSection() {
  return (
    <Section
      tone="tint"
      wide
      eyebrow="Payment control"
      title="Payments are prepared by the team and authorized by your organization."
      lead="Salary payments require clear separation between processing, payment authorization and bank execution. PaytoRoll’s managed service can prepare and coordinate payment instructions, with submission following customer authorization."
    >
      <PaymentTrack />
      <StepList steps={PAYMENT_STEPS} layout="grid" />
      <div className="mt-10 grid gap-4 md:grid-cols-[auto_1fr] md:items-center">
        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-ink text-white shadow-[var(--shadow-md)]">
          <Icon name="shield" className="h-6 w-6" />
        </span>
        <div className="space-y-2">
          <p className="text-lg font-extrabold leading-snug text-ink">
            PaytoRoll does not bypass the customer’s payment approval or bank
            controls.
          </p>
          <p className="text-[0.95rem] leading-relaxed text-muted">
            Your organization retains its bank mandate and responsibility for
            funding the disbursement.
          </p>
        </div>
      </div>
    </Section>
  );
}
