import Icon from "@/components/ui/Icon";

export default function ProductFrame({ title, caption, children, glow = true, className = "" }) {
  return (
    <div className={`relative ${className}`}>
      {glow ? (
        <div
          aria-hidden
          className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-[radial-gradient(60%_60%_at_30%_20%,rgba(163,26,161,0.22),transparent_70%),radial-gradient(60%_60%_at_80%_90%,rgba(30,192,185,0.22),transparent_70%)] [mask-image:radial-gradient(closest-side,#000_55%,transparent)]"
        />
      ) : null}
      <div data-tilt="4" className="shot-frame [transform-style:preserve-3d]">
        <div className="flex items-center gap-3 border-b border-line bg-[#fbf9fc] px-4 py-3">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff6b81]/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-warning/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-success/70" />
          </div>
          <span className="mono mx-auto flex min-w-0 items-center gap-2 truncate rounded-full border border-line bg-white px-3.5 py-1 text-[0.68rem] font-medium text-muted">
            <Icon name="lock" className="h-3 w-3 text-secondary-dark" />
            {title}
          </span>
          <span className="w-12" />
        </div>
        <div className="p-4 md:p-5">{children}</div>
        {caption ? (
          <p className="shot-caption">
            <Icon name="image" className="h-3.5 w-3.5 shrink-0" />
            {caption}
          </p>
        ) : null}
      </div>
    </div>
  );
}
