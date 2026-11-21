import Link from "next/link";
import BackToTop from "@/components/layout/BackToTop";
import Logo from "@/components/layout/Logo";
import { FOOTER } from "@/content/navigation";
import { SITE } from "@/content/site";

export default function Footer() {
  return (
    <footer className="sheet relative mb-5 md:mb-[1vw] pb-5 md:pb-[2vw] overflow-hidden bg-white">
      <div className="container-wide relative grid gap-14 py-10 md:py-[4vw] lg:grid-cols-[1.1fr_2.4fr]">
        <div>
          <Logo className="-ml-2" />
          <p className="mt-6 max-w-xs text-[1.35rem] leading-snug tracking-[-0.02em] text-ink">
            {SITE.tagline}
          </p>
          <div className="mt-8 flex flex-wrap gap-2 text-xs font-medium text-muted">
            {["English", "العربية", "ไทย"].map((lang) => (
              <span key={lang} className="rounded-full border border-line bg-page px-3.5 py-1.5">
                {lang}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {FOOTER.map((group) => (
            <div key={group.title}>
              <p className="eyebrow">{group.title}</p>
              <ul className="mt-6 space-y-3">
                {group.links.map((link) => (
                  <li key={`${group.title}-${link.href}`}>
                    <Link
                      href={link.href}
                      className="group relative inline-flex items-center text-[0.95rem] text-muted transition-colors duration-300 hover:text-ink"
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

      <div className="container-wide relative flex items-end justify-between gap-6 border-t border-line pt-8">
        <p className="mono text-xs text-muted">© {SITE.name}. All rights reserved.</p>
        <BackToTop />
      </div>

      {/* <div
        aria-hidden
        className="footer-wordmark relative select-none px-[2vw] pb-[3vw] pt-8 text-center text-[20vw] lg:text-[19.4vw] font-medium leading-[0.9] tracking-[-0.075em]"
      >
        {SITE.name}
      </div> */}
    </footer>
  );
}
