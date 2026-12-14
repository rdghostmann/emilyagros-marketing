// AppShowcase.tsx
"use client";

import { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Smartphone,
} from "lucide-react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";

import { APP_SCREENS } from "../../data/marketplaceData";
import { AppScreenView } from "../AppScreenViews";
import { SectionHeading } from "../SectionHeading";
import { PhoneMockup } from "../PhoneMockup";
import Link from "next/link";

export function AppShowcase() {
  const shouldReduceMotion = useReducedMotion();

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const currentSlide = APP_SCREENS[activeIndex];

  const prevIndex =
    (activeIndex - 1 + APP_SCREENS.length) % APP_SCREENS.length;

  const nextIndex = (activeIndex + 1) % APP_SCREENS.length;

  useEffect(() => {
    if (shouldReduceMotion || isPaused || APP_SCREENS.length <= 1) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % APP_SCREENS.length);
    }, 3600);

    return () => window.clearInterval(timer);
  }, [shouldReduceMotion, isPaused]);

  const selectScreen = (index: number) => {
    setActiveIndex(index);
    setIsPaused(true);
  };

  return (
    <section
      id="app-showcase"
      className="relative overflow-hidden border-y border-border/80 bg-muted/40 py-20 sm:py-28"
    >
      {/* Background Decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-primary/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Three Column Layout */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8 xl:gap-12">

          {/* COLUMN 1 — Introductory Content */}
          <div className="space-y-7 lg:col-span-4">
            <SectionHeading
              eyebrow="The EmilyAgros App"
              title="Agriculture, Wherever You Are."
              description="Your agricultural marketplace goes wherever you go. Discover products, connect with sellers, negotiate deals, and manage your business from one simple mobile experience."
            />

            <div className="space-y-4">
              {[
                {
                  number: "01",
                  title: "Discover",
                  description:
                    "Explore livestock, farm produce, feeds, medicines, and agricultural supplies.",
                },
                {
                  number: "02",
                  title: "Connect",
                  description:
                    "Chat directly with sellers, ask questions, and negotiate with confidence.",
                },
                {
                  number: "03",
                  title: "Grow",
                  description:
                    "Manage your listings, build trust, and grow your agricultural business.",
                },
              ].map((item) => (
                <div key={item.number} className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                    {item.number}
                  </span>

                  <div>
                    <h3 className="font-display text-sm font-bold text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <Link
              href="#download"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              Explore the App
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          {/* COLUMN 2 — App Screen Selector */}
          <div className="hidden space-y-5 lg:col-span-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
                Inside the App
              </span>

              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-foreground">
                Everything you need.
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Take a closer look at the tools that make agricultural trading easier.
              </p>
            </div>

            {/* Screen Selector */}
            <div
              className="space-y-3"
              role="tablist"
              aria-label="EmilyAgros app screens"
            >
              {APP_SCREENS.map((screen, idx) => {
                const isSelected = idx === activeIndex;

                return (
                  <button
                    key={screen.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls="app-screen-preview"
                    onClick={() => selectScreen(idx)}
                    className={`group w-full rounded-xl border p-4 text-left transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                      isSelected
                        ? "border-primary bg-card shadow-md"
                        : "border-border/70 bg-card/50 hover:border-primary/40 hover:bg-card"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider ${
                          isSelected
                            ? "text-primary"
                            : "text-muted-foreground"
                        }`}
                      >
                        0{idx + 1}. {screen.label}
                      </span>

                      <Smartphone
                        className={`h-4 w-4 ${
                          isSelected
                            ? "text-primary"
                            : "text-muted-foreground/50"
                        }`}
                        aria-hidden="true"
                      />
                    </div>

                    <h4 className="mt-2 font-display text-sm font-bold text-foreground">
                      {screen.title}
                    </h4>

                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {screen.caption}
                    </p>

                    {isSelected && (
                      <motion.div
                        layoutId="active-screen-indicator"
                        className="mt-3 h-1 w-10 rounded-full bg-primary"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Navigation Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => selectScreen(prevIndex)}
                  aria-label="Previous app screen"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card text-foreground transition-colors hover:bg-muted"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => selectScreen(nextIndex)}
                  aria-label="Next app screen"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card text-foreground transition-colors hover:bg-muted"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => setIsPaused((prev) => !prev)}
                  aria-label={
                    isPaused
                      ? "Resume automatic screen rotation"
                      : "Pause automatic screen rotation"
                  }
                  className="flex h-10 items-center gap-2 rounded-lg border border-border bg-card px-3 text-xs font-semibold text-foreground transition-colors hover:bg-muted"
                >
                  {isPaused || shouldReduceMotion ? (
                    <>
                      <Play className="h-3.5 w-3.5 text-primary" />
                      Play
                    </>
                  ) : (
                    <>
                      <Pause className="h-3.5 w-3.5 text-primary" />
                      Pause
                    </>
                  )}
                </button>
              </div>

              {/* Slide Indicators */}
              <div className="flex items-center gap-1.5">
                {APP_SCREENS.map((screen, idx) => (
                  <button
                    key={screen.id}
                    type="button"
                    aria-label={`Show ${screen.label}`}
                    aria-current={idx === activeIndex ? "true" : undefined}
                    onClick={() => selectScreen(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      idx === activeIndex
                        ? "w-6 bg-primary"
                        : "w-1.5 bg-border hover:bg-muted-foreground/50"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* COLUMN 3 — App Mockup Preview */}
          <div
            id="app-screen-preview"
            role="tabpanel"
            aria-label={currentSlide.title}
            className="relative flex min-h-145 items-center justify-center py-8 sm:min-h-162.5 lg:col-span-5"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocusCapture={() => setIsPaused(true)}
            onBlurCapture={() => setIsPaused(false)}
          >
            {/* Ambient Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-5 rounded-full bg-[radial-gradient(circle_at_center,rgba(65,135,78,0.18),transparent_68%)]"
            />

            {/* Background Phone — Previous Screen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-1/2 hidden -translate-y-1/2 -rotate-6 scale-[0.78] opacity-35 transition-all duration-500 xl:block"
            >
              <PhoneMockup size="md">
                <AppScreenView screenId={APP_SCREENS[prevIndex].id} />
              </PhoneMockup>
            </div>

            {/* Background Phone — Next Screen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-0 top-1/2 hidden -translate-y-1/2 rotate-6 scale-[0.78] opacity-35 transition-all duration-500 xl:block"
            >
              <PhoneMockup size="md">
                <AppScreenView screenId={APP_SCREENS[nextIndex].id} />
              </PhoneMockup>
            </div>

            {/* Main Phone Mockup */}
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
                        : { opacity: 0, scale: 0.97, y: 12 }
                    }
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={
                      shouldReduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.97, y: -12 }
                    }
                    transition={{
                      duration: 0.3,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="h-full w-full"
                  >
                    <AppScreenView screenId={currentSlide.id} />
                  </motion.div>
                </AnimatePresence>
              </PhoneMockup>

              {/* Floating Notification */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`notification-${currentSlide.id}`}
                  initial={
                    shouldReduceMotion
                      ? false
                      : { opacity: 0, y: 10, x: 8 }
                  }
                  animate={{ opacity: 1, y: 0, x: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.25 }}
                  className="absolute -right-4 bottom-12 z-30 hidden max-w-52 rounded-xl border border-border bg-card/95 p-3 shadow-xl backdrop-blur-md sm:block xl:-right-12"
                >
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10">
                      <Smartphone className="h-3.5 w-3.5 text-primary" />
                    </span>

                    <div className="min-w-0">
                      <p className="text-[10px] font-bold text-primary">
                        {currentSlide.notificationTitle}
                      </p>
                      <p className="mt-0.5 text-[10px] text-muted-foreground">
                        {currentSlide.notificationMeta}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
