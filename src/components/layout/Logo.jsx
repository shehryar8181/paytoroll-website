import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/content/site";

export default function Logo({ priority = false, className = "" }) {
  return (
    <Link
      href="/"
      className={`group inline-flex shrink-0 items-center rounded-full px-2 py-1.5 ${className}`}
      aria-label={SITE.name}
    >
      <Image
        src="/payroll-logo.webp"
        alt={SITE.name}
        width={148}
        height={28}
        priority={priority}
        style={{ width: "auto" }}
        className="h-7 w-auto transition-transform duration-500 ease-[var(--ease-spring)] group-hover:scale-[1.04]"
      />
    </Link>
  );
}
