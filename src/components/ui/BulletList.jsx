import Icon from "@/components/ui/Icon";

const TONES = {
  primary: "bg-primary/10 text-primary",
  secondary: "bg-secondary/15 text-secondary-dark",
  muted: "bg-ink/8 text-muted",
};

export default function BulletList({ items, tone = "secondary", columns = 1 }) {
  return (
    <ul
      data-stagger
      className={`grid gap-x-6 gap-y-3 ${columns === 2 ? "sm:grid-cols-2" : ""}`}
    >
      {items.map((item) => (
        <li key={item} className="group flex gap-3 text-[0.95rem] leading-relaxed text-muted">
          <span
            className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full transition-transform duration-500 ease-[var(--ease-spring)] group-hover:scale-125 ${TONES[tone] ?? TONES.secondary}`}
            aria-hidden
          >
            <Icon name="check" className="h-3 w-3" strokeWidth={3} />
          </span>
          <span className="transition-colors duration-300 group-hover:text-ink">{item}</span>
        </li>
      ))}
    </ul>
  );
}
