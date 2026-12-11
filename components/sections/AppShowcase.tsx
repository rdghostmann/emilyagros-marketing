import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Smartphone,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { APP_SCREENS } from '../../data/marketplaceData';
// import { PhoneMockup } from '../PhoneMockup';
import { AppScreenView } from '../AppScreenViews';
import { SectionHeading } from '../SectionHeading';
import { PhoneMockup } from '../PhoneMockup';

export function AppShowcase() {
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion || isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % APP_SCREENS.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [shouldReduceMotion, isPaused]);

  const currentSlide = APP_SCREENS[activeIndex];
  const prevIndex = (activeIndex - 1 + APP_SCREENS.length) % APP_SCREENS.length;
  const nextIndex = (activeIndex + 1) % APP_SCREENS.length;

  return (
    <section
      id="app-showcase"
      className="relative overflow-hidden py-20 sm:py-28 bg-muted/50 border-y border-border/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Copy & Screen Selector Controls */}
          <div className="lg:col-span-5 space-y-8">
            <SectionHeading
              eyebrow="Mobile Experience"
              title="Agriculture at Your Fingertips."
              description="Discover, connect, trade, and manage your agricultural marketplace activities wherever you go."
            />

            {/* Interactive Screen Navigator */}
            <div className="space-y-3" role="tablist" aria-label="EmilyAgros app screens">
              {APP_SCREENS.map((screen, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={screen.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => {
                      setActiveIndex(idx);
                      setIsPaused(true);
                    }}
                    className={`w-full text-left rounded-xl border p-4 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                      isSelected
                        ? 'border-primary bg-card shadow-xs'
                        : 'border-border/80 bg-card/50 hover:bg-card'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`text-xs font-semibold ${
                          isSelected ? 'text-primary' : 'text-muted-foreground'
                        }`}
                      >
                        0{idx + 1}. {screen.label}
                      </span>
                      <Smartphone
                        className={`h-3.5 w-3.5 ${
                          isSelected ? 'text-primary' : 'text-muted-foreground/60'
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-1 font-display text-base font-bold text-foreground">
                      {screen.title}
                    </p>
                    <p className="mt-1 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {screen.caption}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Playback & Manual Navigation Controls */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setActiveIndex(prevIndex);
                    setIsPaused(true);
                  }}
                  aria-label="Previous app screen"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card text-foreground hover:bg-muted transition-colors"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveIndex(nextIndex);
                    setIsPaused(true);
                  }}
                  aria-label="Next app screen"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card text-foreground hover:bg-muted transition-colors"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsPaused((p) => !p)}
                  aria-label={isPaused ? 'Resume automatic screen rotation' : 'Pause automatic screen rotation'}
                  className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted transition-colors"
                >
                  {isPaused || shouldReduceMotion ? (
                    <>
                      <Play className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                      <span>Autoplay</span>
                    </>
                  ) : (
                    <>
                      <Pause className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                      <span>Pause</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-2" aria-label="Slide indicators">
                {APP_SCREENS.map((screen, idx) => (
                  <button
                    key={screen.id}
                    type="button"
                    aria-label={`Show ${screen.label}`}
                    onClick={() => {
                      setActiveIndex(idx);
                      setIsPaused(true);
                    }}
                    className={`h-2 rounded-full transition-all duration-200 ${
                      idx === activeIndex
                        ? 'w-7 bg-primary'
                        : 'w-2 bg-border hover:bg-muted-foreground/50'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Layered Animated Multi-Device iPhone Mockups */}
          <div
            className="lg:col-span-7 relative flex items-center justify-center py-6 sm:py-10 min-h-145 sm:min-h-162.5"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Soft organic background glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-10 rounded-full bg-[radial-gradient(circle_at_center,rgba(65,135,78,0.12),transparent_65%)]"
            />

            {/* Left Background Layered Device (Desktop/Tablet) */}
            <div
              aria-hidden="true"
              className="hidden md:block absolute left-2 xl:left-8 top-1/2 -translate-y-1/2 -rotate-6 scale-[0.82] opacity-55 transition-all duration-500 pointer-events-none"
            >
              <PhoneMockup size="md">
                <AppScreenView screenId={APP_SCREENS[prevIndex].id} />
              </PhoneMockup>
            </div>

            {/* Right Background Layered Device (Desktop/Tablet) */}
            <div
              aria-hidden="true"
              className="hidden md:block absolute right-2 xl:right-8 top-1/2 -translate-y-1/2 rotate-6 scale-[0.82] opacity-55 transition-all duration-500 pointer-events-none"
            >
              <PhoneMockup size="md">
                <AppScreenView screenId={APP_SCREENS[nextIndex].id} />
              </PhoneMockup>
            </div>

            {/* Center Focal iPhone Mockup */}
            <div className="relative z-20">
              <PhoneMockup
                size="lg"
                label={`EmilyAgros screen: ${currentSlide.title}`}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide.id}
                    initial={
                      shouldReduceMotion
                        ? { opacity: 1 }
                        : { opacity: 0, scale: 0.98, y: 8 }
                    }
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={
                      shouldReduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.98, y: -8 }
                    }
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full w-full"
                  >
                    <AppScreenView screenId={currentSlide.id} />
                  </motion.div>
                </AnimatePresence>
              </PhoneMockup>

              {/* Floating UI Notification Card synchronized with active screen */}
              <motion.div
                key={`toast-${currentSlide.id}`}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="hidden sm:block absolute -right-10 bottom-14 z-30 max-w-56.25 rounded-xl border border-border bg-card/95 backdrop-blur-md p-3.5 shadow-lg"
              >
                <p className="text-[11px] font-semibold text-primary">
                  {currentSlide.notificationTitle}
                </p>
                <p className="mt-0.5 text-xs font-medium text-foreground">
                  {currentSlide.notificationMeta}
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
