import PlatformScene from "@/components/home/PlatformScene";
import ButtonLink from "@/components/ui/ButtonLink";
import Icon from "@/components/ui/Icon";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import { PLATFORM_FACTS, PLATFORM_PORTALS } from "@/content/home";

const FACT_ICONS = ["layers", "file", "globe"];

export default function PlatformSection() {
  return (
    <section
      className="theme-dark relative mx-2 mt-4 overflow-clip rounded-[1.75rem] md:mx-0 md:mt-0 md:rounded-t-none md:rounded-b-[2.2vw]"
      style={{ background: "var(--night)" }}
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="orb -left-48 top-[38%] h-[40rem] w-[40rem] bg-primary/[0.2]" />
        <div className="orb -right-40 bottom-[-10rem] h-[34rem] w-[34rem] bg-secondary/[0.1]" />
      </div>

      <PlatformScene
        portals={PLATFORM_PORTALS}
        visuals={[
          <ImagePlaceholder key="global" className="theme-light" ratio="16 / 10" label="Global Portal: client list and connect" />,
          <ImagePlaceholder key="org" className="theme-light" ratio="16 / 10" label="Organization Portal: people, pay and payroll workspace" />,
          <ImagePlaceholder key="ess" className="theme-light" ratio="16 / 10" label="Employee Self-Service: home and payslip" />,
        ]}
      />

      <div className="container-wide relative grid gap-10 border-t border-white/10 py-14 md:py-[4.5vw] lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div>
          <h3 className="text-[1.7rem] font-medium leading-[1.08] tracking-[-0.04em] text-white md:text-[2.1rem]">
            A connected <span className="title-accent">provider experience.</span>
          </h3>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-white/65">
            Provider users can move from the Global Portal into one or more
            client businesses, work within the relevant organization and return
            to the provider workspace.
          </p>
          <ButtonLink href="/platform" variant="ghost" className="mt-7">
            Explore the PaytoRoll platform
          </ButtonLink>
        </div>
        <ul data-stagger className="grid content-start">
          {PLATFORM_FACTS.map((fact, index) => (
            <li
              key={fact}
              className="flex items-center gap-5 border-b border-white/10 py-5 first:pt-0 last:border-b-0"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-secondary/15 text-[#6fe3dd]">
                <Icon name={FACT_ICONS[index]} className="h-5 w-5" />
              </span>
              <span className="text-[1.02rem] font-medium leading-snug text-white/85">{fact}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
