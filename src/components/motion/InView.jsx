"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Sets data-inview="true" once the element scrolls into view so children can
 * run CSS transitions with `group-data-[inview=true]:` variants.
 */
export default function InView({
  as: Tag = "div",
  children,
  className = "",
  threshold = 0.35,
  once = true,
  ...rest
}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, once]);

  return (
    <Tag ref={ref} data-inview={inView} className={`group/inview ${className}`} {...rest}>
      {children}
    </Tag>
  );
}
