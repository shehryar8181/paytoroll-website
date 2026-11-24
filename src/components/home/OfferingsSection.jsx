import StackedCards from "@/components/motion/StackedCards";
import ButtonLink from "@/components/ui/ButtonLink";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import Section from "@/components/ui/Section";
import { OFFERINGS } from "@/content/home";

const THEMES = [
  {
    card: "bg-white ring-1 ring-line",
    pill: "bg-primary/10 text-primary",
    numeral: "[--outline:color-mix(in_srgb,var(--primary)_32%,transparent)]",
    button: "primary",
    tilt: "lg:rotate-[1.5deg]",
    tone: "light",
    image: "Your payroll team working in the Organization Portal",
  },
  {
    card: "theme-dark",
    pill: "bg-secondary/15 text-[#6fe3dd]",
    numeral: "[--outline:rgba(111,227,221,0.4)]",
    button: "inverse",
    tilt: "lg:-rotate-[1.5deg]",
    tone: "dark",
    image: "PaytoRoll specialists processing a payroll cycle",
  },
  {
    card: "theme-dark !bg-[image:var(--grad-deep)]",
    pill: "bg-white/15 text-white",
    numeral: "[--outline:rgba(255,255,255,0.38)]",
    button: "inverse",
    tilt: "lg:rotate-[1.5deg]",
    tone: "dark",
    image: "Bureau team managing multiple client organizations",
  },
];

export default function OfferingsSection() {
  return (
    <Section
      wide
      eyebrow="Three ways to work with PaytoRoll"
      title="Choose how your payroll gets managed."
      lead="Different businesses need different levels of operational involvement. PaytoRoll supports three ways to work."
      className="pt-4 md:pt-[2vw]"
    >
      <StackedCards className="mt-14">
        {OFFERINGS.map((item, index) => {
          const [label, headline] = item.title.split(" — ");
          const theme = THEMES[index];
          return (
            <article
              key={item.number}
              className={`relative overflow-hidden rounded-[2rem] p-6 shadow-[var(--shadow-lg)] md:p-10 lg:p-14 ${theme.card}`}
            >
              {index > 0 ? (
                <div aria-hidden className="bg-grid mask-radial pointer-events-none absolute inset-0 opacity-50" />
              ) : null}
              <span
                aria-hidden
                className={`text-outline pointer-events-none absolute right-5 top-2 select-none text-[5.5rem] font-medium leading-none tracking-[-0.06em] md:text-[9rem] lg:-bottom-[0.24em] lg:left-[0.02em] lg:right-auto lg:top-auto lg:text-[19rem] ${theme.numeral}`}
              >
                {item.number}
              </span>

              <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
                <div className="lg:pb-36">
                  <span className={`inline-flex rounded-full px-3.5 py-1.5 text-xs font-extrabold ${theme.pill}`}>
                    {label}
                  </span>
                  <h3 className="mt-6 max-w-[14ch] text-[2rem] font-medium leading-[1] tracking-[-0.045em] text-ink md:text-[4.6vw] lg:text-[3.5vw]">
                    {headline}
                  </h3>
                  <p className="mt-6 max-w-md text-base leading-relaxed text-muted md:text-[1.05rem]">
                    {item.summary}
                  </p>
                  <ButtonLink href={item.href} variant={theme.button} className="mt-8">
                    {item.cta}
                  </ButtonLink>
                </div>

                <div className={theme.tilt}>
                  <ImagePlaceholder label={theme.image} tone={theme.tone} ratio="5 / 4" />
                </div>
              </div>
            </article>
          );
        })}
      </StackedCards>
    </Section>
  );
}
