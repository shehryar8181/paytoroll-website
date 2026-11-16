import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { PROGRESSION_ITEMS } from "@/content/workflows";

const AVATARS = [
  ["JM", "from-primary to-violet"],
  ["SR", "from-secondary to-secondary-dark"],
  ["LT", "from-violet to-primary"],
];

function Avatar({ initials, gradient, state }) {
  return (
    <span className="relative">
      <span
        className={`grid h-11 w-11 place-items-center rounded-full bg-linear-to-br text-xs font-extrabold text-white ring-4 ring-white transition-all duration-500 ${gradient} ${
          state === "idle" ? "opacity-35 grayscale" : ""
        }`}
      >
        {initials}
      </span>
      {state === "done" ? (
        <span className="absolute -bottom-1 -right-1 grid h-5 w-5 place-items-center rounded-full bg-success text-white ring-2 ring-white">
          <Icon name="check" className="h-3 w-3" strokeWidth={3} />
        </span>
      ) : null}
    </span>
  );
}

const VISUALS = [
  <div key="all" className="flex items-center gap-4">
    <div className="flex -space-x-2">
      {AVATARS.map(([initials, gradient]) => (
        <Avatar key={initials} initials={initials} gradient={gradient} state="done" />
      ))}
    </div>
    <span className="mono rounded-full bg-success/12 px-2.5 py-1 text-[0.66rem] font-semibold text-success">3 / 3 approved</span>
  </div>,
  <div key="first" className="flex items-center gap-4">
    <div className="flex -space-x-2">
      {AVATARS.map(([initials, gradient], index) => (
        <Avatar key={initials} initials={initials} gradient={gradient} state={index === 0 ? "done" : "idle"} />
      ))}
    </div>
    <span className="mono rounded-full bg-primary/10 px-2.5 py-1 text-[0.66rem] font-semibold text-primary">First response · JM</span>
  </div>,
  <div key="auto" className="flex items-center gap-2">
    <span className="mono rounded-lg border border-line bg-white px-2.5 py-1.5 text-[0.64rem] text-muted">Conditions met</span>
    <Icon name="arrow" className="h-4 w-4 text-muted" />
    <span className="flex items-center gap-1.5 rounded-lg bg-success px-2.5 py-1.5 text-[0.66rem] font-extrabold text-white">
      <Icon name="sparkle" className="h-3.5 w-3.5" />
      Auto
    </span>
  </div>,
  <div key="escalate" className="flex items-center gap-3">
    <span className="relative grid h-12 w-12 place-items-center">
      <svg viewBox="0 0 48 48" className="absolute inset-0 -rotate-90" aria-hidden>
        <circle cx="24" cy="24" r="20" fill="none" stroke="var(--line)" strokeWidth="4" />
        <circle
          cx="24"
          cy="24"
          r="20"
          fill="none"
          stroke="var(--warning)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray="126"
          strokeDashoffset="32"
          className="transition-[stroke-dashoffset] duration-1000 group-hover:[stroke-dashoffset:0]"
        />
      </svg>
      <span className="mono text-[0.62rem] font-semibold text-ink">48h</span>
    </span>
    <Icon name="arrow" className="h-4 w-4 text-muted transition-transform duration-500 group-hover:translate-x-1" />
    <Avatar initials="DH" gradient="from-warning to-error" state="active" />
  </div>,
  <div key="notify" className="relative h-14 w-full max-w-[13rem]">
    {["Action required", "Step moved"].map((label, index) => (
      <span
        key={label}
        className={`absolute inset-x-0 flex items-center gap-2 rounded-xl border border-line bg-white px-3 py-2 text-[0.68rem] font-bold text-ink shadow-[var(--shadow-sm)] transition-transform duration-500 ease-[var(--ease-spring)] ${
          index === 0 ? "top-0 z-10 group-hover:-translate-y-1" : "top-3 scale-95 opacity-70 group-hover:translate-y-2"
        }`}
      >
        <span className={`h-2 w-2 rounded-full ${index === 0 ? "bg-primary" : "bg-secondary"}`} />
        {label}
      </span>
    ))}
  </div>,
];

export default function ProgressionSection() {
  return (
    <Section
      tone="tint"
      wide
      eyebrow="Workflow progression"
      title="Define what happens when approvals are completed or delayed."
      lead="Approval processes can involve several people, and not every step should necessarily use the same completion rule. PaytoRoll’s workflow model includes different ways to determine when a step has finished."
    >
      <div className="mt-14 grid gap-4 md:grid-cols-6">
        {PROGRESSION_ITEMS.map((item, index) => (
          <article
            key={item.title}
            className={`surface group flex flex-col p-6 md:p-7 ${index < 2 ? "md:col-span-3" : "md:col-span-2"}`}
          >
            <div aria-hidden className="flex min-h-16 items-center rounded-[1rem] border border-line bg-page/70 px-4 py-4">
              {VISUALS[index]}
            </div>
            <div className="mt-6 flex items-center gap-3">
              <span className="mono text-xs text-muted/60">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="text-lg font-extrabold text-ink">{item.title}</h3>
            </div>
            <p className="mt-2.5 text-[0.93rem] leading-relaxed text-muted">{item.body}</p>
          </article>
        ))}
      </div>
      <p className="mt-10 max-w-3xl text-[0.95rem] leading-relaxed text-muted">
        These mechanisms provide a structure for managing the progress of
        approval activities and identifying tasks requiring attention.
      </p>
    </Section>
  );
}
