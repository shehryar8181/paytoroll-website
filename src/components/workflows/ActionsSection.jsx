import ProductFrame from "@/components/product/ProductFrame";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { APPROVAL_ACTIONS } from "@/content/workflows";

const ACTION_STYLES = [
  { icon: "check", chip: "bg-success text-white", soft: "bg-success/12 text-success" },
  { icon: "plus", chip: "bg-error text-white", soft: "bg-error/10 text-error", rotate: true },
  { icon: "arrow", chip: "bg-white text-ink border border-line", soft: "bg-ink/6 text-ink", flip: true },
  { icon: "file", chip: "bg-warning text-white", soft: "bg-warning/15 text-[#b45309]" },
  { icon: "lock", chip: "bg-white text-muted border border-line", soft: "bg-ink/6 text-muted" },
  { icon: "users", chip: "bg-secondary text-white", soft: "bg-secondary/15 text-secondary-dark" },
];

function ActionIcon({ style, className }) {
  return (
    <Icon
      name={style.icon}
      className={`${className} ${style.rotate ? "rotate-45" : ""} ${style.flip ? "rotate-180" : ""}`}
      strokeWidth={2.4}
    />
  );
}

export default function ActionsSection() {
  return (
    <Section
      wide
      eyebrow="Approval control"
      title="Give approvers clear actions at every step."
      lead="A workflow needs to define what an assigned approver can do when a task reaches them. The documented workflow action model includes:"
    >
      <div className="mt-14 grid items-start gap-10 lg:grid-cols-[1fr_1fr] lg:gap-14">
        <div className="lg:sticky lg:top-28">
          <ProductFrame title="My approvals · Salary change">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-[linear-gradient(135deg,var(--primary),var(--violet))] text-sm font-extrabold text-white">
                  AK
                </span>
                <div>
                  <p className="text-sm font-extrabold text-ink">Salary change request</p>
                  <p className="mono text-[0.6rem] text-muted">Step 02 of 03 · Awaiting you</p>
                </div>
              </div>
              <span className="rounded-full bg-warning/15 px-2.5 py-1 text-[0.66rem] font-bold text-[#b45309]">Pending</span>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2">
              {[
                ["Current", "48,000"],
                ["Proposed", "52,800"],
                ["Change", "+10.0%"],
              ].map(([label, value], index) => (
                <div key={label} className="rounded-xl bg-page p-3">
                  <p className="mono text-[0.58rem] uppercase tracking-[0.12em] text-muted">{label}</p>
                  <p className={`mt-0.5 text-sm font-black ${index === 2 ? "text-primary" : "text-ink"}`}>{value}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-center gap-2">
              {["bg-success", "bg-primary", "bg-ink/10"].map((tone, index) => (
                <span key={index} className={`h-1.5 flex-1 rounded-full ${tone}`} />
              ))}
            </div>

            <div aria-hidden className="mt-5 flex flex-wrap gap-2 border-t border-line pt-4">
              {APPROVAL_ACTIONS.map((action, index) => {
                const style = ACTION_STYLES[index];
                return (
                  <span
                    key={action.title}
                    className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[0.7rem] font-extrabold shadow-[var(--shadow-sm)] transition-transform duration-300 ease-[var(--ease-spring)] hover:-translate-y-0.5 hover:scale-105 ${style.chip}`}
                  >
                    <ActionIcon style={style} className="h-3 w-3" />
                    {action.title}
                  </span>
                );
              })}
            </div>
          </ProductFrame>
        </div>

        <div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {APPROVAL_ACTIONS.map((action, index) => {
              const style = ACTION_STYLES[index];
              return (
                <li key={action.title} className="surface group p-5 md:p-6" data-lift>
                  <span className={`grid h-10 w-10 place-items-center rounded-xl transition-transform duration-500 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:scale-110 ${style.soft}`}>
                    <ActionIcon style={style} className="h-4 w-4" />
                  </span>
                  <h3 className="mt-4 text-lg font-extrabold text-ink">{action.title}</h3>
                  <p className="mt-1.5 text-[0.93rem] leading-relaxed text-muted">{action.body}</p>
                </li>
              );
            })}
          </ul>
          <p className="mt-8 text-[0.95rem] leading-relaxed text-muted">
            These actions give the workflow a defined way to handle approvals,
            rejections, revisions and delegation.
          </p>
        </div>
      </div>
    </Section>
  );
}
