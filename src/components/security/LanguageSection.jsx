import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { LANGUAGE_ITEMS } from "@/content/security";

const LANGUAGE_THEMES = [
  { glyph: "Aa", native: "English", dir: "ltr", tone: "from-secondary/25", code: "EN" },
  { glyph: "أب", native: "العربية", dir: "rtl", tone: "from-primary/25", code: "AR · RTL" },
  { glyph: "กข", native: "ไทย", dir: "ltr", tone: "from-violet/25", code: "TH" },
];

export default function LanguageSection() {
  return (
    <Section
      tone="tint"
      wide
      eyebrow="Multilingual interface"
      title="Make the interface work across different language preferences."
      lead="Organizations and employees may work across different language environments. PaytoRoll supports three interface languages:"
    >
      <div className="mt-14 grid gap-4 md:grid-cols-3">
        {LANGUAGE_ITEMS.map((item, index) => {
          const theme = LANGUAGE_THEMES[index];
          return (
            <article key={item.title} className="surface group flex flex-col overflow-hidden p-2">
              <div
                aria-hidden
                dir={theme.dir}
                className={`relative overflow-hidden rounded-[1.1rem] bg-gradient-to-br ${theme.tone} to-transparent p-5`}
              >
                <span className="pointer-events-none absolute -bottom-6 end-2 select-none text-[6.5rem] font-black leading-none text-ink/[0.07] transition-transform duration-700 ease-[var(--ease-out)] group-hover:-translate-y-2">
                  {theme.glyph}
                </span>
                <div className="relative flex items-center justify-between gap-3">
                  <span className="mono rounded-full bg-white/80 px-2.5 py-1 text-[0.6rem] font-semibold text-ink">
                    {theme.code}
                  </span>
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-white/80 text-ink">
                    <Icon name="globe" className="h-4 w-4" />
                  </span>
                </div>
                <p className="relative mt-8 text-3xl font-black tracking-[-0.02em] text-ink">{theme.native}</p>
                <div className="relative mt-4 flex items-center gap-2">
                  <span className="h-6 w-6 rounded-lg bg-white/90" />
                  <span className="h-1.5 w-16 rounded-full bg-white/90" />
                  <span className="h-1.5 w-8 rounded-full bg-white/60" />
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-extrabold text-ink">{item.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{item.body}</p>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <p className="flex items-start gap-3 rounded-[1.35rem] border border-line bg-white/70 p-6 text-[0.95rem] leading-relaxed text-muted">
          <Icon name="settings" className="mt-0.5 h-5 w-5 shrink-0 text-secondary-dark" />
          Employee Self-Service also allows employees to select their language
          and regional preferences through Settings.
        </p>
        <p className="flex items-start gap-3 rounded-[1.35rem] border border-primary/15 bg-[linear-gradient(120deg,rgba(163,26,161,0.08),rgba(30,192,185,0.08))] p-6 text-[0.95rem] font-bold leading-relaxed text-ink">
          <Icon name="sparkle" className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
          The language experience is part of the wider platform, not just a
          selection of translated marketing pages.
        </p>
      </div>
    </Section>
  );
}
