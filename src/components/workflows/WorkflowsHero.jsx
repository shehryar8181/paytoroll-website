import ProductFrame from "@/components/product/ProductFrame";
import ButtonLink from "@/components/ui/ButtonLink";
import Icon from "@/components/ui/Icon";
import PageHero from "@/components/ui/PageHero";

const NODE = "flex items-center gap-2.5 rounded-xl border border-line bg-white px-3 py-2.5 shadow-[var(--shadow-sm)]";

function Node({ icon, tone, label, meta, className = "" }) {
  return (
    <div className={`${NODE} ${className}`}>
      <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg ${tone}`}>
        <Icon name={icon} className="h-3.5 w-3.5" />
      </span>
      <div className="min-w-0">
        <p className="truncate text-[0.74rem] font-extrabold text-ink">{label}</p>
        <p className="mono truncate text-[0.58rem] text-muted">{meta}</p>
      </div>
    </div>
  );
}

function Connector() {
  return (
    <svg viewBox="0 0 2 20" className="mx-auto block h-5 w-0.5 overflow-visible" aria-hidden>
      <line x1="1" y1="0" x2="1" y2="20" stroke="var(--line)" strokeWidth="2" />
      <line
        x1="1"
        y1="0"
        x2="1"
        y2="20"
        stroke="var(--primary)"
        strokeWidth="2"
        strokeDasharray="5 15"
        strokeLinecap="round"
        className="motion-reduce:hidden"
      >
        <animate attributeName="stroke-dashoffset" from="20" to="0" dur="1.1s" repeatCount="indefinite" />
      </line>
    </svg>
  );
}

export default function WorkflowsHero() {
  return (
    <PageHero
      eyebrow="Workflow and approval management"
      title="Approval processes built around how your organization works."
      actions={
        <>
          <ButtonLink href="/request-a-demo">Request a demo</ButtonLink>
          <ButtonLink href="/platform" variant="secondary">
            Explore the PaytoRoll platform
          </ButtonLink>
        </>
      }
      visual={
        <div className="relative lg:pl-6">
          <div data-parallax="-24">
            <ProductFrame
              title="Workflow canvas · Salary change"
              caption="Replace with authentic PaytoRoll workflow canvas screenshot"
            >
              <div className="bg-dots relative rounded-xl p-3">
                <Node icon="sparkle" tone="bg-ink text-white" label="Trigger" meta="Salary change submitted" className="mx-auto w-52" />
                <Connector />
                <Node icon="user" tone="bg-primary/10 text-primary" label="Approval" meta="Reporting manager" className="mx-auto w-52" />
                <Connector />
                <div className="mx-auto grid w-fit place-items-center">
                  <span className="grid h-10 w-10 rotate-45 place-items-center rounded-lg border-2 border-violet/40 bg-white shadow-[var(--shadow-sm)]">
                    <Icon name="flow" className="h-4 w-4 -rotate-45 text-violet" />
                  </span>
                </div>
                <div className="relative mx-auto mt-1 h-5 w-[58%] rounded-t-lg border-x-2 border-t-2 border-line" />
                <div className="grid grid-cols-2 gap-3">
                  <Node icon="check" tone="bg-success/15 text-success" label="Automatic approval" meta="Increase below limit" />
                  <Node icon="users" tone="bg-secondary/15 text-secondary-dark" label="Department head" meta="Increase above limit" />
                </div>
                <div className="relative mx-auto h-5 w-[58%] rounded-b-lg border-x-2 border-b-2 border-line" />
                <Connector />
                <Node icon="shield" tone="bg-[image:var(--grad-brand)] text-white" label="Completion" meta="Change applied" className="mx-auto w-52" />
              </div>
            </ProductFrame>
          </div>

          <div data-parallax="40" className="absolute -left-4 top-16 hidden md:block lg:-left-10">
            <div className="glass flex w-56 animate-[float-y_6s_ease-in-out_infinite] items-center gap-3 rounded-2xl p-3.5">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-success/15 text-success">
                <Icon name="check" className="h-4 w-4" strokeWidth={2.6} />
              </span>
              <div>
                <p className="text-xs font-extrabold text-ink">Approved</p>
                <p className="mono text-[0.62rem] text-muted">Reporting manager · 2m ago</p>
              </div>
            </div>
          </div>

          <div data-parallax="64" className="absolute -bottom-14 right-2 hidden md:block lg:-right-10">
            <div className="glass flex animate-[float-y_7s_ease-in-out_infinite_reverse] items-center gap-3 rounded-2xl px-4 py-3">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-warning/15 text-[#b45309]">
                <Icon name="clock" className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-extrabold text-ink">Escalation</p>
                <p className="mono text-[0.62rem] text-muted">After 48 hours</p>
              </div>
            </div>
          </div>
        </div>
      }
    >
      <p>
        Business activities often involve several people, departments and
        approval responsibilities.
      </p>
      <p>
        A new hire, salary change, leave request or expense claim may need to
        pass through different people depending on the type of request and the
        information involved.
      </p>
      <p>
        PaytoRoll’s workflow configuration model is designed to organize these
        processes through defined triggers, approval steps, conditions,
        assignments and notifications.
      </p>
      <p>
        Create structured approval routes that reflect your organization’s
        responsibilities and decision-making requirements.
      </p>
    </PageHero>
  );
}
