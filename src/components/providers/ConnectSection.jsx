import Outcome from "@/components/organizations/Outcome";
import GlobalPortalShot from "@/components/product/GlobalPortalShot";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import StepList from "@/components/ui/StepList";
import { CONNECT_CAPABILITIES } from "@/content/providers";

function ConnectBridge() {
  return (
    <div aria-hidden className="mt-5 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-3">
      <span className="flex items-center gap-2 rounded-xl bg-white/[0.06] px-3 py-2 text-xs font-bold text-white/85">
        <Icon name="globe" className="h-4 w-4 text-[#6fe3dd]" />
        Global Portal
      </span>
      <span className="relative h-px flex-1 overflow-hidden bg-white/15">
        <span className="absolute inset-0 -translate-x-full animate-[shimmer_2s_linear_infinite] bg-[linear-gradient(90deg,transparent_30%,#6fe3dd_50%,transparent_70%)]" />
      </span>
      <span className="relative grid h-9 w-9 place-items-center rounded-full bg-[image:var(--grad-brand)] text-white">
        <span className="absolute inset-0 animate-ping rounded-full bg-primary/30 [animation-duration:2.4s]" />
        <Icon name="link" className="h-4 w-4" />
      </span>
      <span className="relative h-px flex-1 overflow-hidden bg-white/15">
        <span className="absolute inset-0 -translate-x-full animate-[shimmer_2s_linear_infinite] bg-[linear-gradient(90deg,transparent_30%,#ef8bed_50%,transparent_70%)] [animation-delay:1s]" />
      </span>
      <span className="flex items-center gap-2 rounded-xl bg-white/[0.06] px-3 py-2 text-xs font-bold text-white/85">
        <Icon name="building" className="h-4 w-4 text-[#ef8bed]" />
        Organization Portal
      </span>
    </div>
  );
}

export default function ConnectSection() {
  return (
    <Section
      tone="dark"
      wide
      eyebrow="Work directly inside your clients’ organizations"
      title="One provider workspace. Direct access to client operations."
      lead="Managing a payroll client often requires working with its actual organizational information, not just viewing a separate client record. PaytoRoll’s Connect experience lets authorized provider users enter a client’s Organization Portal and work within the relevant business context."
    >
      <div className="mt-14 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <StepList
          steps={CONNECT_CAPABILITIES}
          className="lg:mt-0 [&_li:not(:hover)>span.mono]:!text-[#341b4d]"
        />
        <div className="lg:sticky lg:top-32 lg:self-start">
          <GlobalPortalShot showCaption={false} />
          <ConnectBridge />
        </div>
      </div>
      <Outcome>
        Your team can manage provider operations centrally while working within
        each client’s organization when required.
      </Outcome>
    </Section>
  );
}
