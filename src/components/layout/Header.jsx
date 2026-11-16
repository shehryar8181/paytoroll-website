"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Logo from "@/components/layout/Logo";
import { ArrowBadge } from "@/components/ui/ButtonLink";
import Icon from "@/components/ui/Icon";
import { NAV } from "@/content/navigation";
import { getLenis, gsap, prefersReducedMotion } from "@/lib/motion";

const PROMOS = {
  Solutions: {
    eyebrow: "Operating models",
    title: "Three ways to work with PaytoRoll.",
    href: "/how-it-works",
    cta: "Explore how PaytoRoll works",
  },
  "Payroll operations": {
    eyebrow: "Payroll cycle",
    title: "From preparation to filing, in ten defined stages.",
    href: "/payroll-cycle",
    cta: "Explore the payroll cycle",
  },
};

function isActive(pathname, href) {
  if (!href) return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}

function groupActive(pathname, item) {
  return item.children?.some((child) => isActive(pathname, child.href));
}

function MegaMenu({ item, open, pathname }) {
  const promo = PROMOS[item.label];
  const wide = item.children.length > 4;

  return (
    <div
      data-open={open}
      className="invisible absolute left-1/2 top-full -translate-x-1/2 pt-4 opacity-0 transition-all duration-300 ease-[var(--ease-out)] data-[open=true]:visible data-[open=true]:opacity-100"
    >
      <div
        className={`grid translate-y-2 gap-2 rounded-[1.75rem] border border-line bg-white/95 p-2.5 shadow-[0_40px_80px_-24px_rgba(52,27,77,0.35)] backdrop-blur-xl transition-transform duration-500 ease-[var(--ease-out)] ${
          open ? "translate-y-0" : ""
        } ${wide ? "w-[44rem] grid-cols-[1.6fr_1fr]" : "w-[36rem] grid-cols-[1.25fr_1fr]"}`}
      >
        <ul className={`grid gap-1 ${wide ? "grid-cols-2" : ""}`}>
          {item.children.map((child) => (
            <li key={child.href}>
              <Link
                href={child.href}
                data-active={isActive(pathname, child.href)}
                className="group/item flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-bold text-muted transition-colors duration-300 hover:bg-page hover:text-ink data-[active=true]:bg-page data-[active=true]:text-ink"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-page text-primary transition-all duration-500 ease-[var(--ease-spring)] group-hover/item:scale-110 group-hover/item:bg-primary group-hover/item:text-white">
                  <Icon name={child.icon} className="h-4 w-4" />
                </span>
                <span className="flex-1">{child.label}</span>
                <Icon
                  name="arrow"
                  className="h-3.5 w-3.5 -translate-x-2 opacity-0 transition-all duration-300 group-hover/item:translate-x-0 group-hover/item:opacity-100"
                />
              </Link>
            </li>
          ))}
        </ul>
        {promo ? (
          <Link
            href={promo.href}
            className="group/promo relative flex flex-col justify-between overflow-hidden rounded-[1.35rem] bg-[linear-gradient(150deg,#a31aa1_0%,#5a2a9e_55%,#1a8f8a_100%)] p-5"
          >
            <span aria-hidden className="absolute -right-10 -top-10 h-40 w-40 rounded-full border border-white/20 transition-transform duration-700 group-hover/promo:scale-125" />
            <span aria-hidden className="absolute -right-4 -top-4 h-24 w-24 rounded-full border border-white/20 transition-transform duration-700 group-hover/promo:scale-150" />
            <span className="mono relative text-[0.64rem] uppercase tracking-[0.14em] text-white/70">
              {promo.eyebrow}
            </span>
            <span className="relative mt-10 text-lg font-extrabold leading-snug text-white">
              {promo.title}
            </span>
            <span className="relative mt-4 inline-flex items-center gap-2 text-sm font-bold text-white/85 group-hover/promo:text-white">
              {promo.cta}
              <Icon name="arrow" className="h-4 w-4 transition-transform duration-300 group-hover/promo:translate-x-1" />
            </span>
          </Link>
        ) : null}
      </div>
    </div>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [lastPath, setLastPath] = useState(pathname);
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(null);
  const [hiddenByScroll, setHiddenByScroll] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [pill, setPill] = useState(null);
  const mobileRef = useRef(null);

  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
    setMenu(null);
  }

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (Math.abs(y - last) < 8) return;
      setHiddenByScroll(y > last && y > 200);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") {
        setMenu(null);
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const lenis = getLenis();
    if (!open) {
      lenis?.start();
      return undefined;
    }
    lenis?.stop();
    if (prefersReducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      gsap.from("[data-mobile-item]", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.04,
        ease: "expo.out",
        delay: 0.15,
      });
    }, mobileRef);
    return () => ctx.revert();
  }, [open]);

  const hidden = hiddenByScroll && !menu && !open;

  const movePill = (event) => {
    const el = event.currentTarget;
    setPill({ left: el.offsetLeft, width: el.offsetWidth });
  };

  return (
    <header
      data-site-header
      data-hidden={hidden}
      className="fixed inset-x-0 top-0 z-[100] px-3 pt-3 md:px-0 transition-transform duration-500 ease-[var(--ease-out)] data-[hidden=true]:-translate-y-[130%] md:pt-4"
    >
      <div
        className={`container-wide flex items-center justify-between gap-4 rounded-full border px-2.5 py-2 transition-all duration-500 ease-[var(--ease-out)] ${
          scrolled || open
            ? "border-white bg-white/80 shadow-[0_20px_50px_-24px_rgba(52,27,77,0.35)] backdrop-blur-xl"
            : "border-white/80 bg-white/55 backdrop-blur-md"
        }`}
      >
        <Logo priority className="pl-3" />

        <nav
          className="relative hidden items-center lg:flex"
          aria-label="Primary"
          onMouseLeave={() => {
            setPill(null);
            setMenu(null);
          }}
        >
          <span
            aria-hidden
            className="absolute top-1/2 h-9 -translate-y-1/2 rounded-full bg-ink/[0.06] transition-all duration-500 ease-[var(--ease-out)]"
            style={{
              left: pill?.left ?? 0,
              width: pill?.width ?? 0,
              opacity: pill ? 1 : 0,
            }}
          />
          {NAV.map((item) =>
            item.children ? (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={(event) => {
                  movePill(event);
                  setMenu(item.label);
                }}
              >
                <button
                  type="button"
                  className="nav-link relative inline-flex items-center gap-1.5 rounded-full px-4 py-2"
                  data-active={groupActive(pathname, item)}
                  aria-expanded={menu === item.label}
                  onClick={(event) =>
                    setMenu((current) =>
                      current === item.label && event.detail === 0 ? null : item.label,
                    )
                  }
                >
                  {item.label}
                  <svg
                    viewBox="0 0 12 12"
                    aria-hidden
                    className={`h-2.5 w-2.5 transition-transform duration-500 ease-[var(--ease-spring)] ${
                      menu === item.label ? "rotate-180" : ""
                    }`}
                  >
                    <path d="M2.5 4.5L6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                </button>
                <MegaMenu item={item} open={menu === item.label} pathname={pathname} />
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className="nav-link relative rounded-full px-4 py-2"
                data-active={isActive(pathname, item.href)}
                onMouseEnter={(event) => {
                  movePill(event);
                  setMenu(null);
                }}
              >
                {item.label}
                {isActive(pathname, item.href) ? (
                  <span className="absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-secondary" />
                ) : null}
              </Link>
            ),
          )}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <span className="mono flex items-center gap-1 rounded-full border border-line px-1 py-1 text-[0.65rem] font-medium text-muted">
            {["EN", "AR", "TH"].map((lang, index) => (
              <span
                key={lang}
                className={`rounded-full px-2 py-1 transition-colors ${
                  index === 0 ? "bg-ink text-white" : "hover:text-ink"
                }`}
              >
                {lang}
              </span>
            ))}
          </span>
          <Link href="/request-a-demo" className="btn btn-primary min-h-11 py-2 pl-5 pr-2.5 text-sm">
            <span>Request a demo</span>
            <ArrowBadge />
          </Link>
        </div>

        <button
          type="button"
          className="relative grid h-11 w-11 place-items-center rounded-full bg-ink text-white lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="relative block h-3 w-5">
            <span
              className={`absolute left-0 top-0 h-0.5 w-5 rounded-full bg-current transition-transform duration-500 ease-[var(--ease-out)] ${
                open ? "translate-y-[5px] rotate-45" : ""
              }`}
            />
            <span
              className={`absolute bottom-0 left-0 h-0.5 rounded-full bg-current transition-all duration-500 ease-[var(--ease-out)] ${
                open ? "w-5 -translate-y-[5px] -rotate-45" : "w-3.5"
              }`}
            />
          </span>
        </button>
      </div>

      <div
        ref={mobileRef}
        data-open={open}
        data-lenis-prevent
        className="invisible fixed inset-x-3 bottom-3 top-[5.5rem] overflow-y-auto rounded-[2rem] border border-white bg-white/95 p-6 shadow-[var(--shadow-lg)] opacity-0 backdrop-blur-xl transition-all duration-500 ease-[var(--ease-out)] data-[open=true]:visible data-[open=true]:opacity-100 lg:hidden"
      >
        <div aria-hidden className="orb -right-20 -top-20 h-72 w-72 bg-primary/15" />
        <nav className="relative flex flex-col gap-1" aria-label="Mobile">
          {NAV.map((item) =>
            item.children ? (
              <div key={item.label} className="py-3">
                <p data-mobile-item className="mono pb-2 text-[0.66rem] uppercase tracking-[0.14em] text-secondary-dark">
                  {item.label}
                </p>
                <div className="grid gap-1 sm:grid-cols-2">
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      data-mobile-item
                      data-active={isActive(pathname, child.href)}
                      className="flex items-center gap-3 rounded-2xl px-2 py-2.5 text-base font-bold text-ink/80 data-[active=true]:bg-page data-[active=true]:text-ink"
                    >
                      <span className="grid h-9 w-9 place-items-center rounded-xl bg-page text-primary">
                        <Icon name={child.icon} className="h-4 w-4" />
                      </span>
                      {child.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                data-mobile-item
                data-active={isActive(pathname, item.href)}
                className="border-b border-line py-4 text-3xl font-black tracking-[-0.03em] text-ink data-[active=true]:text-primary"
              >
                {item.label}
              </Link>
            ),
          )}
          <div data-mobile-item className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <p className="mono text-xs text-muted">Language: EN · AR · TH</p>
            <Link href="/request-a-demo" className="btn btn-primary w-full sm:w-auto">
              <span>Request a demo</span>
              <ArrowBadge />
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
