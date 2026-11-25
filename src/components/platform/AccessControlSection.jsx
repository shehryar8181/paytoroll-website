import ButtonLink from "@/components/ui/ButtonLink";
import Photo from "@/components/ui/Photo";
import { ACCESS_CONTROLS } from "@/content/platform";
import { PLATFORM_IMAGES } from "@/content/platform-images";

export default function AccessControlSection() {
  return (
    <section id="access" className="relative scroll-mt-28 py-20 md:py-[7vw]">
      <div className="container-wide">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-[5vw]">
          <div className="relative self-start lg:sticky lg:top-[calc(var(--header-h)+5rem)]">
            <div className="overflow-hidden rounded-[2rem]">
              <Photo id={PLATFORM_IMAGES.access.id} alt={PLATFORM_IMAGES.access.alt} ratio="4 / 5" sizes="(min-width: 1024px) 36vw, 90vw" />
            </div>
            <p className="absolute -bottom-6 left-6 right-6 rounded-[1.5rem] bg-ink p-6 text-[1.05rem] leading-snug text-white shadow-[var(--shadow-lg)] md:left-10 md:right-[-3rem]">
              These controls help organizations and payroll providers{" "}
              <span className="title-accent !text-[#e9a3e7]">define access around the responsibilities of their teams.</span>
            </p>
          </div>

          <div className="pt-6 lg:pt-0">
            <p className="eyebrow">Responsibility-based access</p>
            <h2 className="section-title mt-5">
              Give every user access{" "}
              <span className="title-accent title-accent-brand">to the work they are responsible for.</span>
            </h2>
            <p className="section-lead">
              Different people need different levels of access. PaytoRoll
              provides controls to organize user permissions across provider
              and organization workspaces.
            </p>

            <dl className="mt-12 grid gap-x-10 sm:grid-cols-2">
              {ACCESS_CONTROLS.map((item) => (
                <div key={item.title} className="border-t border-line py-5">
                  <dt className="flex items-center gap-3 text-[1.08rem] font-medium tracking-[-0.02em] text-ink">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    {item.title}
                  </dt>
                  <dd className="ml-[1.125rem] mt-1.5 text-[0.92rem] leading-relaxed text-muted">{item.body}</dd>
                </div>
              ))}
            </dl>

            <ButtonLink href="/security" variant="ghost" className="mt-8">
              Explore security and control
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
