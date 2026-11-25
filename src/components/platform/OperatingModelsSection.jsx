import ButtonLink from "@/components/ui/ButtonLink";
import { PLATFORM_MODELS } from "@/content/platform";

// Who processes payroll in each model, as stated in the model descriptions.
const PROCESSING = ["Your payroll team", "PaytoRoll’s payroll specialists", "Your bureau’s team"];

export default function OperatingModelsSection() {
  return (
    <section
      id="models"
      className="theme-dark grain relative mx-2 mt-4 scroll-mt-28 overflow-clip rounded-[1.75rem] bg-grad-deep md:mx-[1vw] md:mt-[2vw] md:rounded-[2.2vw]"
    >
      <div className="container-wide relative py-20 md:py-[7vw]">
        <div className="grid items-end gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <p className="eyebrow">Flexible payroll operations</p>
            <h2 className="section-title mt-5">
              The platform stays connected.{" "}
              <span className="title-accent">The processing responsibility changes.</span>
            </h2>
          </div>
          <p className="section-lead mt-0 lg:max-w-none lg:pb-2">
            PaytoRoll supports three ways of operating payroll. Each model uses
            the connected platform, but the team responsible for processing is
            different.
          </p>
        </div>

        {/* Three ruled columns on the gradient instead of boxed cards. */}
        <div className="mt-14 grid md:mt-[5vw] lg:grid-cols-3">
          {PLATFORM_MODELS.map((model, index) => {
            const [label, headline] = model.title.split(" — ");
            return (
              <article
                key={model.title}
                className="flex flex-col border-t border-white/20 py-10 lg:border-l lg:border-t-0 lg:px-[2.4vw] lg:py-2 lg:first:border-l-0 lg:first:pl-0 lg:last:pr-0"
              >
                <span className="text-outline text-[5rem] font-medium leading-[0.8] tracking-[-0.07em] [--outline:rgba(255,255,255,0.45)] md:text-[6vw]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="mono mt-8 text-[0.62rem] uppercase tracking-[0.18em] text-white/60">{label}</p>
                <h3 className="mt-3 text-[1.9rem] font-medium leading-[1.05] tracking-[-0.04em] text-white">{headline}</h3>
                <p className="mt-4 flex-1 text-[0.95rem] leading-relaxed text-white/70">{model.body}</p>
                <p className="mt-8 inline-flex items-center gap-3 self-start rounded-full bg-white/10 py-1.5 pl-1.5 pr-4 text-[0.88rem] text-white">
                  <span className="mono rounded-full bg-white px-2.5 py-1 text-[0.58rem] uppercase tracking-[0.14em]" style={{ color: "var(--ink)" }}>
                    Processing
                  </span>
                  {PROCESSING[index]}
                </p>
              </article>
            );
          })}
        </div>

        <ButtonLink href="/how-it-works" variant="inverse" className="mt-14">
          Compare the three payroll operating models
        </ButtonLink>
      </div>
    </section>
  );
}
