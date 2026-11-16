import Icon from "@/components/ui/Icon";

export default function FloatChip({
  icon,
  title,
  sub,
  tone = "bg-primary text-white",
  position,
  parallax = 50,
  reverse = false,
}) {
  return (
    <div aria-hidden data-parallax={parallax} className={`absolute z-10 hidden sm:block ${position}`}>
      <div
        className={`glass theme-light flex items-center gap-3 rounded-2xl p-3 pr-5 ${
          reverse
            ? "animate-[float-y_8s_ease-in-out_infinite_reverse]"
            : "animate-[float-y_7s_ease-in-out_infinite]"
        }`}
      >
        <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${tone}`}>
          <Icon name={icon} className="h-4 w-4" />
        </span>
        <div>
          <p className="whitespace-nowrap text-sm font-extrabold text-ink">{title}</p>
          {sub ? (
            <p className="mono whitespace-nowrap text-[0.6rem] uppercase tracking-[0.12em] text-muted">{sub}</p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
