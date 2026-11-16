import Icon from "@/components/ui/Icon";

/**
 * Stand-in for imagery that hasn't been produced yet. `label` describes the
 * intended image so it can be briefed or generated later.
 */
export default function ImagePlaceholder({
  label,
  ratio = "4 / 3",
  className = "",
  tone = "light",
  parallax = false,
}) {
  const dark = tone === "dark";

  return (
    <figure
      data-media
      role="img"
      aria-label={`Image placeholder: ${label}`}
      className={`group relative m-0 overflow-hidden rounded-[1.5rem] border ${
        dark ? "border-white/10 bg-white/[0.03]" : "placeholder-stripes border-line"
      } ${className}`}
      style={{ aspectRatio: ratio }}
    >
      <div
        aria-hidden
        data-parallax={parallax ? "24" : undefined}
        className="absolute inset-[-10%]"
      >
        <div className="orb left-[10%] top-[15%] h-1/2 w-1/2 bg-primary/25 transition-transform duration-1000 group-hover:translate-x-6" />
        <div className="orb bottom-[10%] right-[10%] h-1/2 w-1/2 bg-secondary/25 transition-transform duration-1000 group-hover:-translate-x-6" />
      </div>

      {["left-3 top-3 border-l border-t", "right-3 top-3 border-r border-t", "bottom-3 left-3 border-b border-l", "bottom-3 right-3 border-b border-r"].map((pos) => (
        <span
          key={pos}
          aria-hidden
          className={`absolute h-4 w-4 ${pos} ${dark ? "border-white/30" : "border-ink/25"}`}
        />
      ))}

      <figcaption className="absolute inset-0 grid place-items-center p-6 text-center">
        <div className="flex flex-col items-center gap-3">
          <span
            className={`grid h-12 w-12 place-items-center rounded-2xl transition-transform duration-500 ease-[var(--ease-spring)] group-hover:scale-110 group-hover:rotate-6 ${
              dark ? "bg-white/10 text-white" : "bg-white text-primary shadow-[var(--shadow-sm)]"
            }`}
          >
            <Icon name="image" className="h-6 w-6" />
          </span>
          <span
            className={`mono max-w-[26ch] text-[0.68rem] font-medium uppercase tracking-[0.12em] ${
              dark ? "text-white/60" : "text-muted"
            }`}
          >
            {label}
          </span>
        </div>
      </figcaption>
    </figure>
  );
}
