import Photo from "@/components/ui/Photo";
import { PLATFORM_IMAGES } from "@/content/platform-images";

const TEAMS = [
  ["Providers", "manage client organizations."],
  ["HR and finance teams", "manage employee and payroll information."],
  ["Employees", "need access to their own records and services."],
];

export default function PlatformIntroSection() {
  return (
    <section className="relative py-20 md:py-[7vw]">
      <div className="container-wide grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <p className="eyebrow eyebrow-primary self-start lg:sticky lg:top-40">Why three workspaces</p>
        <p
          data-scrub-text
          className="text-[1.4rem] font-normal leading-[1.28] tracking-[-0.025em] text-ink md:text-[2.6vw] lg:text-[2.1vw]"
        >
          Payroll involves more than one team. Providers manage client
          organizations, HR and finance teams manage employee and payroll
          information, and employees need access to their own records and
          services. PaytoRoll brings these responsibilities together.
        </p>
      </div>

      <div className="container-wide mt-14 md:mt-[5vw]">
        <figure className="relative m-0 overflow-hidden rounded-[2rem] bg-night">
          <div className="relative aspect-[4/3] md:aspect-[21/9]">
            <Photo id={PLATFORM_IMAGES.intro.id} alt={PLATFORM_IMAGES.intro.alt} sizes="90vw" />
            <div className="absolute inset-0 hidden bg-[linear-gradient(to_top,rgba(36,16,31,0.92),rgba(36,16,31,0.45)_30%,transparent_65%)] md:block" />
          </div>
          <figcaption className="relative grid gap-4 p-6 md:absolute md:inset-x-0 md:bottom-0 md:grid-cols-3 md:gap-8 md:p-[2.4vw]">
            {TEAMS.map(([who, what], index) => (
              <p key={who} className="border-t border-white/25 pt-4 text-[0.95rem] leading-snug text-white/75">
                <span className="mono mr-3 text-[0.62rem] text-white/50">{String(index + 1).padStart(2, "0")}</span>
                <span className="font-medium text-white">{who}</span> {what}
              </p>
            ))}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
