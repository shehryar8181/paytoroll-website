import EmployeeShot from "@/components/product/EmployeeShot";
import BulletList from "@/components/ui/BulletList";
import ButtonLink from "@/components/ui/ButtonLink";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { ESS_ITEMS } from "@/content/organizations";

const LANGS = [
  ["EN", "ltr"],
  ["AR", "rtl"],
  ["TH", "ltr"],
];

export default function EmployeeServicesSection() {
  return (
    <Section tone="tint" wide>
      <div className="grid items-start gap-16 lg:grid-cols-[1fr_1fr]">
        <div>
          <p className="eyebrow eyebrow-primary">Employee self-service</p>
          <h2 className="section-title mt-5">Give employees access to the information they need.</h2>
          <p className="section-lead">
            HR teams spend time responding to everyday requests for payslips,
            employment information, leave balances, documents and updates.
            PaytoRoll&apos;s Employee Self-Service experience is designed to give
            employees a dedicated place to access their information and submit
            requests.
          </p>

          <p className="mono mt-10 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-primary">
            Employees can:
          </p>
          <div className="mt-4">
            <BulletList items={ESS_ITEMS} tone="primary" />
          </div>

          <ButtonLink href="/for-employees" variant="ghost" className="mt-9">
            Explore Employee Self-Service
          </ButtonLink>
        </div>

        <div className="lg:sticky lg:top-32">
          <div className="relative">
            <EmployeeShot />
            <div data-parallax="40" className="absolute -right-4 -top-10 hidden sm:block">
              <div className="glass flex animate-[float-y_7s_ease-in-out_infinite] items-center gap-3 rounded-2xl p-3.5 pr-5">
                <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-warning/15 text-[#b7791f]">
                  <Icon name="check" className="h-4 w-4" strokeWidth={2.4} />
                  <span className="mono absolute -right-1.5 -top-1.5 grid h-5 w-5 place-items-center rounded-full bg-primary text-[0.6rem] font-bold text-white">
                    3
                  </span>
                </span>
                <div>
                  <p className="text-sm font-extrabold text-ink">Approvals queue</p>
                  <p className="mono text-[0.62rem] uppercase tracking-[0.12em] text-muted">Managers</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <div className="surface p-5" data-lift>
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-warning/15 text-[#b7791f]">
                <Icon name="users" className="h-5 w-5" />
              </span>
              <p className="mt-4 text-[0.95rem] leading-relaxed text-muted">
                Managers also have an approvals queue for requests that require
                their attention.
              </p>
            </div>
            <div className="surface p-5" data-lift>
              <div className="flex gap-1.5" aria-hidden>
                {LANGS.map(([code, dir]) => (
                  <span
                    key={code}
                    className={`mono rounded-full px-2.5 py-1 text-[0.66rem] font-semibold ${
                      dir === "rtl" ? "bg-primary text-white" : "bg-page text-muted"
                    }`}
                  >
                    {code}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-[0.95rem] font-semibold leading-relaxed text-ink">
                Employee Self-Service supports English, Arabic and Thai interface
                languages, including a right-to-left Arabic experience.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
