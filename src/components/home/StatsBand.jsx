const STATS = [
  ["3", "Connected portals", "Global, Organization and Employee Self-Service"],
  ["10", "Defined payroll stages", "From pre-payroll preparation to statutory filing"],
  ["3", "Ways to work", "Self-managed, managed service or bureau platform"],
  ["3", "Interface languages", "English, Arabic and Thai"],
];

export default function StatsBand() {
  return (
    <section aria-label="PaytoRoll at a glance" className="relative pt-10 md:pt-[3vw]">
      <div className="container-wide">
        <dl data-stagger className="grid grid-cols-2 lg:grid-cols-4">
          {STATS.map(([value, label, detail], index) => (
            <div
              key={label}
              className={`relative flex flex-col gap-1 border-line px-1 pb-2 pt-7 sm:pr-6 md:pt-9 ${
                index % 2 === 1 ? "border-l pl-5 sm:pl-7" : ""
              } ${index > 1 ? "mt-6 border-t lg:mt-0 lg:border-t-0" : ""} ${index === 2 ? "lg:border-l lg:pl-7" : ""}`}
            >
              <dd className="order-first m-0 flex items-start text-[3rem] font-medium leading-[0.9] tracking-[-0.06em] text-ink sm:text-[3.6rem] md:text-[4.6rem]">
                <span data-count={value} data-pad={value.length}>
                  {value}
                </span>
                <span aria-hidden className="ml-1 mt-[0.12em] h-[0.16em] w-[0.16em] rounded-full bg-primary" />
              </dd>
              <dt className="mt-4 text-[0.95rem] font-medium leading-snug text-ink sm:text-base">{label}</dt>
              <dd className="m-0 max-w-[26ch] text-[0.8rem] leading-relaxed text-muted sm:text-sm">{detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
