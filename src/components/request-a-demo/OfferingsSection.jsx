import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { FORM_FIELDS, OFFERINGS } from "@/content/request-a-demo";

const THEMES = [
  { icon: "users", badge: "bg-secondary/15 text-secondary-dark", glow: "bg-secondary/20" },
  { icon: "sparkle", badge: "bg-primary/10 text-primary", glow: "bg-primary/20" },
  { icon: "building", badge: "bg-violet/10 text-violet", glow: "bg-violet/20" },
];

export default function OfferingsSection() {
  return (
    <Section tone="white" wide align="center" title="What brings you to PaytoRoll?">
      <div className="mt-14 grid gap-4 md:grid-cols-3">
        {OFFERINGS.map((item, index) => {
          const theme = THEMES[index];
          const [label, headline] = item.title.split(" — ");
          return (
            <a
              key={item.title}
              href="#demo-form"
              data-demo-model={FORM_FIELDS.models[index].value}
              data-cursor="Select"
              className="surface group relative flex flex-col overflow-hidden !bg-page p-7 md:p-8"
              data-lift
            >
              <div aria-hidden className={`orb -right-16 -top-16 h-44 w-44 opacity-0 transition-opacity duration-700 group-hover:opacity-100 ${theme.glow}`} />
              <div className="relative flex items-center justify-between">
                <span
                  className={`grid h-12 w-12 place-items-center rounded-2xl transition-transform duration-500 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:scale-110 ${theme.badge}`}
                >
                  <Icon name={theme.icon} />
                </span>
                <span className="mono text-xs text-muted/60">{String(index + 1).padStart(2, "0")} / 03</span>
              </div>
              <h3 className="relative mt-8 text-xl font-black leading-snug tracking-[-0.02em] text-ink">
                {label}
                {headline ? (
                  <>
                    <span className="sr-only"> — </span>
                    <span className="block text-base font-extrabold text-ink/75">{headline}</span>
                  </>
                ) : null}
              </h3>
              <p className="relative mt-3 flex-1 text-[0.95rem] leading-relaxed text-muted">{item.body}</p>
              <span
                aria-hidden
                className="relative mt-7 grid h-10 w-10 place-items-center self-end rounded-full border border-line bg-white text-primary transition-all duration-500 ease-[var(--ease-out)] group-hover:border-primary group-hover:bg-primary group-hover:text-white"
              >
                <Icon name="arrow" className="h-4 w-4 rotate-90" strokeWidth={2.4} />
              </span>
            </a>
          );
        })}
      </div>
    </Section>
  );
}
