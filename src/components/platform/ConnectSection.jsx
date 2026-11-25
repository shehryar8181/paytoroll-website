import Icon from "@/components/ui/Icon";
import Photo from "@/components/ui/Photo";
import { CONNECT_STEPS } from "@/content/platform";
import { PLATFORM_IMAGES } from "@/content/platform-images";

export default function ConnectSection() {
  return (
    <section id="connect" className="sheet relative scroll-mt-28 overflow-clip bg-white">
      <div className="container-wide grid gap-14 py-20 md:py-[7vw] lg:grid-cols-[1.05fr_0.95fr] lg:gap-[5vw]">
        <div className="relative lg:order-2">
          <div className="overflow-hidden rounded-[2rem]">
            <Photo id={PLATFORM_IMAGES.connect.id} alt={PLATFORM_IMAGES.connect.alt} ratio="4 / 5" sizes="(min-width: 1024px) 42vw, 90vw" />
          </div>
          <div className="glass absolute -left-4 bottom-10 flex items-center gap-3 rounded-full py-2 pl-2 pr-5 md:-left-10">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-ink text-white">
              <Icon name="globe" className="h-4 w-4" />
            </span>
            <span className="text-sm font-medium text-ink">Global Portal</span>
            <span className="grid h-8 w-8 place-items-center rounded-full bg-[image:var(--grad-brand)] text-white">
              <Icon name="link" className="h-3.5 w-3.5" />
            </span>
            <span className="text-sm font-medium text-ink">Organization Portal</span>
          </div>
        </div>

        <div className="lg:order-1">
          <p className="eyebrow">Connect · Provider operations</p>
          <h2 className="section-title mt-5">
            Move between client organizations{" "}
            <span className="title-accent">without losing your provider workspace.</span>
          </h2>
          <p className="section-lead">
            Payroll providers often manage several client organizations and
            legal entities. PaytoRoll’s Connect experience bridges the Global
            Portal and the Organization Portal.
          </p>

          {/* A path, not a grid: one line threading the five steps. */}
          <ol className="relative mt-12">
            <span aria-hidden className="absolute bottom-6 left-[1.1rem] top-6 w-px bg-line" />
            {CONNECT_STEPS.map((step, index) => {
              const last = index === CONNECT_STEPS.length - 1;
              return (
                <li key={step.number} className="relative grid grid-cols-[2.25rem_1fr] gap-5 pb-8 last:pb-0">
                  <span
                    className={`mono relative grid h-9 w-9 place-items-center rounded-full text-[0.66rem] ring-[5px] ring-white ${
                      last ? "bg-[image:var(--grad-brand)] text-white" : index === 0 ? "bg-ink text-white" : "bg-page text-ink"
                    }`}
                  >
                    {step.number}
                  </span>
                  <div className="pt-1.5">
                    <h3 className="text-[1.15rem] font-medium tracking-[-0.02em] text-ink">{step.title}</h3>
                    <p className="mt-1.5 text-[0.93rem] leading-relaxed text-muted">{step.body}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
