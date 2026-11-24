import Icon from "@/components/ui/Icon";

/**
 * Stand-in for imagery or footage that hasn't been produced yet. `label`
 * describes the intended asset so it can be briefed or generated later;
 * `kind` says whether an image or a video belongs here, and `spec` overrides
 * the format note (defaults to the aspect ratio).
 */
export default function ImagePlaceholder({
  label,
  ratio = "4 / 3",
  className = "",
  tone = "light",
  parallax = false,
  kind = "image",
  spec,
}) {
  const dark = tone === "dark";
  const video = kind === "video";
  const format = spec ?? (ratio === "auto" ? null : ratio.replace(/\s*\/\s*/, ":"));

  return (
    <figure
      data-media
      role="img"
      aria-label={`${video ? "Video" : "Image"} placeholder: ${label}`}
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
            className={`grid h-12 w-12 place-items-center rounded-2xl transition-transform duration-500 ease-[var(--ease-spring)] group-hover:scale-110 ${
              video ? "" : "group-hover:rotate-6"
            } ${dark ? "bg-white/10 text-white" : "bg-white text-primary shadow-[var(--shadow-sm)]"}`}
          >
            {video ? (
              <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                <path d="M8 5.5v13a1 1 0 0 0 1.52.85l10.4-6.5a1 1 0 0 0 0-1.7L9.52 4.65A1 1 0 0 0 8 5.5Z" />
              </svg>
            ) : (
              <Icon name="image" className="h-6 w-6" />
            )}
          </span>
          <span
            className={`mono rounded-full px-2.5 py-1 text-[0.58rem] font-medium uppercase tracking-[0.16em] ${
              dark ? "bg-white/10 text-white/70" : "bg-white/80 text-ink/70"
            }`}
          >
            {video ? "Video" : "Image"}
            {format ? ` · ${format}` : ""}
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
