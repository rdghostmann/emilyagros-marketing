import { motion, useReducedMotion } from "framer-motion";
import { HOW_IT_WORKS_STEPS } from '../../data/marketplaceData';
import { SectionHeading } from '../SectionHeading';

export function HowItWorks() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="how-it-works" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="How EmilyAgros Works"
          title="From Farm Gate to Direct Deal in Four Steps."
          description="Set up your storefront or buyer profile in minutes and start connecting directly across agricultural categories."
          align="center"
        />

        <div className="relative mt-14 sm:mt-18 max-w-5xl mx-auto">
          {/* Center vertical timeline line on desktop, left line on mobile */}
          <div
            aria-hidden="true"
            className="absolute left-6 md:left-1/2 top-2 bottom-2 w-px bg-border md:-translate-x-1/2"
          />

          <div className="space-y-10 md:space-y-12">
            {HOW_IT_WORKS_STEPS.map((step, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.div
                  key={step.step}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-70px' }}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`relative flex items-start md:items-center gap-6 md:gap-0 ${
                    isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Card column */}
                  <div className="pl-16 md:pl-0 md:w-1/2">
                    <div
                      className={`rounded-2xl border border-border bg-card p-6 sm:p-8 transition-transform duration-200 hover:-translate-y-0.5 ${
                        isEven ? 'md:mr-10' : 'md:ml-10'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="font-mono text-xs font-bold tracking-wider text-secondary tabular-nums">
                          Step {step.step}
                        </span>
                      </div>
                      <h3 className="font-display text-xl font-bold text-foreground">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm sm:text-base leading-relaxed text-muted-foreground">
                        {step.description}
                      </p>
                      <p className="mt-4 pt-3 border-t border-border/70 text-xs font-medium text-primary">
                        {step.detail}
                      </p>
                    </div>
                  </div>

                  {/* Step Number Node */}
                  <div className="absolute left-0 md:left-1/2 top-6 md:top-1/2 md:-translate-y-1/2 md:-translate-x-1/2 flex h-12 w-12 items-center justify-center rounded-full border-4 border-background bg-primary text-primary-foreground font-mono text-sm font-bold tabular-nums shadow-sm">
                    {step.step}
                  </div>

                  {/* Spacer on desktop opposite side */}
                  <div className="hidden md:block md:w-1/2" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
