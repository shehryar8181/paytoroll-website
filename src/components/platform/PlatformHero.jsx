import Link from "next/link";
import ButtonLink from "@/components/ui/ButtonLink";
import Icon from "@/components/ui/Icon";
import Marquee from "@/components/ui/Marquee";
import Photo from "@/components/ui/Photo";
import { WORKSPACES } from "@/content/platform";
import { PLATFORM_IMAGES } from "@/content/platform-images";

const CAPABILITIES = [
  ["globe", "Client organizations"],
  ["building", "Legal entities"],
  ["users", "Users & role groups"],
  ["file", "Tax regimes"],
  ["coins", "Compensation"],
  ["clock", "Pay groups"],
  ["chart", "Reports & accounting"],
  ["user", "Employee Self-Service"],
  ["link", "Connect"],
  ["shield", "Access control"],
];

// Asymmetric collage: one large frame and two smaller ones at different heights.
const COLLAGE = [
  { image: PLATFORM_IMAGES.heroProvider, frame: "md:col-span-6", ratio: "5 / 4", sizes: "(min-width: 768px) 50vw, 100vw" },
  { image: PLATFORM_IMAGES.heroOrganization, frame: "md:col-span-3 md:mt-[9vw]", ratio: "3 / 4", sizes: "(min-width: 768px) 25vw, 100vw" },
  { image: PLATFORM_IMAGES.heroEmployee, frame: "md:col-span-3 md:-mt-[3vw]", ratio: "3 / 4", sizes: "(min-width: 768px) 25vw, 100vw" },
];

export default function PlatformHero() {
  return (
    <section data-hero className="relative overflow-x-clip pt-[calc(var(--header-h)+3rem)] md:pt-[calc(var(--header-h)+4.5vw)]">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[60rem] overflow-hidden">
        <div className="orb right-[-14%] top-[-18%] h-[46rem] w-[46rem] bg-primary/[0.12]" />
        <div className="orb -left-40 top-[30rem] h-[28rem] w-[28rem] bg-secondary/[0.1]" />
      </div>

      <div className="container-wide relative">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <div>
            <p data-hero-item style={{ "--i": 0 }} className="eyebrow">
              The PaytoRoll platform
            </p>
            <h1 className="display-title mt-8">
              <span className="split-line">
                <span data-line style={{ "--i": 1 }} className="inline-block">
                  One platform.
                </span>
              </span>
              <span className="split-line">
                <span data-line style={{ "--i": 2 }} className="title-accent title-accent-brand inline-block text-[1.06em]">
                  Three connected
                </span>
              </span>
              <span className="split-line">
                <span data-line style={{ "--i": 3 }} className="title-accent title-accent-brand inline-block text-[1.06em]">
                  workspaces.
                </span>
              </span>
            </h1>
          </div>

          <div data-hero-item style={{ "--i": 4 }} className="lg:pb-4">
            <p className="text-[1.05rem] leading-relaxed text-ink/75 md:text-[1.12rem]">
              Payroll involves more than one team. Each workspace is designed
              around the people who use it, while remaining part of the same
              payroll environment.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ButtonLink href="/request-a-demo" className="min-h-14 text-base">
                Request a demo
              </ButtonLink>
              <ButtonLink href="/how-it-works" variant="secondary" className="min-h-14 text-base">
                How PaytoRoll works
              </ButtonLink>
            </div>
          </div>
        </div>

        <ul data-hero-item style={{ "--i": 5 }} className="mt-14 grid gap-4 md:mt-[5vw] md:grid-cols-12 md:gap-[1.4vw]">
          {COLLAGE.map((item, index) => {
            const workspace = WORKSPACES[index];
            return (
              <li key={workspace.id} className={item.frame}>
                <Link href={`#${workspace.id}`} className="group block">
                  <div className="relative overflow-hidden rounded-[1.75rem] bg-paper-2">
                    <Photo
                      id={item.image.id}
                      alt={item.image.alt}
                      ratio={item.ratio}
                      sizes={item.sizes}
                      priority={index === 0}
                      className="transition-transform duration-[1200ms] ease-[var(--ease-out)] group-hover:scale-[1.04]"
                    />
                    <span className="glass absolute left-4 top-4 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[0.78rem] font-medium text-ink">
                      <span className={`ws-tone-${index} h-2 w-2 rounded-full`} />
                      {workspace.name}
                    </span>
                  </div>
                  <div className="mt-4 flex items-baseline gap-4">
                    <span className="mono text-[0.62rem] text-primary">{workspace.number}</span>
                    <span className="text-[0.95rem] text-muted transition-colors duration-300 group-hover:text-ink">
                      {workspace.audience}
                    </span>
                    <Icon name="arrow" className="ml-auto h-3.5 w-3.5 rotate-90 text-muted transition-colors group-hover:text-primary" />
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="relative mt-16 border-y border-line/80 bg-white/60 py-4 md:mt-[5vw]">
        <Marquee
          items={CAPABILITIES}
          duration={50}
          gap="2.5rem"
          renderItem={([icon, label]) => (
            <span className="flex items-center gap-3 text-sm font-bold text-ink/70">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-primary shadow-[var(--shadow-sm)]">
                <Icon name={icon} className="h-4 w-4" />
              </span>
              {label}
              <span className="ml-7 text-primary/40">✦</span>
            </span>
          )}
        />
      </div>
    </section>
  );
}
