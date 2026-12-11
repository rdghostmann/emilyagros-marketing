import {
  ArrowUpRight,
  Compass,
  ShieldPlus,
  Sprout,
} from 'lucide-react';
import { motion, useReducedMotion } from "framer-motion";
import {
  AGRICULTURAL_CATEGORIES,
  type CategoryItem,
} from '../../data/marketplaceData';
import type { ListingFilter } from './FeaturedListings';
import { SectionHeading } from '../SectionHeading';

interface MarketplaceCategoriesProps {
  onSelectCategory: (filterGroup: ListingFilter) => void;
}

export function MarketplaceCategories({
  onSelectCategory,
}: MarketplaceCategoriesProps) {
  const shouldReduceMotion = useReducedMotion();

  const handleCategoryClick = (filterGroup: ListingFilter) => {
    onSelectCategory(filterGroup);
    const el = document.getElementById('marketplace');
    if (el) {
      el.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    }
  };

  const photoCategories: CategoryItem[] = AGRICULTURAL_CATEGORIES.filter((c) =>
    Boolean(c.image)
  );
  const editorialCategories: CategoryItem[] = AGRICULTURAL_CATEGORIES.filter(
    (c) => !c.image
  );

  return (
    <section
      id="categories"
      className="bg-white py-20 lg:py-28 border-t border-black/[0.06]"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <SectionHeading
            eyebrow="Explore the EmilyAgros Marketplace"
            title="Everything Agriculture. One Connected Marketplace."
            description="Navigate dedicated agricultural commerce categories designed for livestock breeders, growers, feed mills, and veterinary suppliers."
          />

          <button
            type="button"
            onClick={() => handleCategoryClick('all')}
            className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[#292929] hover:text-[#16A34A] transition-colors whitespace-nowrap shrink-0 self-start lg:self-end cursor-pointer focus-visible:outline-none focus-visible:underline"
          >
            <span>Browse all categories</span>
            <ArrowUpRight className="w-4 h-4 text-[#16A34A]" aria-hidden="true" />
          </button>
        </div>

        {/* Asymmetric Editorial Photo Grid (5 photographed categories: 7+5 then 4+4+4) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {photoCategories.map((cat, idx) => {
            const spanClass =
              idx === 0
                ? 'md:col-span-7'
                : idx === 1
                ? 'md:col-span-5'
                : 'md:col-span-4';

            return (
              <motion.button
                key={cat.id}
                type="button"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onClick={() => handleCategoryClick(cat.filterGroup)}
                className={`${spanClass} group text-left rounded-xl border border-black/[0.06] bg-white overflow-hidden flex flex-col transition-all duration-200 hover:border-black/15 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]`}
              >
                <div className="relative h-60 sm:h-64 w-full overflow-hidden bg-[#F7F8F6]">
                  <img
                    src={cat.image}
                    alt={`${cat.name} — ${cat.sampleFocus}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6 flex items-start justify-between gap-4 flex-1">
                  <div>
                    <p className="text-[12px] font-medium text-[#16A34A] mb-1">
                      {cat.sampleFocus}
                    </p>
                    <h3 className="font-display text-[20px] font-semibold tracking-tight text-[#292929]">
                      {cat.name}
                    </h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-[#737373] max-w-md">
                      {cat.shortDescription}
                    </p>
                  </div>
                  <span className="w-9 h-9 rounded-full bg-[#F7F8F6] group-hover:bg-[#16A34A] text-[#292929] group-hover:text-white inline-flex items-center justify-center transition-colors shrink-0 mt-1">
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Remaining 3 Categories: Veterinary Medicines, Mating Services & Other Farming Products */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          {editorialCategories.map((cat, idx) => (
            <motion.button
              key={cat.id}
              type="button"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: 0.45,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              onClick={() => handleCategoryClick(cat.filterGroup)}
              className="group text-left rounded-xl border border-black/[0.06] bg-[#F7F8F6] hover:bg-white p-7 sm:p-8 flex items-start justify-between gap-6 transition-all duration-200 hover:border-black/15 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]"
            >
              <div>
                <div className="flex items-center gap-2 text-[12px] font-medium text-[#16A34A] mb-2">
                  {cat.id === 'veterinary' ? (
                    <ShieldPlus className="w-4 h-4" aria-hidden="true" />
                  ) : cat.id === 'mating-services' ? (
                    <Sprout className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Compass className="w-4 h-4" aria-hidden="true" />
                  )}
                  <span>{cat.sampleFocus}</span>
                </div>
                <h3 className="font-display text-[20px] font-semibold tracking-tight text-[#292929]">
                  {cat.name}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#737373] max-w-md">
                  {cat.shortDescription}
                </p>
              </div>
              <span className="w-10 h-10 rounded-full bg-white border border-black/[0.06] group-hover:bg-[#16A34A] group-hover:border-[#16A34A] text-[#292929] group-hover:text-white inline-flex items-center justify-center transition-colors shrink-0">
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
