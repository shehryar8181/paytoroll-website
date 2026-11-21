import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { PAYMENT_STEPS } from "@/content/payroll-cycle";

const LANES = [
  { label: "Processing", tone: "bg-secondary/15 text-secondary-dark", icon: "settings" },
  { label: "Processing", tone: "bg-secondary/15 text-secondary-dark", icon: "check" },
  { label: "Customer authorization", tone: "bg-primary text-white", icon: "shield", featured: true },
  { label: "Banking", tone: "bg-violet/10 text-violet", icon: "link" },
  { label: "Banking", tone: "bg-violet/10 text-violet", icon: "clock" },
  { label: "Cycle", tone: "bg-ink/[0.06] text-muted", icon: "flow" },
];

export default function PaymentSection() {
  return (
    <Section
      wide
      eyebrow="Payment controls"
      title="Keep payroll processing separate from payment authorization."
      lead="Salary payments require both processing coordination and appropriate authorization. PaytoRoll’s payroll operating model separates the preparation of payment files from the customer’s authority to approve them."
    >
      <div data-draw-trigger className="relative mt-14">
        <div aria-hidden className="absolute left-0 right-0 top-5 hidden h-0.5 rounded-full bg-line lg:block">
          <div
            data-grow="x"
            className="h-full w-full origin-left rounded-full bg-[linear-gradient(to_right,var(--secondary),var(--primary)_45%,var(--violet))]"
          />
        </div>

        <ol className="relative grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-5 lg:gap-y-6">
          {PAYMENT_STEPS.map((step, index) => {
            const lane = LANES[index];
            return (
              <li key={step.number} className="group relative">
                <span
                  className={`mono relative z-10 grid h-10 w-10 place-items-center rounded-full border text-xs font-semibold shadow-[var(--shadow-sm)] transition-all duration-500 ease-[var(--ease-spring)] group-hover:scale-110 ${
                    lane.featured
                      ? "border-primary bg-primary text-white"
                      : "border-line bg-white text-ink group-hover:border-primary group-hover:bg-primary group-hover:text-white"
                  }`}
                >
                  {step.number}
                </span>
                <div
                  data-lift
                  className={`surface mt-4 p-6 md:p-7 ${
                    lane.featured ? "border-primary/40 shadow-[0_20px_50px_-24px_rgba(163,26,161,0.55)]" : ""
                  }`}
                >
                  <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.68rem] font-extrabold ${lane.tone}`}>
                    <Icon name={lane.icon} className="h-3 w-3" strokeWidth={2.4} />
                    {lane.label}
                  </span>
                  <h3 className="mt-4 text-lg font-extrabold text-ink">{step.title}</h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{step.body}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      <p className="mt-10 flex items-center gap-4 rounded-[1.5rem] bg-ink p-6 text-lg font-bold leading-snug text-white md:p-7">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white/10 text-[#c45bc2]">
          <Icon name="lock" className="h-5 w-5" />
        </span>
        Customer funding, bank mandates and payment authorization remain with the
        organization.
      </p>
    </Section>
  );
}
