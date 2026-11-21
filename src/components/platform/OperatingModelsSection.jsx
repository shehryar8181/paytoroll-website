import ButtonLink from "@/components/ui/ButtonLink";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { PLATFORM_MODELS } from "@/content/platform";

const PORTALS = [
  ["globe", "Global Portal"],
  ["building", "Organization Portal"],
  ["user", "Employee Self-Service"],
];

const MODEL_THEMES = [
  { icon: "users", badge: "bg-secondary/15 text-[#c45bc2]", ring: "from-secondary/60" },
  { icon: "sparkle", badge: "bg-primary/25 text-[#c45bc2]", ring: "from-primary/70" },
  { icon: "building", badge: "bg-violet/30 text-[#b9a1f0]", ring: "from-violet/70" },
];

export default function OperatingModelsSection() {
  return (
    <Section
      tone="dark"
      wide
      eyebrow="Flexible payroll operations"
      title="The platform stays connected. The processing responsibility changes."
      lead="PaytoRoll supports three ways of operating payroll. Each model uses the connected platform, but the team responsible for processing is different."
    >
      <div data-draw-trigger className="mt-14">
        <div
          aria-hidden
          data-reveal="clip"
          className="flex flex-wrap items-center justify-between gap-4 rounded-[1.5rem] border border-white/10 bg-white/[0.05] px-5 py-4"
        >
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-[image:var(--grad-brand)] text-white">
              <Icon name="layers" className="h-5 w-5" />
            </span>
            <p className="mono text-[0.66rem] uppercase tracking-[0.16em] text-white/60">
              Connected platform
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {PORTALS.map(([icon, label]) => (
              <span
                key={label}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-xs font-bold text-white/80"
              >
                <Icon name={icon} className="h-3.5 w-3.5 text-[#c45bc2]" />
                {label}
              </span>
            ))}
          </div>
        </div>

        <div aria-hidden className="hidden h-12 grid-cols-3 lg:grid">
          {MODEL_THEMES.map((theme) => (
            <div key={theme.icon} className="flex justify-center">
              <div className="h-full w-px bg-white/10">
                <div
                  data-grow
                  data-grow-start="top 70%"
                  data-grow-end="top 30%"
                  className={`h-full w-full origin-top bg-gradient-to-b ${theme.ring} to-transparent`}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 grid gap-4 lg:mt-0 lg:grid-cols-3">
          {PLATFORM_MODELS.map((model, index) => {
            const [label, headline] = model.title.split(" — ");
            const theme = MODEL_THEMES[index];
            return (
              <article key={model.title} className="surface group flex flex-col p-7 md:p-8">
                <div className="flex items-center justify-between gap-4">
                  <span
                    className={`grid h-12 w-12 place-items-center rounded-2xl transition-transform duration-500 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:scale-110 ${theme.badge}`}
                  >
                    <Icon name={theme.icon} />
                  </span>
                  <span className="mono text-xs text-white/40">
                    {String(index + 1).padStart(2, "0")} / 03
                  </span>
                </div>
                <h3 className="mt-7">
                  <span className={`inline-flex rounded-full px-3 py-1 text-xs font-extrabold ${theme.badge}`}>
                    {label}
                    <span className="sr-only"> — </span>
                  </span>
                  <span className="mt-4 block text-[1.45rem] font-black leading-[1.15] tracking-[-0.02em] text-white">
                    {headline}
                  </span>
                </h3>
                <p className="mt-4 flex-1 text-[0.95rem] leading-relaxed text-muted">{model.body}</p>
              </article>
            );
          })}
        </div>
      </div>

      <ButtonLink href="/how-it-works" variant="ghost" className="mt-10">
        Compare the three payroll operating models →
      </ButtonLink>
    </Section>
  );
}
