import CapabilityList from "@/components/organizations/CapabilityList";
import Section from "@/components/ui/Section";

/** Alternating split layout used by every Employee Self-Service module. */
export default function ModuleSection({
  number,
  tone = "page",
  eyebrow,
  title,
  lead,
  items,
  icons,
  note,
  strongNote = false,
  visual,
  reverse = false,
  children,
}) {
  const dark = tone === "dark";
  const label = String(number).padStart(2, "0");

  return (
    <Section tone={tone} wide>
      <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <p className={`eyebrow ${number % 2 === 0 ? "eyebrow-primary" : ""}`}>{eyebrow}</p>
            <span aria-hidden className="mono text-xs font-medium text-muted">
              {label} / 10
            </span>
          </div>
          <h2 className="section-title mt-5">{title}</h2>
          <p className="section-lead">{lead}</p>
          {items ? (
            <CapabilityList items={items} icons={icons} soft={tone === "white"} className="mt-10" />
          ) : null}
          {children}
          {note ? (
            <p
              className={`mt-7 flex items-start gap-2.5 text-[0.95rem] leading-relaxed ${
                strongNote ? "font-semibold text-ink" : "text-muted"
              }`}
            >
              <span className="mt-[0.5rem] h-1.5 w-1.5 shrink-0 rounded-full bg-secondary" />
              {note}
            </p>
          ) : null}
        </div>

        <div className={`relative py-6 ${reverse ? "lg:order-first" : ""}`}>
          <span
            aria-hidden
            className={`pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none text-[clamp(12rem,24vw,20rem)] font-black leading-none tracking-[-0.08em] ${
              dark ? "text-white/[0.04]" : "text-[#341b4d]/[0.05]"
            }`}
          >
            {label}
          </span>
          <div data-reveal="scale" className="relative">
            {visual}
          </div>
        </div>
      </div>
    </Section>
  );
}
