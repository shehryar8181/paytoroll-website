import Link from "next/link";
import HeroScene from "@/components/home/HeroScene";
import ButtonLink from "@/components/ui/ButtonLink";
import Icon from "@/components/ui/Icon";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import Marquee from "@/components/ui/Marquee";
import { OFFERINGS } from "@/content/home";

const CAPABILITIES = [
  ["globe", "Global Portal"],
  ["building", "Organization Portal"],
  ["user", "Employee Self-Service"],
  ["clock", "Ten-stage payroll cycle"],
  ["layers", "Multi-entity operations"],
  ["file", "Configurable tax regimes"],
  ["flow", "Workflows & approvals"],
  ["chart", "Finance & reporting"],
  ["shield", "Role-based access"],
];

const WAYS = OFFERINGS.map((item) => ({
  number: item.number,
  title: item.title.split(" — ")[1],
  href: item.href,
}));

const FILM = "Hero film: the three PaytoRoll portals working together";

function Headline() {
  return (
    <h1 className="hero-title">
      <span className="split-line">
        <span data-line style={{ "--i": 1 }} className="inline-block lg:whitespace-nowrap">
          <span data-word="left" className="inline-block">
            Payroll
          </span>{" "}
          {/* The film's window. Scrolling opens it to full screen. */}
          <span data-pill aria-hidden className="hero-pill">
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-[0.24em] w-[0.24em]">
              <path d="M8 5.5v13a1 1 0 0 0 1.52.85l10.4-6.5a1 1 0 0 0 0-1.7L9.52 4.65A1 1 0 0 0 8 5.5Z" />
            </svg>
          </span>{" "}
          <span data-word="right" className="inline-block">
            operations.
          </span>
        </span>
      </span>
      <span className="split-line md:pl-[18%]">
        <span data-line style={{ "--i": 2 }} className="inline-block">
          <span data-word="down" className="relative inline-block pr-[0.06em]">
            <span className="title-accent title-accent-brand text-[1.12em]">Your way.</span>
            <svg
              aria-hidden
              viewBox="0 0 300 24"
              preserveAspectRatio="none"
              className="absolute -bottom-[0.04em] left-[2%] h-[0.28em] w-[96%] text-secondary"
            >
              <path
                d="M3 16 C 80 6, 170 6, 297 12"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                className="[stroke-dasharray:320] [stroke-dashoffset:320] animate-[draw-line_1.4s_1.4s_var(--ease-out)_forwards]"
              />
            </svg>
          </span>
        </span>
      </span>
    </h1>
  );
}

