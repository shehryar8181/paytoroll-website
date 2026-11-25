import ButtonLink from "@/components/ui/ButtonLink";
import Photo from "@/components/ui/Photo";
import { ORG_CAPABILITIES, WORKSPACES } from "@/content/platform";
import { PLATFORM_IMAGES } from "@/content/platform-images";

const WORKSPACE = WORKSPACES[1];

export default function OrganizationPortalSection() {
  return (
    <section
      id={WORKSPACE.id}
      className="theme-dark relative mx-2 mt-4 scroll-mt-28 overflow-clip rounded-[1.75rem] md:mx-[1vw] md:mt-[2vw] md:rounded-[2.2vw]"
      style={{ background: "var(--night)" }}
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="orb -left-48 -top-40 h-[40rem] w-[40rem] bg-primary/[0.22]" />
        <div className="orb -bottom-48 right-[-10%] h-[32rem] w-[32rem] bg-secondary/[0.1]" />
      </div>

      <div className="container-wide relative grid gap-14 py-20 md:py-[7vw] lg:grid-cols-[0.9fr_1.1fr] lg:gap-[5vw]">
        <div className="lg:sticky lg:top-[calc(var(--header-h)+5rem)] lg:self-start">
          <p className="eyebrow">
            {WORKSPACE.name} · {WORKSPACE.audience}
          </p>
          <h2 className="section-title mt-5">
            Everything the organization needs{" "}
            <span className="title-accent">to manage people and pay.</span>
          </h2>

          {/* Two overlapping frames: the team, and the work on screen. */}
          <div className="relative mt-12 pb-[18%] pr-[14%]">
            <div className="overflow-hidden rounded-[1.75rem]">
              <Photo id={PLATFORM_IMAGES.organization.id} alt={PLATFORM_IMAGES.organization.alt} ratio="4 / 3" sizes="(min-width: 1024px) 40vw, 90vw" />
            </div>
            <div className="absolute bottom-0 right-0 w-[52%] rotate-[3deg] overflow-hidden rounded-[1.25rem] ring-[6px] ring-[var(--night)]">
              <Photo id={PLATFORM_IMAGES.organizationDetail.id} alt={PLATFORM_IMAGES.organizationDetail.alt} ratio="4 / 3" sizes="(min-width: 1024px) 22vw, 50vw" />
            </div>
          </div>
        </div>

        <div>
          <p className="max-w-[56ch] text-[1.08rem] leading-relaxed text-white/75">
            The Organization Portal is the workspace for client HR, payroll and
            finance teams. It is also where provider users work when they
            connect into a client’s business.
          </p>

          <ol className="mt-12 border-b border-white/10">
            {ORG_CAPABILITIES.map((item, index) => (
              <li key={item.title} className="group grid gap-3 border-t border-white/10 py-8 md:grid-cols-[4.5rem_1fr] md:gap-6">
                <span className="text-outline text-[2.8rem] font-medium leading-[0.85] tracking-[-0.06em] [--outline:rgba(224,122,222,0.55)] transition-colors duration-500 group-hover:text-[#e07ade]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-[1.75rem] font-medium leading-[1.05] tracking-[-0.035em] text-white md:text-[2.1rem]">
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-[58ch] text-[0.96rem] leading-relaxed text-white/60">{item.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <ButtonLink href="/solutions/organizations" variant="ghost" className="mt-10">
            Explore solutions for organizations
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
