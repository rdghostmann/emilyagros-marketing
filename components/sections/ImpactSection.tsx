import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from "framer-motion";
import { IMPACT_HIGHLIGHTS } from '../../data/marketplaceData';

function AnimatedCounter({
  target,
  active,
}: {
  target: number;
  active: boolean;
}) {
  const [count, setCount] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!active) return;
    if (shouldReduceMotion) {
      setCount(target);
      return;
    }

    let frameId = 0;
    const duration = 700;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [active, target, shouldReduceMotion]);

  return <span className="tabular-nums">{count}</span>;
}

export function ImpactSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-60px' });

  return (
    <section
      aria-label="Mission statement and platform highlights"
      className="border-b border-border bg-card py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14 sm:space-y-16">
        {/* Editorial two-tone mission statement matching reference flow */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start">
          <div className="lg:col-span-4">
            <p className="text-xs sm:text-sm font-semibold text-primary">
              Shaping Agricultural Commerce
            </p>
          </div>
          <div className="lg:col-span-8">
            <p className="font-display text-2xl sm:text-3xl lg:text-[2.15rem] font-medium tracking-tight leading-[1.28] text-foreground text-balance">
              We are dedicated to connecting rural and commercial agriculture directly,{' '}
              <span className="text-muted-foreground/75">
                delivering category-driven discovery, direct seller messaging, and mobile wallet tools that help farms grow.
              </span>
            </p>
          </div>
        </div>

        {/* Clean 4-column horizontal highlight strip */}
        <div
          ref={containerRef}
          className="pt-10 border-t border-border/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10"
        >
          {IMPACT_HIGHLIGHTS.map((item) => (
            <div key={item.id} className="space-y-1.5">
              <p className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-primary">
                {typeof item.numericValue === 'number' ? (
                  <AnimatedCounter
                    target={item.numericValue}
                    active={isInView}
                  />
                ) : (
                  item.displayLabel
                )}
              </p>
              <h3 className="text-sm font-semibold text-foreground">
                {item.label}
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed text-muted-foreground">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
