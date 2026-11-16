import InView from "@/components/motion/InView";
import CapabilityList from "@/components/organizations/CapabilityList";
import Outcome from "@/components/organizations/Outcome";
import ProductFrame from "@/components/product/ProductFrame";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { TEAM_ACCESS } from "@/content/providers";

const ICONS = ["user", "users", "building", "settings", "lock", "link"];

const COLUMNS = ["People", "Bank", "Payroll", "Reports"];

const ROLES = [
  ["Client managers", [true, false, false, true]],
  ["Payroll processors", [true, false, true, true]],
  ["Configuration", [true, true, true, false]],
];

function PermissionMock() {
  return (
    <ProductFrame title="Global Portal · Users and permissions" caption="Replace with authentic role-group permissions screenshot">
      <InView threshold={0.4}>
        <div className="overflow-hidden rounded-2xl border border-line">
          <div className="grid grid-cols-[1.4fr_repeat(4,1fr)] gap-1 border-b border-line bg-page px-3 py-2.5">
            <span className="mono text-[0.58rem] uppercase tracking-[0.12em] text-muted">Role group</span>
            {COLUMNS.map((column) => (
              <span key={column} className="mono text-center text-[0.58rem] uppercase tracking-[0.12em] text-muted">
                {column}
              </span>
            ))}
          </div>
          {ROLES.map(([role, cells], row) => (
            <div key={role} className="grid grid-cols-[1.4fr_repeat(4,1fr)] items-center gap-1 px-3 py-2 transition-colors hover:bg-page">
              <span className="text-xs font-bold text-ink">{role}</span>
              {cells.map((allowed, index) => (
                <span
                  key={COLUMNS[index]}
                  className={`mx-auto grid h-6 w-6 scale-50 place-items-center rounded-lg opacity-0 transition-all duration-500 ease-[var(--ease-spring)] group-data-[inview=true]/inview:scale-100 group-data-[inview=true]/inview:opacity-100 ${
                    allowed ? "bg-secondary/15 text-secondary-dark" : "bg-error/10 text-error"
                  }`}
                  style={{ transitionDelay: `${200 + row * 220 + index * 70}ms` }}
                >
                  <Icon name={allowed ? "check" : "lock"} className="h-3 w-3" strokeWidth={2.4} />
                </span>
              ))}
            </div>
          ))}
        </div>

        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          <div className="flex items-center gap-2.5 rounded-xl border border-line bg-white px-3 py-2.5">
            <Icon name="building" className="h-4 w-4 text-primary" />
            <span className="flex-1 text-xs font-bold text-ink">Business access</span>
            <span className="mono rounded-full bg-primary/10 px-2 py-0.5 text-[0.6rem] text-primary">4 of 9</span>
          </div>
          <div className="flex items-center gap-2.5 rounded-xl border border-dashed border-violet/40 bg-violet/[0.04] px-3 py-2.5">
            <Icon name="user" className="h-4 w-4 text-violet" />
            <span className="flex-1 text-xs font-bold text-ink">Delegate access</span>
            <span className="mono text-[0.6rem] text-violet">On behalf of</span>
          </div>
        </div>
      </InView>
    </ProductFrame>
  );
}

export default function TeamAccessSection() {
  return (
    <Section
      wide
      eyebrow="Team management"
      title="Give your team access to the clients and work they are responsible for."
      lead="Different provider employees perform different duties. Some manage client relationships, while others work on payroll processing, configuration and reporting. PaytoRoll provides user and permission controls to organize these responsibilities."
    >
      <div className="mt-14 grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <PermissionMock />
        </div>
        <CapabilityList items={TEAM_ACCESS} icons={ICONS} />
      </div>
      <Outcome>
        Provider teams can work across client organizations with access
        organized around their responsibilities.
      </Outcome>
    </Section>
  );
}
