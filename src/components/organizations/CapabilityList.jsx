import Icon from "@/components/ui/Icon";

const COLS = {
  1: "",
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 xl:grid-cols-3",
};

/** Compact icon cards for capability lists. `soft` renders tinted cards for white sheets. */
export default function CapabilityList({ items, icons = [], cols = 2, soft = false, className = "" }) {
  const spanLast = cols === 2 && items.length % 2 === 1;

  return (
    <div className={`grid gap-3 ${COLS[cols] ?? COLS[2]} ${className}`}>
      {items.map((item, index) => (
        <article
          key={item.title}
          className={`surface group flex flex-col p-5 md:p-6 ${soft ? "!bg-page" : ""} ${
            spanLast && index === items.length - 1 ? "sm:col-span-2" : ""
          }`}
        >
          <div className="flex items-center gap-3.5">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[linear-gradient(135deg,var(--primary-soft),var(--secondary-soft))] text-primary transition-all duration-500 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
              <Icon name={icons[index] ?? "sparkle"} className="h-[1.1rem] w-[1.1rem]" />
            </span>
            <h3 className="text-lg font-extrabold leading-snug text-ink">{item.title}</h3>
            <span className="mono ml-auto self-start text-[0.68rem] text-muted/60 transition-colors group-hover:text-primary">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>
          <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{item.body}</p>
        </article>
      ))}
    </div>
  );
}
