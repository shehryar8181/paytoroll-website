import AccentTitle from "@/components/ui/AccentTitle";

const TONES = {
  page: "",
  white: "sheet bg-white",
  tint: "sheet bg-white",
  dark: "sheet theme-dark",
};

/**
 * tone: "page" (default, sits on the page background), "white" and "tint"
 * render as inset rounded sheets, "dark" renders a night sheet.
 * `surface` is kept as a shorthand for tone="white".
 * Left-aligned headers split into title (left) and lead + aside (right) on large screens.
 */
export default function Section({
  id,
  eyebrow,
  title,
  lead,
  children,
  surface = false,
  wide = false,
  tone,
  align = "left",
  aside,
  className = "",
}) {
  const resolved = tone ?? (surface ? "white" : "page");
  const centered = align === "center";
  const split = !centered && (lead || aside);

  return (
    <section
      id={id}
      className={`relative ${TONES[resolved]} ${className}`.trim()}
    >
      {resolved === "dark" ? (
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
          <div className="orb -left-40 -top-48 h-[34rem] w-[34rem] bg-primary/[0.22]" />
          <div className="orb -bottom-48 -right-32 h-[30rem] w-[30rem] bg-primary/[0.1] md:h-120 md:w-120" />
        </div>
      ) : null}
      <div
        className={`relative ${wide ? "container-wide" : "container-site"} py-20 md:py-28`}
      >
        {eyebrow || title || lead ? (
          <header
            className={
              centered
                ? "mx-auto flex max-w-3xl flex-col items-center text-center"
                : split
                  ? "grid items-end gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-16"
                  : "max-w-4xl"
            }
          >
            <div className={centered ? "flex flex-col items-center" : undefined}>
              {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
              {title ? (
                <h2 className="section-title mt-5">
                  <AccentTitle>{title}</AccentTitle>
                </h2>
              ) : null}
              {lead && centered ? <p className="section-lead mx-auto">{lead}</p> : null}
            </div>
            {split ? (
              <div className="lg:pb-2">
                {lead ? <p className="section-lead mt-0 lg:max-w-none">{lead}</p> : null}
                {aside ? <div className={lead ? "mt-6" : undefined}>{aside}</div> : null}
              </div>
            ) : null}
          </header>
        ) : null}
        {children}
      </div>
    </section>
  );
}
