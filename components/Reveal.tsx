"use client";

import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from "react";

type Props = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  /** Задержка появления, мс (для каскада в группах) */
  delay?: number;
  style?: CSSProperties;
  id?: string;
  role?: string;
  "aria-label"?: string;
};

/**
 * Лёгкое появление блока при прокрутке: CSS-переход + IntersectionObserver.
 * Без JavaScript (html без класса .js) контент виден сразу.
 */
export default function Reveal({ as: Tag = "div", children, className = "", delay = 0, style, id, ...aria }: Props) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("is-in");
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-in");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      id={id}
      className={`reveal ${className}`}
      style={delay ? { ...style, transitionDelay: `${delay}ms` } : style}
      {...aria}
    >
      {children}
    </Tag>
  );
}
