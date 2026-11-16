import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";

const NODES = [
  {
    label: "Processing team",
    icon: "users",
    position: "left-[20%] top-[22%]",
    tone: "bg-secondary/20 text-[#6fe3dd]",
  },
  {
    label: "Client approvers",
    icon: "shield",
    position: "left-[80%] top-[22%]",
    tone: "bg-primary/30 text-[#ef8bed]",
  },
  {
    label: "In-country tax partner",
    icon: "globe",
    position: "left-1/2 top-[85%]",
    tone: "bg-violet/30 text-[#b9a1f0]",
    optional: true,
  },
];

function PartnerDiagram() {
  return (
    <div aria-hidden data-reveal="scale" data-draw-trigger className="relative mx-auto aspect-square w-full max-w-[30rem]">
      <div className="absolute inset-[8%] rounded-full border border-dashed border-white/10" />
      <div className="absolute inset-[28%] rounded-full bg-[radial-gradient(circle,rgba(163,26,161,0.28),transparent_70%)]" />

      <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" fill="none">
        <path data-draw d="M200 200 L80 88" stroke="url(#icp-a)" strokeWidth="2" strokeLinecap="round" />
        <path data-draw d="M200 200 L320 88" stroke="url(#icp-b)" strokeWidth="2" strokeLinecap="round" />
        <path d="M200 200 L200 340" stroke="rgba(185,161,240,0.55)" strokeWidth="2" strokeDasharray="4 7" strokeLinecap="round" />
        <defs>
          <linearGradient id="icp-a" x1="200" y1="200" x2="80" y2="88" gradientUnits="userSpaceOnUse">
            <stop stopColor="#a31aa1" />
            <stop offset="1" stopColor="#1ec0b9" />
          </linearGradient>
          <linearGradient id="icp-b" x1="200" y1="200" x2="320" y2="88" gradientUnits="userSpaceOnUse">
            <stop stopColor="#6d3fd0" />
            <stop offset="1" stopColor="#ef8bed" />
          </linearGradient>
        </defs>
      </svg>

      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="relative grid h-28 w-28 place-items-center rounded-[1.75rem] bg-[linear-gradient(140deg,var(--primary),var(--violet))] text-white shadow-[0_30px_80px_-20px_rgba(163,26,161,0.8)]">
          <span className="absolute inset-0 animate-ping rounded-[1.75rem] bg-primary/25 [animation-duration:3s]" />
          <div className="relative text-center">
            <Icon name="calendar" className="mx-auto h-6 w-6" />
            <p className="mt-1.5 text-xs font-extrabold">Pay group</p>
          </div>
        </div>
      </div>

      {NODES.map((node, index) => (
        <div key={node.label} className={`absolute -translate-x-1/2 -translate-y-1/2 ${node.position}`}>
          <div
            className={`flex animate-[float-y_7s_ease-in-out_infinite] flex-col items-center gap-2 rounded-2xl px-4 py-3 text-center backdrop-blur-xl ${
              node.optional
                ? "border border-dashed border-[#b9a1f0]/50 bg-white/[0.04]"
                : "border border-white/12 bg-white/[0.07]"
            }`}
            style={{ animationDelay: `${index * -2.2}s` }}
          >
            <span className={`grid h-10 w-10 place-items-center rounded-xl ${node.tone}`}>
              <Icon name={node.icon} className="h-5 w-5" />
            </span>
            <span className="whitespace-nowrap text-xs font-extrabold text-white">{node.label}</span>
            {node.optional ? (
              <span className="mono rounded-full bg-violet/30 px-2 py-0.5 text-[0.58rem] uppercase tracking-[0.12em] text-[#d6c8f7]">
                Optional · ICP
              </span>
            ) : null}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function InCountryPartnersSection() {
  return (
    <Section tone="dark" wide>
      <div className="grid items-center gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <div>
          <p className="eyebrow">Local expertise, where needed</p>
          <h2 className="section-title mt-5">
            Bring local tax and filing partners into the payroll operation.
          </h2>
          <div className="mt-7 space-y-4 text-base leading-relaxed text-muted md:text-lg">
            <p>
              Some payroll engagements require support from an in-country tax or
              payroll partner.
            </p>
            <p>
              PaytoRoll’s provider-run pay-group model allows an optional In-Country
              Tax Partner (ICP) to be associated with a pay group.
            </p>
            <p>
              When this option is used, the relevant vendor and representative can
              be assigned to the payroll arrangement.
            </p>
            <p>
              The partner can share local tax and filing responsibilities according
              to the agreed operating arrangement.
            </p>
          </div>
          <p className="mt-7 flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-[0.95rem] font-semibold leading-relaxed text-white">
            <Icon name="shield" className="mt-0.5 h-5 w-5 shrink-0 text-[#6fe3dd]" />
            This keeps local partner participation distinct from the main
            processing team and the customer’s approval responsibilities.
          </p>
        </div>
        <PartnerDiagram />
      </div>
    </Section>
  );
}
