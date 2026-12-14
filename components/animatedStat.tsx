"use client";

import { useEffect, useRef, useState } from "react";

interface AnimatedStatProps {
  target?: number;
  suffix?: string;
  staticText?: string;
}

export default function AnimatedStat({
  target,
  suffix = "",
  staticText,
}: AnimatedStatProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState<string>(
    staticText ?? (target !== undefined ? `${target}${suffix}` : "")
  );

  useEffect(() => {
    if (staticText !== undefined || target === undefined) return;
    const el = ref.current;
    if (!el) return;

    let frameId = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        observer.disconnect();

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          return;
        }

        const duration = 1000;
        const start = performance.now();

        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / duration);
          const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
          const current = Math.round(target * eased);
          setDisplay(`${current}${suffix}`);
          if (progress < 1) {
            frameId = requestAnimationFrame(tick);
          }
        };

        frameId = requestAnimationFrame(tick);
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [target, suffix, staticText]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
    </span>
  );
}
