import StackedCards from "@/components/motion/StackedCards";
import ButtonLink from "@/components/ui/ButtonLink";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import Section from "@/components/ui/Section";
import { OFFERINGS } from "@/content/home";

const THEMES = [
  {
    card: "bg-white border border-line",
    pill: "bg-primary/10 text-primary",
    image: "Your payroll team working in the Organization Portal",
    tone: "light",
    button: "primary",
  },
  {
    card: "theme-dark",
    pill: "bg-secondary/15 text-[#6fe3dd]",
    image: "PaytoRoll specialists processing a payroll cycle",
    tone: "dark",
    button: "inverse",
  },
  {
    card: "theme-dark !bg-[linear-gradient(140deg,#a31aa1_0%,#5b2a9c_55%,#1a8f8a_120%)]",
    pill: "bg-white/15 text-white",
    image: "Bureau team managing multiple client organizations",
    tone: "dark",
    button: "inverse",
  },
];

export default function OfferingsSection() {
  return (
    <Section
      wide
      eyebrow="Three ways to work with PaytoRoll"
      title="Choose how your payroll gets managed."
      lead="Different businesses need different levels of operational involvement. PaytoRoll supports three ways to work."
    >
      <StackedCards className="mt-14">
        {OFFERINGS.map((item, index) => {
          const [label, headline] = item.title.split(" — ");
          const theme = THEMES[index];
          return (
            <article
              key={item.number}
              className={`relative overflow-hidden rounded-[2rem] p-6 shadow-[var(--shadow-lg)] md:p-10 lg:p-12 ${theme.card}`}
            >
              {theme.tone === "dark" ? (
                <div aria-hidden className="bg-grid mask-radial pointer-events-none absolute inset-0 opacity-50" />
              ) : null}
              <div className="relative grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
                <div>
                  <div className="flex items-center gap-4">
                    <span className="mono text-sm font-medium text-muted">{item.number} / 03</span>
                    <span className={`rounded-full px-3 py-1 text-xs font-extrabold ${theme.pill}`}>
                      {label}
                    </span>
                  </div>
                  <h3 className="mt-6 text-[1.6rem] md:text-[3.4vw] lg:text-[2.3vw] font-extrabold leading-[1.05] tracking-[-0.035em] text-ink">
                    {headline}
                  </h3>
                  <p className="mt-5 max-w-xl text-base leading-relaxed text-muted md:text-[1.05rem]">
                    {item.body}
                  </p>
                  <ButtonLink href={item.href} variant={theme.button} className="mt-8">
                    {item.cta}
                  </ButtonLink>
                </div>
                <ImagePlaceholder label={theme.image} tone={theme.tone} ratio="5 / 4" />
              </div>
            </article>
          );
        })}
      </StackedCards>
    </Section>
  );
}
