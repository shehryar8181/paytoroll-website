import ProductFrame from "@/components/product/ProductFrame";
import ButtonLink from "@/components/ui/ButtonLink";
import Icon from "@/components/ui/Icon";
import PageHero from "@/components/ui/PageHero";
import { FORM_FIELDS } from "@/content/request-a-demo";

const MODEL_ICONS = ["users", "sparkle", "building", "layers"];

function HeroVisual() {
  return (
    <div aria-hidden className="relative pb-8 sm:pl-6">
      <ProductFrame title="paytoroll.com · Request a demo">
        <div className="flex items-center gap-3">
          <span className="mono grid h-7 w-7 place-items-center rounded-full bg-ink text-[0.6rem] font-semibold text-white">02</span>
          <p className="text-sm font-extrabold text-ink">Your payroll requirements</p>
          <span className="h-px flex-1 bg-line" />
        </div>
        <div className="mt-4 grid gap-2">
          {FORM_FIELDS.models.map((option, index) => {
            const active = index === 1;
            return (
              <div
                key={option.value}
                className={`flex items-center gap-3 rounded-xl border px-3 py-2.5 ${
                  active ? "border-primary bg-primary/[0.04] shadow-[0_0_0_4px_rgba(163,26,161,0.1)]" : "border-line bg-white"
                }`}
              >
                <span
                  className={`grid h-8 w-8 place-items-center rounded-lg ${
                    active ? "-rotate-6 bg-primary text-white" : "bg-[linear-gradient(135deg,var(--primary-soft),var(--secondary-soft))] text-primary"
                  }`}
                >
                  <Icon name={MODEL_ICONS[index]} className="h-4 w-4" />
                </span>
                <span className="flex-1 truncate text-sm font-bold text-ink">{option.label}</span>
                <span className={`grid h-4 w-4 place-items-center rounded-full border-2 ${active ? "border-primary" : "border-line"}`}>
                  {active ? <span className="h-2 w-2 rounded-full bg-primary" /> : null}
                </span>
              </div>
            );
          })}
        </div>
        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-line">
          <span className="block h-full w-[72%] origin-left animate-[bar-grow-x_1.4s_var(--ease-out)_0.6s_both] rounded-full bg-[image:var(--grad-brand)]" />
        </div>
      </ProductFrame>

      <div data-parallax="40" className="absolute -bottom-12 -left-10 hidden sm:block">
        <div className="glass flex animate-[float-y_7s_ease-in-out_infinite] items-center gap-3 rounded-2xl px-4 py-3">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-success text-white">
            <Icon name="check" className="h-4 w-4" strokeWidth={2.8} />
          </span>
          <div>
            <p className="mono text-[0.58rem] uppercase tracking-[0.14em] text-muted">Enquiry</p>
            <p className="text-sm font-extrabold text-ink">PaytoRoll team</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DemoHero() {
  return (
    <PageHero
      eyebrow="Let’s talk payroll"
      title="See how PaytoRoll fits the way you run payroll."
      visual={<HeroVisual />}
      note="Complete the form and a member of the PaytoRoll team will review your enquiry."
      actions={<ButtonLink href="#demo-form">Request My Demo</ButtonLink>}
    >
      <p>
        Every organization has different payroll requirements. Whether you
        manage payroll internally, operate a payroll bureau or want specialists
        to handle processing, we’ll help you explore the PaytoRoll model that
        fits your business.
      </p>
      <p>
        Tell us a little about your organization and what you would like to
        see.
      </p>
    </PageHero>
  );
}
