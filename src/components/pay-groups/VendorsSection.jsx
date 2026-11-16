import ProductFrame from "@/components/product/ProductFrame";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import StepList from "@/components/ui/StepList";
import { VENDOR_ITEMS } from "@/content/pay-groups";

const VENDORS = [
  { name: "Gulf Tax Advisory", country: "UAE", rep: "N. Haddad", selected: true },
  { name: "Northbridge Payroll", country: "UK", rep: "S. Patel" },
  { name: "Lumen Fiscal", country: "PT", rep: "M. Sousa" },
];

const PARTIES = [
  ["Processing team", "users", "bg-violet/10 text-violet"],
  ["In-country partner", "globe", "bg-primary text-white"],
  ["Customer approvers", "shield", "bg-secondary/15 text-secondary-dark"],
];

export default function VendorsSection() {
  return (
    <Section
      wide
      eyebrow="Vendor assignment"
      title="Bring an in-country partner into the relevant pay group."
      lead="Some payroll arrangements require support from a local tax or payroll partner. PaytoRoll provides a vendor list within the provider environment, including vendor representatives."
    >
      <div className="mt-14 grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <StepList steps={VENDOR_ITEMS} className="lg:mt-0" />

        <ProductFrame title="Provider · Vendors">
          <ul className="grid gap-2">
            {VENDORS.map((vendor) => (
              <li
                key={vendor.name}
                className={`flex items-center gap-3 rounded-2xl border px-3.5 py-3 transition-all duration-300 hover:-translate-y-0.5 ${
                  vendor.selected ? "border-primary bg-primary/[0.04]" : "border-line bg-white hover:border-primary/30"
                }`}
              >
                <span className="mono grid h-9 w-9 place-items-center rounded-xl bg-page text-[0.62rem] font-semibold text-ink">
                  {vendor.country}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-extrabold text-ink">{vendor.name}</p>
                  <p className="mono text-[0.62rem] text-muted">Rep · {vendor.rep}</p>
                </div>
                {vendor.selected ? (
                  <span className="mono inline-flex items-center gap-1 rounded-full bg-primary px-2 py-0.5 text-[0.58rem] font-semibold text-white">
                    <Icon name="check" className="h-3 w-3" strokeWidth={2.6} />
                    UAE Staff
                  </span>
                ) : (
                  <span className="mono rounded-full border border-dashed border-line px-2 py-0.5 text-[0.58rem] text-muted">
                    Assign
                  </span>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-4 rounded-2xl border border-line bg-page p-4">
            <p className="mono text-[0.6rem] uppercase tracking-[0.14em] text-muted">Pay group participants</p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {PARTIES.map(([label, icon, tone], index) => (
                <div
                  key={label}
                  className={`flex flex-col items-center gap-2 rounded-xl p-3 text-center ${
                    index === 1 ? "border border-dashed border-primary/40 bg-white" : "bg-white"
                  }`}
                >
                  <span className={`grid h-8 w-8 place-items-center rounded-lg ${tone}`}>
                    <Icon name={icon} className="h-4 w-4" />
                  </span>
                  <span className="text-[0.66rem] font-bold leading-tight text-ink">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </ProductFrame>
      </div>

      <p className="mt-12 max-w-3xl border-l-2 border-primary pl-5 text-[0.95rem] leading-relaxed text-muted">
        The local partner remains a distinct participant in the payroll
        arrangement, separate from the main processing team and customer
        approvers.
      </p>
    </Section>
  );
}
