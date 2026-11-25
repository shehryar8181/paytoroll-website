import ButtonLink from "@/components/ui/ButtonLink";
import Icon from "@/components/ui/Icon";
import Marquee from "@/components/ui/Marquee";
import Photo from "@/components/ui/Photo";
import { GLOBAL_CAPABILITIES, GLOBAL_SETTINGS, WORKSPACES } from "@/content/platform";
import { PLATFORM_IMAGES } from "@/content/platform-images";

const WORKSPACE = WORKSPACES[0];

// Callouts pinned over the photo, like annotations on a product shot.
const CALLOUTS = [
  ["building", "Client organizations", "left-[6%] top-[12%]"],
  ["layers", "Legal entities", "right-[8%] top-[22%]"],
  ["users", "Users & permissions", "left-[14%] bottom-[16%]"],
  ["globe", "Tax-regime structures", "right-[12%] bottom-[10%]"],
];

export default function GlobalPortalSection() {
  return (
    <section id={WORKSPACE.id} className="sheet relative scroll-mt-28 overflow-clip bg-white">
      <div className="container-wide relative pt-20 md:pt-[7vw]">
        <div className="grid items-end gap-8 lg:grid-cols-[auto_minmax(0,1fr)_minmax(0,0.8fr)] lg:gap-[3vw]">
          <span
            aria-hidden
            className="text-outline select-none text-[7rem] font-medium leading-[0.78] tracking-[-0.07em] [--outline:color-mix(in_srgb,var(--primary)_40%,transparent)] md:text-[12vw]"
          >
            {WORKSPACE.number}
          </span>
          <div>
            <p className="eyebrow">
              {WORKSPACE.name} · {WORKSPACE.audience}
            </p>
            <h2 className="section-title mt-5">
              Manage clients, entities and provider operations{" "}
              <span className="title-accent">from one place.</span>
            </h2>
          </div>
          <p className="section-lead mt-0 lg:pb-2">
            The Global Portal is the provider’s central workspace for managing
            client organizations, legal entities, provider users and shared
            payroll configuration.
          </p>
        </div>

        <figure className="relative m-0 mt-12 overflow-hidden rounded-[2rem] md:mt-[4vw]">
          <Photo id={PLATFORM_IMAGES.global.id} alt={PLATFORM_IMAGES.global.alt} ratio="16 / 8" sizes="90vw" />
          <div className="absolute inset-0 bg-[radial-gradient(80%_80%_at_50%_50%,transparent_40%,rgba(36,16,31,0.35))]" />
          {CALLOUTS.map(([icon, label, position]) => (
            <span
              key={label}
              className={`glass absolute hidden items-center gap-2.5 rounded-full py-1.5 pl-1.5 pr-4 text-[0.85rem] font-medium text-ink md:inline-flex ${position}`}
            >
              <span className="grid h-8 w-8 place-items-center rounded-full bg-primary text-white">
                <Icon name={icon} className="h-3.5 w-3.5" />
              </span>
              {label}
            </span>
          ))}
        </figure>

        <ol className="mt-14 grid gap-10 md:mt-[4.5vw] md:grid-cols-3 md:gap-[3vw]">
          {GLOBAL_CAPABILITIES.map((item, index) => (
            <li key={item.title}>
              <span className="title-accent title-accent-brand text-[2.6rem] leading-none">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 border-t border-line pt-5 text-[1.35rem] font-medium leading-[1.15] tracking-[-0.03em] text-ink">
                {item.title}
              </h3>
              <p className="mt-3 text-[0.96rem] leading-relaxed text-muted">{item.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between md:mt-[4vw]">
          <p className="mono text-[0.66rem] uppercase tracking-[0.16em] text-muted">
            Global settings · Shared across organizations
          </p>
          <ButtonLink href="/solutions/payroll-providers" variant="ghost">
            Explore solutions for payroll providers
          </ButtonLink>
        </div>
      </div>

      <div className="mt-6 border-t border-line py-6">
        <Marquee
          items={GLOBAL_SETTINGS.map((setting) => setting.replace(/\.$/, ""))}
          duration={40}
          gap="3rem"
          renderItem={(setting, index) => (
            <span className="flex items-center gap-12 whitespace-nowrap text-[1.5rem] tracking-[-0.03em] text-ink/80 md:text-[2.2vw]">
              <span className={index % 2 ? "title-accent" : "font-medium"}>{setting}</span>
              <span className="text-[0.5em] text-primary">✦</span>
            </span>
          )}
        />
      </div>
    </section>
  );
}