function Ways() {
  return (
    <nav aria-label="Three ways to work with PaytoRoll" className="w-full md:w-[24rem]">
      <p className="mono text-[0.62rem] uppercase tracking-[0.16em] text-muted">Three ways to work</p>
      <ul className="mt-3">
        {WAYS.map((way) => (
          <li key={way.number}>
            <Link
              href={way.href}
              className="group flex items-center gap-4 border-t border-line py-3.5 transition-colors duration-300 hover:border-primary/40"
            >
              <span className="mono text-[0.66rem] text-primary">{way.number}</span>
              <span className="flex-1 text-[1rem] font-medium tracking-[-0.015em] text-ink">{way.title}</span>
              <span className="grid h-8 w-8 place-items-center rounded-full border border-ink/15 text-ink transition-[background-color,border-color,color,transform] duration-500 ease-[var(--ease-out)] group-hover:translate-x-1 group-hover:border-primary group-hover:bg-primary group-hover:text-white">
                <Icon name="arrow" className="h-3.5 w-3.5" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function HeroSection() {
  return (
    <section data-hero className="relative overflow-x-clip">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[64rem] overflow-hidden">
        <div className="orb right-[-12%] top-[-10%] h-[46rem] w-[46rem] bg-primary/[0.13]" />
        <div className="orb -left-40 top-[26rem] h-[28rem] w-[28rem] bg-secondary/[0.1]" />
      </div>

      <HeroScene
        media={
          <div
            data-media
            aria-hidden
            className="hero-media pointer-events-none absolute inset-0 z-20 hidden bg-grad-deep pin-md:block"
          >
            {/* Swap the placeholder for the <video> once the film exists. */}
            <div data-media-inner data-gpu className="absolute inset-0">
              <ImagePlaceholder
                kind="video"
                tone="dark"
                ratio="auto"
                spec="16:9 · loop · muted"
                label={FILM}
                className="h-full w-full !rounded-none !border-0"
              />
            </div>
            <div
              data-caption
              className="absolute inset-x-[4vw] bottom-[6vh] flex items-end justify-between gap-8 opacity-0"
            >
              <div>
                <p className="mono text-[0.66rem] uppercase tracking-[0.18em] text-white/60">Three connected portals</p>
                <p className="mt-3 text-[3.6vw] font-medium leading-none tracking-[-0.045em] text-white">
                  One payroll <span className="title-accent !text-[#e9a3e7]">operation.</span>
                </p>
              </div>
              <p className="mono whitespace-nowrap pb-2 text-[0.66rem] uppercase tracking-[0.16em] text-white/60">
                Global · Organization · Employee
              </p>
            </div>
          </div>
        }
      >
        <div className="container-wide relative flex flex-col pb-10 pt-[calc(var(--header-h)+2rem)] pin-md:h-full pin-md:pb-[5vh] pin-md:pt-[calc(var(--header-h)+3.5vh)]">
          <div data-fade className="flex items-center justify-between gap-6">
            <p data-hero-item style={{ "--i": 0 }} className="eyebrow">
              Payroll software &amp; managed services
            </p>
            <p
              data-hero-item
              style={{ "--i": 0 }}
              className="mono hidden items-center gap-3 text-[0.62rem] uppercase tracking-[0.18em] text-muted pin-md:flex"
            >
              Scroll to play
              <span className="relative h-px w-10 overflow-hidden bg-line">
                <span className="absolute inset-0 animate-[overlay-load_1.8s_ease-in-out_infinite] bg-primary" />
              </span>
            </p>
          </div>

          <div className="mt-8 pin-md:my-auto pin-md:pb-[2vh]">
            <Headline />
          </div>

          <div
            data-fade
            className="mt-10 grid gap-10 md:mt-[3vw] md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:gap-16 pin-md:mt-0"
          >
            <div data-hero-item style={{ "--i": 3 }} className="max-w-[32rem]">
              <p className="text-[1.05rem] leading-relaxed text-ink/75 md:text-[1.1rem]">
                PaytoRoll connects payroll teams, organizations and employees
                through one structured platform for multi-entity payroll
                operations.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <ButtonLink href="/request-a-demo" className="min-h-14 text-base">
                  Request a demo
                </ButtonLink>
                <ButtonLink href="/platform" variant="secondary" className="min-h-14 text-base">
                  Explore the platform
                </ButtonLink>
              </div>
            </div>
            <div data-hero-item style={{ "--i": 4 }}>
              <Ways />
            </div>
          </div>
        </div>
      </HeroScene>

      {/* Static film for phones and reduced motion. */}
      <div className="container-wide pin-md:hidden">
        <div className="md:hidden">
          <ImagePlaceholder kind="video" tone="dark" ratio="4 / 5" label={FILM} className="!border-0 bg-grad-deep" />
        </div>
        <div className="hidden md:block">
          <ImagePlaceholder kind="video" tone="dark" ratio="16 / 9" label={FILM} className="!border-0 bg-grad-deep" />
        </div>
      </div>

      <div className="relative mt-12 border-y border-line/80 bg-white/60 py-4 md:mt-[4vw] pin-md:mt-0">
        <Marquee
          items={CAPABILITIES}
          duration={45}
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
