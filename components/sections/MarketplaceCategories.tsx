
"use client";

import {
  ArrowUpRight,
  Compass,
  ShieldPlus,
  Sprout,
} from "lucide-react";

import { motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";

import {
  AGRICULTURAL_CATEGORIES,
  type CategoryItem,
} from "../../data/marketplaceData";

import type { ListingFilter } from "./FeaturedListings";
import { SectionHeading } from "../SectionHeading";

interface MarketplaceCategoriesProps {
  onSelectCategory: (filterGroup: ListingFilter) => void;
}

export function MarketplaceCategories({
  onSelectCategory,
}: MarketplaceCategoriesProps) {
  const shouldReduceMotion = useReducedMotion();

  const photoCarouselRef = useRef<HTMLDivElement>(null);
  const editorialCarouselRef = useRef<HTMLDivElement>(null);

  const [paused, setPaused] = useState(false);

  const photoCategories: CategoryItem[] = AGRICULTURAL_CATEGORIES.filter(
    (c) => Boolean(c.image)
  );

  const editorialCategories: CategoryItem[] = AGRICULTURAL_CATEGORIES.filter(
    (c) => !c.image
  );

  const handleCategoryClick = (filterGroup: ListingFilter) => {
    onSelectCategory(filterGroup);

    document.getElementById("marketplace")?.scrollIntoView({
      behavior: shouldReduceMotion ? "auto" : "smooth",
    });
  };

  // Mobile carousel auto-scroll
  const autoScroll = useCallback(() => {
    const carousels = [
      photoCarouselRef.current,
      editorialCarouselRef.current,
    ];

    carousels.forEach((carousel) => {
      if (!carousel) return;

      const maxScroll = carousel.scrollWidth - carousel.clientWidth;

      if (maxScroll <= 0) return;

      const card = carousel.querySelector<HTMLElement>(
        "[data-category-card]"
      );

      if (!card) return;

      const gap = 16;
      const step = card.offsetWidth + gap;

      const nextPosition = carousel.scrollLeft + step;

      if (nextPosition >= maxScroll - 10) {
        carousel.scrollTo({
          left: 0,
          behavior: "smooth",
        });
      } else {
        carousel.scrollTo({
          left: nextPosition,
          behavior: "smooth",
        });
      }
    });
  }, []);

  useEffect(() => {
    if (shouldReduceMotion || paused) return;

    const interval = window.setInterval(autoScroll, 3500);

    return () => window.clearInterval(interval);
  }, [autoScroll, paused, shouldReduceMotion]);

  const handlePause = () => setPaused(true);
  const handleResume = () => setPaused(false);

  const photoCard = (cat: CategoryItem, idx: number) => (
    <motion.button
      key={cat.id}
      data-category-card
      type="button"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.45,
        delay: idx * 0.05,
        ease: [0.16, 1, 0.3, 1],
      }}
      onClick={() => handleCategoryClick(cat.filterGroup)}
      className="group flex w-[82vw] max-w-[340px] shrink-0 flex-col overflow-hidden rounded-xl border border-black/[0.06] bg-white text-left transition-all duration-200 hover:border-black/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A] sm:w-[360px] md:w-auto md:max-w-none md:shrink"
    >
      <div className="relative h-52 w-full overflow-hidden bg-[#F7F8F6] sm:h-60 md:h-64">
        <img
          src={cat.image}
          alt={`${cat.name} — ${cat.sampleFocus}`}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 items-start justify-between gap-4 p-5 sm:p-6">
        <div>
          <p className="mb-1 text-[12px] font-medium text-[#16A34A]">
            {cat.sampleFocus}
          </p>

          <h3 className="font-display text-[20px] font-semibold tracking-tight text-[#292929]">
            {cat.name}
          </h3>

          <p className="mt-2 max-w-md text-[14px] leading-relaxed text-[#737373]">
            {cat.shortDescription}
          </p>
        </div>

        <span className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F7F8F6] text-[#292929] transition-colors group-hover:bg-[#16A34A] group-hover:text-white">
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
    </motion.button>
  );

  const editorialCard = (cat: CategoryItem, idx: number) => (
    <motion.button
      key={cat.id}
      data-category-card
      type="button"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.45,
        delay: idx * 0.06,
        ease: [0.16, 1, 0.3, 1],
      }}
      onClick={() => handleCategoryClick(cat.filterGroup)}
      className="group flex w-[82vw] max-w-[340px] shrink-0 items-start justify-between gap-5 rounded-xl border border-black/[0.06] bg-[#F7F8F6] p-6 text-left transition-all duration-200 hover:border-black/15 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A] sm:w-[360px] sm:p-8 md:w-auto md:max-w-none md:shrink"
    >
      <div>
        <div className="mb-2 flex items-center gap-2 text-[12px] font-medium text-[#16A34A]">
          {cat.id === "veterinary" ? (
            <ShieldPlus className="h-4 w-4" aria-hidden="true" />
          ) : cat.id === "mating-services" ? (
            <Sprout className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Compass className="h-4 w-4" aria-hidden="true" />
          )}

          <span>{cat.sampleFocus}</span>
        </div>

        <h3 className="font-display text-[20px] font-semibold tracking-tight text-[#292929]">
          {cat.name}
        </h3>

        <p className="mt-2 max-w-md text-[14px] leading-relaxed text-[#737373]">
          {cat.shortDescription}
        </p>
      </div>

      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/[0.06] bg-white text-[#292929] transition-colors group-hover:border-[#16A34A] group-hover:bg-[#16A34A] group-hover:text-white">
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </span>
    </motion.button>
  );

  return (
    <section
      id="categories"
      className="border-t border-black/[0.06] bg-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">

        {/* Section Heading */}
        <div className="mb-10 flex flex-col justify-between gap-8 sm:mb-14 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Explore the EmilyAgros Marketplace"
            title="Everything Agriculture. One Connected Marketplace."
            description="Navigate dedicated agricultural commerce categories designed for livestock breeders, growers, feed mills, and veterinary suppliers."
          />

          <button
            type="button"
            onClick={() => handleCategoryClick("all")}
            className="inline-flex shrink-0 cursor-pointer items-center gap-2 self-start whitespace-nowrap text-[13.5px] font-medium text-[#292929] transition-colors hover:text-[#16A34A] focus-visible:outline-none focus-visible:underline lg:self-end"
          >
            <span>Browse all categories</span>
            <ArrowUpRight
              className="h-4 w-4 text-[#16A34A]"
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Photographed Categories */}
        <div
          ref={photoCarouselRef}
          onMouseEnter={handlePause}
          onMouseLeave={handleResume}
          onTouchStart={handlePause}
          onTouchEnd={handleResume}
          onFocus={handlePause}
          onBlur={handleResume}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-5 scrollbar-hide md:grid md:grid-cols-12 md:gap-6 md:overflow-visible md:pb-0"
          style={{ scrollBehavior: "smooth" }}
        >
          {photoCategories.map((cat, idx) => (
            <div
              key={cat.id}
              className={`w-[82vw] max-w-[340px] shrink-0 snap-start sm:w-[360px] md:w-auto md:max-w-none md:shrink ${
                idx === 0
                  ? "md:col-span-7"
                  : idx === 1
                    ? "md:col-span-5"
                    : "md:col-span-4"
              }`}
            >
              {photoCard(cat, idx)}
            </div>
          ))}
        </div>

        {/* Editorial Categories */}
        <div
          ref={editorialCarouselRef}
          onMouseEnter={handlePause}
          onMouseLeave={handleResume}
          onTouchStart={handlePause}
          onTouchEnd={handleResume}
          onFocus={handlePause}
          onBlur={handleResume}
          className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-5 scrollbar-hide md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:pb-0"
          style={{ scrollBehavior: "smooth" }}
        >
          {editorialCategories.map((cat, idx) => (
            <div
              key={cat.id}
              className="w-[82vw] max-w-[340px] shrink-0 snap-start sm:w-[360px] md:w-auto md:max-w-none md:shrink"
            >
              {editorialCard(cat, idx)}
            </div>
          ))}
        </div>

        {/* Mobile swipe indicator */}
        <div className="mt-3 flex items-center justify-center gap-2 text-[11px] font-medium text-[#737373] md:hidden">
          <span className="h-px w-6 bg-[#16A34A]/40" />
          Swipe to explore categories
          <span className="h-px w-6 bg-[#16A34A]/40" />
        </div>
      </div>
    </section>
  );
}
