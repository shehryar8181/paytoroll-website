import Link from "next/link";
import BackToTop from "@/components/layout/BackToTop";
import Logo from "@/components/layout/Logo";
import { FOOTER } from "@/content/navigation";
import { SITE } from "@/content/site";

export default function Footer() {
  return (
    <footer className="sheet theme-dark my-2 overflow-hidden md:my-[1vw]">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="orb -bottom-40 left-1/4 h-96 w-[40rem] bg-primary/25" />
        <div className="orb -bottom-40 right-0 h-80 w-96 bg-secondary/15" />
      </div>

      <div className="container-wide relative grid gap-14 pb-10 pt-20 lg:grid-cols-[1.1fr_2.4fr]">
        <div>
          <Logo className="bg-white px-4 py-2.5" />
          <p className="mt-6 max-w-xs text-base leading-relaxed text-white/60">{SITE.tagline}</p>
          <div className="mono mt-8 flex flex-wrap gap-2 text-[0.7rem] text-white/60">
            {["English", "العربية", "ไทย"].map((lang) => (
              <span key={lang} className="rounded-full border border-white/10 px-3 py-1.5">
                {lang}
              </span>
            ))}
          </div>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {FOOTER.map((group) => (
            <div key={group.title}>
              <p className="mono text-[0.68rem] uppercase tracking-[0.14em] text-secondary">
                {group.title}
              </p>
              <ul className="mt-5 space-y-3">
                {group.links.map((link) => (
                  <li key={`${group.title}-${link.href}`}>
                    <Link
                      href={link.href}
                      className="group relative inline-flex items-center text-[0.95rem] text-white/65 transition-colors duration-300 hover:text-white"
                    >
                      <span className="h-px w-0 bg-primary transition-all duration-500 ease-[var(--ease-out)] group-hover:mr-2 group-hover:w-3" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="container-wide relative flex items-end justify-between gap-6 border-t border-white/10 pt-8">
        <p className="mono text-xs text-white/45">© {SITE.name}. All rights reserved.</p>
        <BackToTop />
      </div>

      <div
        aria-hidden
        className="footer-wordmark relative select-none px-[2vw] pb-[1vw] pt-6 text-center text-[clamp(4rem,19vw,17rem)] font-black leading-[0.8] tracking-[-0.06em]"
      >
        {SITE.name}
      </div>
    </footer>
  );
}
