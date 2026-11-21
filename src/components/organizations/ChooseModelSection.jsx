import ButtonLink from "@/components/ui/ButtonLink";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { ORG_MODELS } from "@/content/organizations";

const THEMES = [
  {
    card: "surface",
    icon: "users",
    badge: "bg-primary/10 text-primary",
    iconTone: "bg-primary text-white",
    split: [
      ["Processing", "Your team"],
      ["Approvals", "Your team"],
    ],
  },
  {
    card: "theme-dark !bg-[linear-gradient(140deg,#a31aa1_0%,#5b2a9c_55%,#7e1480_120%)] shadow-[var(--shadow-lg)]",
    icon: "sparkle",
    badge: "bg-white/15 text-white",
    iconTone: "bg-white text-primary",
    split: [
      ["Processing", "PaytoRoll"],
      ["Approvals", "Your team"],
    ],
  },
];

export default function ChooseModelSection() {
  return (
    <Section
      wide
      title="Run payroll yourself or let our specialists handle processing."
      lead="Your organization can choose the level of operational involvement that suits its team and resources."
    >
      <div className="relative mt-14 grid gap-4 lg:grid-cols-2 lg:gap-6">
        <div
          aria-hidden
          className="absolute left-1/2 top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 lg:block"
        >
          <span className="relative grid h-14 w-14 place-items-center rounded-full border-4 border-page bg-ink text-sm font-black text-white shadow-[var(--shadow-md)]">
            <span className="absolute inset-0 animate-ping rounded-full bg-primary/20 [animation-duration:2.6s]" />
            or
          </span>
        </div>

        {ORG_MODELS.map((model, index) => {
          const theme = THEMES[index];
          return (
            <article
              key={model.title}
              className={`group relative flex flex-col overflow-hidden rounded-[2rem] p-7 transition-transform duration-500 ease-[var(--ease-out)] hover:-translate-y-1 md:p-10 ${theme.card}`}
            >
              {index === 1 ? (
                <div aria-hidden className="bg-grid mask-radial pointer-events-none absolute inset-0 opacity-50" />
              ) : null}
              <div className="relative flex items-center justify-between gap-4">
                <span
                  className={`grid h-12 w-12 place-items-center rounded-2xl transition-transform duration-500 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:scale-110 ${theme.iconTone}`}
                >
                  <Icon name={theme.icon} />
                </span>
                <span className={`mono rounded-full px-3 py-1 text-[0.66rem] font-semibold uppercase tracking-[0.14em] ${theme.badge}`}>
                  Model {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <h3 className="relative mt-8 text-[clamp(1.5rem,2.2vw,1.9rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-ink">
                {model.title}
              </h3>
              <p className="relative mt-3 text-lg font-bold text-ink/80">{model.headline}</p>
              <p className="relative mt-4 flex-1 text-[0.97rem] leading-relaxed text-muted">{model.body}</p>

              <div aria-hidden className="relative mt-7 grid grid-cols-2 gap-2">
                {theme.split.map(([label, owner]) => (
                  <div
                    key={label}
                    className={`rounded-2xl border px-4 py-3 ${
                      index === 1 ? "border-white/15 bg-white/10" : "border-line bg-page"
                    }`}
                  >
                    <p className="mono text-[0.6rem] uppercase tracking-[0.14em] text-muted">{label}</p>
                    <p className="mt-1 flex items-center gap-2 text-sm font-extrabold text-ink">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          owner === "PaytoRoll" ? "bg-secondary" : index === 1 ? "bg-white" : "bg-primary"
                        }`}
                      />
                      {owner}
                    </p>
                  </div>
                ))}
              </div>

              <p
                className={`relative mt-4 rounded-2xl p-5 text-[0.95rem] leading-relaxed text-muted ${
                  index === 1 ? "bg-night/25" : "bg-[linear-gradient(120deg,rgba(163,26,161,0.06),rgba(30,192,185,0.06))]"
                }`}
              >
                <strong className="text-ink">Best suited for:</strong> {model.suited}
              </p>

              <ButtonLink
                href={model.href}
                variant={index === 1 ? "inverse" : "primary"}
                className="relative mt-8 self-start"
              >
                {model.cta}
              </ButtonLink>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
