import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";

const STEPS = [
  {
    icon: "upload",
    text: "Once you submit your request, your enquiry is sent to a member of the PaytoRoll team.",
  },
  {
    icon: "users",
    text: "We’ll use the information you provide to understand your organization, preferred operating model and payroll requirements.",
  },
  {
    icon: "sparkle",
    text: "The conversation can then focus on the relevant PaytoRoll capabilities and services.",
    strong: true,
  },
];

export default function NextStepsSection() {
  return (
    <Section tone="tint" wide title="A conversation about your payroll operation.">
      <div data-draw-trigger className="relative mt-14">
        <div aria-hidden className="absolute left-[16%] right-[16%] top-7 hidden h-0.5 rounded-full bg-line md:block">
          <div
            data-grow="x"
            className="h-full w-full origin-left rounded-full bg-[linear-gradient(to_right,var(--primary),var(--violet),var(--secondary))]"
          />
        </div>
        <ol className="relative grid gap-4 md:grid-cols-3">
          {STEPS.map((step, index) => (
            <li key={step.icon} className="group flex flex-col md:items-center md:text-center">
              <span className="relative grid h-14 w-14 place-items-center rounded-2xl border border-line bg-white text-primary shadow-[var(--shadow-md)] transition-all duration-500 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                <Icon name={step.icon} className="h-6 w-6" />
                <span className="mono absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-ink text-[0.6rem] font-semibold text-white">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </span>
              <p
                className={`surface mt-6 flex-1 p-6 text-[0.98rem] leading-relaxed md:p-7 ${
                  step.strong ? "font-bold text-ink" : "text-muted"
                }`}
              >
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
