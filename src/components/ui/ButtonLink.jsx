import Link from "next/link";
import Icon from "@/components/ui/Icon";

const variants = {
  primary: "btn btn-primary",
  secondary: "btn btn-secondary",
  ghost: "btn btn-ghost",
  inverse: "btn btn-inverse",
};

function stripArrow(children) {
  const parts = [].concat(children);
  if (!parts.every((part) => typeof part === "string" || typeof part === "number")) {
    return children;
  }
  return parts.join("").replace(/\s*[→↗]\s*$/, "");
}

export function ArrowBadge() {
  return (
    <span className="btn-arrow" aria-hidden>
      <Icon name="arrow" strokeWidth={2.4} />
      <Icon name="arrow" strokeWidth={2.4} />
    </span>
  );
}

export default function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
  arrow = true,
  ...rest
}) {
  return (
    <Link
      href={href}
      className={`${variants[variant]} ${className}`.trim()}
      {...rest}
    >
      <span>{stripArrow(children)}</span>
      {arrow ? <ArrowBadge /> : null}
    </Link>
  );
}
