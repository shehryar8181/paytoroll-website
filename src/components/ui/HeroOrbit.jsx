import Icon from "@/components/ui/Icon";

const DEFAULT_ICONS = ["users", "building", "globe", "shield", "coins", "calendar"];

function ringPosition(index, count, offset = 0) {
  const angle = ((index / count) * 360 + offset) * (Math.PI / 180);
  return {
    left: `${50 + Math.sin(angle) * 50}%`,
    top: `${50 - Math.cos(angle) * 50}%`,
  };
}

/** Decorative orbital brand graphic for heroes that have no product visual. */
export default function HeroOrbit({ icons = DEFAULT_ICONS, label }) {
  const inner = icons.slice(0, 3);
  const outer = icons.slice(3, 6);

  return (
    <div aria-hidden className="relative mx-auto aspect-square w-full max-w-[30rem]">
      <div className="absolute inset-[6%] rounded-full border border-dashed border-ink/12" />
      <div className="absolute inset-[24%] rounded-full border border-ink/10" />
      <div className="absolute inset-[30%] rounded-full bg-[radial-gradient(circle,rgba(163,26,161,0.18),transparent_70%)]" />

      <div className="absolute inset-[6%] animate-[spin-slow_48s_linear_infinite]">
        {outer.map((name, index) => (
          <span
            key={name}
            className="absolute -ml-6 -mt-6"
            style={ringPosition(index, outer.length, 30)}
          >
            <span className="glass grid h-12 w-12 animate-[spin-slow_48s_linear_infinite_reverse] place-items-center rounded-2xl text-primary">
              <Icon name={name} />
            </span>
          </span>
        ))}
      </div>

      <div className="absolute inset-[24%] animate-[spin-slow_32s_linear_infinite_reverse]">
        {inner.map((name, index) => (
          <span
            key={name}
            className="absolute -ml-5 -mt-5"
            style={ringPosition(index, inner.length)}
          >
            <span className="grid h-10 w-10 animate-[spin-slow_32s_linear_infinite] place-items-center rounded-xl bg-white text-secondary-dark shadow-[var(--shadow-md)]">
              <Icon name={name} className="h-4.5 w-4.5" />
            </span>
          </span>
        ))}
      </div>

      <div className="absolute inset-[39%] grid place-items-center">
        <span className="relative grid h-full w-full place-items-center rounded-[28%] bg-[linear-gradient(140deg,var(--primary),#6d3fd0)] shadow-[0_30px_80px_-20px_rgba(163,26,161,0.7)]">
          <span className="absolute inset-0 animate-ping rounded-[28%] bg-primary/20 [animation-duration:3s]" />
          <span className="h-[34%] w-[34%] rounded-[24%] bg-white/95" />
        </span>
      </div>

      {label ? (
        <span className="glass mono absolute bottom-0 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-4 py-2 text-[0.68rem] font-medium uppercase tracking-[0.12em] text-ink">
          {label}
        </span>
      ) : null}
    </div>
  );
}
