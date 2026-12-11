import { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { TESTIMONIALS } from '../../data/marketplaceData';
import { SectionHeading } from '../SectionHeading';

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const current = TESTIMONIALS[currentIndex];

  const handlePrev = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
    );
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section
      id="testimonials"
      className="py-20 sm:py-28 bg-muted/45 border-y border-border/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="Community Voices"
            title="Designed Around Real Farm Workflows."
            description="Sample community feedback slots prepared for verified EmilyAgros growers, livestock keepers, and agri-suppliers."
          />

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-card text-foreground hover:bg-muted transition-colors"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-card text-foreground hover:bg-muted transition-colors"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Active Spotlight Carousel Card */}
        <div className="rounded-3xl border border-border bg-card p-6 sm:p-10 lg:p-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: -10 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              <div className="lg:col-span-4 flex flex-col items-start gap-4">
                {current.avatarImage ? (
                  <div className="h-24 w-24 sm:h-28 sm:w-28 rounded-2xl overflow-hidden border border-border bg-muted">
                    <img
                      src={current.avatarImage}
                      alt={current.name}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="h-24 w-24 sm:h-28 sm:w-28 rounded-2xl bg-primary/12 text-primary flex items-center justify-center font-display text-2xl font-bold">
                    {current.initials}
                  </div>
                )}

                <div>
                  <div
                    className="flex items-center gap-1 text-secondary mb-2"
                    aria-label={`${current.rating} out of 5 stars`}
                  >
                    {Array.from({ length: current.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-current"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <h3 className="font-display text-xl font-bold text-foreground">
                    {current.name}
                  </h3>
                  <p className="text-sm font-medium text-primary">
                    {current.role}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {current.organization} · {current.location}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-8 space-y-6">
                <Quote
                  className="h-8 w-8 text-primary/25"
                  aria-hidden="true"
                />
                <blockquote className="font-display text-xl sm:text-2xl font-medium leading-relaxed text-foreground">
                  “{current.quote}”
                </blockquote>

                <div className="pt-4 border-t border-border/80 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs sm:text-sm font-semibold text-primary">
                    Outcome: {current.outcome}
                  </span>
                  <div className="flex items-center gap-2">
                    {TESTIMONIALS.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        aria-label={`View feedback from ${item.name}`}
                        onClick={() => setCurrentIndex(idx)}
                        className={`h-2 rounded-full transition-all duration-200 ${
                          idx === currentIndex
                            ? 'w-7 bg-primary'
                            : 'w-2 bg-border hover:bg-muted-foreground/50'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
