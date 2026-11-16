import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import FeatureGrid from "@/components/security/FeatureGrid";
import { ROLE_AREAS, ROLE_ITEMS } from "@/content/security";

const ROLE_ITEM_ICONS = ["users", "layers", "flow"];
const AREA_THEMES = [
  ["globe", "bg-violet/10 text-violet"],
  ["users", "bg-secondary/15 text-secondary-dark"],
  ["clock", "bg-primary/10 text-primary"],
  ["check", "bg-success/15 text-[#0b8a62]"],
  ["coins", "bg-warning/15 text-[#b7791f]"],
  ["user", "bg-ink/8 text-ink"],
];

export default function RolesSection() {
  return (
    <Section
      tone="white"
      wide
      eyebrow="Role-based access"
      title="Organize access around what each person needs to do."
      lead="Different users perform different activities within a payroll operation. PaytoRoll uses role groups to organize permissions for provider staff and organization users."
    >
      <FeatureGrid
        items={ROLE_ITEMS.map((item, index) => ({ ...item, icon: ROLE_ITEM_ICONS[index] }))}
        cols="3"
        surface={false}
      />

      <div className="card-soft relative mt-5 grid gap-8 overflow-hidden p-7 md:p-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <div aria-hidden className="orb -left-20 -top-20 h-60 w-60 bg-primary/10" />
        <div className="relative">
          <h3 className="text-xl font-extrabold text-ink md:text-2xl">
            Organize access for people working in areas such as
          </h3>
          <p className="mt-4 text-[0.95rem] leading-relaxed text-muted">
            The access assigned to each user can reflect the responsibilities they
            have within the provider or organization environment.
          </p>
        </div>
        <ul data-stagger className="relative grid gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
          {ROLE_AREAS.map((area, index) => {
            const [icon, tone] = AREA_THEMES[index];
            return (
              <li
                key={area}
                className="group flex items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3.5 shadow-[var(--shadow-sm)] transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-[var(--shadow-md)]"
              >
                <span
                  className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl transition-transform duration-500 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:scale-110 ${tone}`}
                >
                  <Icon name={icon} className="h-4 w-4" />
                </span>
                <span className="text-sm font-extrabold leading-snug text-ink">{area}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
