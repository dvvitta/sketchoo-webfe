"use client";

import { useEffect, useRef, useState } from "react";

type RevealVariant = "up" | "left" | "right" | "scale";

interface ScrollRevealProps {
  children: React.ReactNode;
  delayMs?: number;
  variant?: RevealVariant;
  className?: string;
}

const HIDDEN_CLASSES: Record<RevealVariant, string> = {
  up: "opacity-0 translate-y-8 scale-[0.98] blur-[3px]",
  left: "opacity-0 -translate-x-8 scale-[0.985] blur-[2px]",
  right: "opacity-0 translate-x-8 scale-[0.985] blur-[2px]",
  scale: "opacity-0 scale-[0.9] translate-y-4 blur-[3px]",
};

export default function ScrollReveal({
  children,
  delayMs = 0,
  variant = "up",
  className = "",
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`transition-[opacity,transform,filter] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[opacity,transform] motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-x-0 motion-reduce:translate-y-0 motion-reduce:scale-100 motion-reduce:blur-none ${
        visible
          ? "opacity-100 translate-x-0 translate-y-0 scale-100 blur-0"
          : HIDDEN_CLASSES[variant]
      } ${className}`}
    >
      {children}
    </div>
  );
}
