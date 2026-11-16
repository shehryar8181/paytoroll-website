import Icon from "@/components/ui/Icon";

const COLS = {
  2: "md:grid-cols-2",
  3: "md:grid-cols-2 xl:grid-cols-3",
  4: "md:grid-cols-2 xl:grid-cols-4",
};

const ICONS = ["layers", "flow", "shield", "chart", "users", "calendar", "file", "settings", "globe", "coins", "clock", "link"];

/**
 * Card grid used across product pages. Items: { title, body, number?, headline?, icon? }.
 * `surface=false` renders softer tinted cards for use on white sheets.
 */
export default function FeatureGrid({ items, surface = true, cols = "3", icons = true }) {
  return (
    <div className={`mt-12 grid gap-4 ${COLS[cols] ?? COLS[3]}`}>
      {items.map((item, index) => (
        <article
          key={item.title}
          className={`surface group flex flex-col p-6 md:p-7 ${surface ? "" : "!bg-page"}`}
        >
          <div className="flex items-center justify-between gap-4">
            {icons ? (
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-[linear-gradient(135deg,var(--primary-soft),var(--secondary-soft))] text-primary transition-all duration-500 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                <Icon name={item.icon ?? ICONS[index % ICONS.length]} className="h-5 w-5" />
              </span>
            ) : (
              <span />
            )}
            <span className="mono text-xs font-medium text-muted/60 transition-colors group-hover:text-primary">
              {item.number ?? String(index + 1).padStart(2, "0")}
            </span>
          </div>
          <h3 className="mt-6 text-lg font-extrabold leading-snug text-ink">{item.title}</h3>
          {item.headline ? (
            <p className="mt-2 text-sm font-bold text-ink/80">{item.headline}</p>
          ) : null}
          <p className="mt-2.5 text-[0.93rem] leading-relaxed text-muted">{item.body}</p>
        </article>
      ))}
    </div>
  );
}
