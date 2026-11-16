const TONES = {
  page: "",
  white: "sheet bg-white",
  tint: "sheet bg-[linear-gradient(180deg,#fbf3fb_0%,#f2fbfa_100%)]",
  dark: "sheet theme-dark",
};

/**
 * tone: "page" (default, sits on the page background), "white" and "tint"
 * render as inset rounded sheets, "dark" renders a night sheet.
 * `surface` is kept as a shorthand for tone="white".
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

  return (
    <section
      id={id}
      className={`relative ${TONES[resolved]} ${className}`.trim()}
    >
      {resolved === "dark" ? (
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
          <div className="bg-grid mask-radial absolute inset-0 opacity-60" />
          <div className="orb -left-24 -top-24 h-80 w-80 bg-primary/35" />
          <div className="orb -bottom-32 right-0 h-96 w-96 bg-secondary/20" />
        </div>
      ) : null}
      <div
        className={`relative ${wide ? "container-wide" : "container-site"} py-20 md:py-28`}
      >
        {eyebrow || title || lead ? (
          <header
            className={
              aside
                ? "grid items-end gap-8 lg:grid-cols-[1.4fr_1fr]"
                : centered
                  ? "mx-auto flex max-w-3xl flex-col items-center text-center"
                  : "max-w-4xl"
            }
          >
            <div className={centered ? "flex flex-col items-center" : undefined}>
              {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
              {title ? <h2 className="section-title mt-5">{title}</h2> : null}
              {lead ? (
                <p className={`section-lead ${centered ? "mx-auto" : ""}`}>{lead}</p>
              ) : null}
            </div>
            {aside ? <div className="lg:pb-2">{aside}</div> : null}
          </header>
        ) : null}
        {children}
      </div>
    </section>
  );
}
