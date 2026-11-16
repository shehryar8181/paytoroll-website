import InView from "@/components/motion/InView";
import CapabilityList from "@/components/organizations/CapabilityList";
import Outcome from "@/components/organizations/Outcome";
import ProductFrame from "@/components/product/ProductFrame";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { PORTFOLIO_CAPABILITIES } from "@/content/providers";

const ICONS = ["building", "layers", "clock", "link"];

const ENTITIES = [
  ["Northwind Trading", "Entity 01", "bg-primary"],
  ["Northwind Services", "Entity 02", "bg-secondary"],
  ["Northwind Logistics", "Entity 03", "bg-violet"],
];

function TenantMock() {
  return (
    <ProductFrame title="Global Portal · Tenant Manager" caption="Replace with authentic client and entity screenshot">
      <InView threshold={0.4}>
        <div className="flex items-center gap-3 rounded-2xl bg-ink p-3.5 text-white">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-[image:var(--grad-brand)] text-xs font-black">
            NH
          </span>
          <div className="flex-1">
            <p className="mono text-[0.58rem] uppercase tracking-[0.14em] text-white/50">Client organization</p>
            <p className="text-sm font-extrabold">Northwind Holdings</p>
          </div>
          <span className="rounded-full bg-white/10 px-2.5 py-1 text-[0.66rem] font-bold">3 entities</span>
        </div>

        <ul className="relative ml-5 mt-1 border-l-2 border-dashed border-line pl-5 pt-2">
          {ENTITIES.map(([name, label, dot], index) => (
            <li
              key={name}
              className="relative mb-2 flex translate-x-4 items-center gap-3 rounded-2xl border border-line bg-white px-3 py-2.5 opacity-0 transition-all duration-700 ease-[var(--ease-out)] last:mb-0 group-data-[inview=true]/inview:translate-x-0 group-data-[inview=true]/inview:opacity-100"
              style={{ transitionDelay: `${250 + index * 180}ms` }}
            >
              <span className="absolute -left-5 top-1/2 h-0.5 w-5 bg-line" />
              <span className={`h-2.5 w-2.5 rounded-full ${dot}`} />
              <span className="flex-1 text-sm font-bold text-ink">{name}</span>
              <span className="mono text-[0.6rem] text-muted">{label}</span>
              <Icon name="arrow" className="h-3.5 w-3.5 text-muted" />
            </li>
          ))}
        </ul>
      </InView>
    </ProductFrame>
  );
}

export default function PortfolioSection() {
  return (
    <Section
      tone="white"
      wide
      eyebrow="Client and entity management"
      title="Keep your client organizations connected."
      lead="The Global Portal provides a central place to onboard and manage the organizations your payroll business serves. Each client can have one or more associated legal entities, with their own business information and organizational settings."
    >
      <div className="mt-14 grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        <TenantMock />
        <CapabilityList items={PORTFOLIO_CAPABILITIES} icons={ICONS} soft />
      </div>
      <Outcome>
        A central provider workspace for managing multiple client organizations
        and their legal entities.
      </Outcome>
    </Section>
  );
}
