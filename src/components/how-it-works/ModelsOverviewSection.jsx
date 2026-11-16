import ButtonLink from "@/components/ui/ButtonLink";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { MODEL_OVERVIEW } from "@/content/how-it-works";

const THEMES = [
  {
    card: "surface",
    icon: "users",
    badge: "bg-secondary/15 text-secondary-dark",
    link: "",
  },
  {
    card: "theme-dark border border-white/10",
    icon: "sparkle",
    badge: "bg-primary/25 text-[#ef8bed]",
    link: "",
  },
  {
    card: "theme-dark !bg-[linear-gradient(150deg,#a31aa1_0%,#5b2a9c_60%,#1a8f8a_130%)]",
    icon: "building",
    badge: "bg-white/15 text-white",
    link: "!text-white",
  },
];

export default function ModelsOverviewSection() {
  return (
    <Section
      tone="white"
      wide
      align="center"
      title="One platform. Three operating models."
      lead="The main difference between the three models is who is responsible for payroll processing."
    >
      <div className="mt-14 grid gap-4 lg:grid-cols-3">
        {MODEL_OVERVIEW.map((model, index) => {
          const theme = THEMES[index];
          return (
            <article
              key={model.number}
              className={`group relative flex flex-col overflow-hidden rounded-[1.75rem] p-7 transition-transform duration-500 ease-[var(--ease-out)] hover:-translate-y-1.5 md:p-8 ${theme.card}`}
            >
              {index > 0 ? (
                <div aria-hidden className="bg-grid mask-radial pointer-events-none absolute inset-0 opacity-50" />
              ) : null}
              <span
                aria-hidden
                className="pointer-events-none absolute -right-3 -top-8 select-none text-[8rem] font-black leading-none tracking-[-0.06em] text-current opacity-[0.06] transition-opacity duration-500 group-hover:opacity-[0.12]"
              >
                {model.number}
              </span>

              <div className="relative flex items-center gap-3">
                <span
                  className={`grid h-12 w-12 place-items-center rounded-2xl transition-transform duration-500 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:scale-110 ${theme.badge}`}
                >
                  <Icon name={theme.icon} />
                </span>
                <span className="mono text-xs text-muted">{model.number} / 03</span>
              </div>

              <h3 className="relative mt-7 text-[1.45rem] font-black leading-[1.15] tracking-[-0.02em] text-ink">
                {model.title}
              </h3>
              <p className="relative mt-3 text-base font-extrabold text-ink/85">{model.headline}</p>
              <p className="relative mt-3 flex-1 text-[0.95rem] leading-relaxed text-muted">{model.body}</p>

              <dl className="relative mt-7 grid gap-4 border-t border-line pt-5 text-sm">
                <div>
                  <dt className="mono flex items-center gap-2 text-[0.62rem] uppercase tracking-[0.14em] text-muted">
                    <span className={`grid h-6 w-6 place-items-center rounded-md ${theme.badge}`}>
                      <Icon name="settings" className="h-3 w-3" />
                    </span>
                    Processing responsibility
                  </dt>
                  <dd className="mt-1.5 pl-8 font-extrabold text-ink">{model.responsibility}</dd>
                </div>
                <div>
                  <dt className="mono flex items-center gap-2 text-[0.62rem] uppercase tracking-[0.14em] text-muted">
                    <span className={`grid h-6 w-6 place-items-center rounded-md ${theme.badge}`}>
                      <Icon name="check" className="h-3 w-3" strokeWidth={2.4} />
                    </span>
                    Best suited for
                  </dt>
                  <dd className="mt-1.5 pl-8 leading-relaxed text-muted">{model.suited}</dd>
                </div>
              </dl>

              <ButtonLink href={model.href} variant="ghost" className={`relative mt-7 self-start ${theme.link}`}>
                Learn more →
              </ButtonLink>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
