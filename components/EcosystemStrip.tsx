
"use client";

import Image from "next/image";
import type { StaticImageData } from "next/image";

export type CategoryId =
  | "livestock"
  | "feeds"
  | "veterinary"
  | "produce"
  | "supplies"
  | "mating";

export type ListingFilter =
  | "livestock"
  | "feeds-vet"
  | "produce"
  | "supplies-services";

interface EcosystemCategory {
  id: CategoryId;
  label: string;
  filterGroup: ListingFilter;
  image: string | StaticImageData;
}

export const ECOSYSTEM_STRIP: EcosystemCategory[] = [
  {
    id: "livestock",
    label: "Livestock & Dairy",
    filterGroup: "livestock",
    image: "/categories/livestock.jpg",
  },
  {
    id: "feeds",
    label: "Animal Feeds",
    filterGroup: "feeds-vet",
    image: "/categories/animal-feeds.jpg",
  },
  {
    id: "veterinary",
    label: "Veterinary Care",
    filterGroup: "feeds-vet",
    image: "/categories/veterinary.jpg",
  },
  {
    id: "produce",
    label: "Fresh Produce",
    filterGroup: "produce",
    image: "/categories/produce.jpg",
  },
  {
    id: "supplies",
    label: "Farm Supplies",
    filterGroup: "supplies-services",
    image: "/categories/farm-supplies.jpg",
  },
  {
    id: "mating",
    label: "Breeding Services",
    filterGroup: "livestock",
    image: "/categories/breeding.jpg",
  },
];

interface EcosystemStripProps {
  activeCategory?: CategoryId | null;
  onCategoryChange?: (category: CategoryId, filterGroup: ListingFilter) => void;
}

const EcosystemStrip = ({
  activeCategory = null,
  onCategoryChange,
}: EcosystemStripProps) => {
  return (
    <section
      aria-label="Explore agricultural categories"
      className="w-full"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 mb-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-green-700">
              Explore marketplace
            </p>
            <h2 className="mt-1 text-xl font-bold tracking-tight text-gray-900 sm:text-2xl">
              Browse the ecosystem
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {ECOSYSTEM_STRIP.map((category) => {
            const isActive = activeCategory === category.id;

            return (
              <button
                key={category.id}
                type="button"
                onClick={() =>
                  onCategoryChange?.(
                    category.id,
                    category.filterGroup
                  )
                }
                aria-pressed={isActive}
                className={`group overflow-hidden rounded-2xl border bg-white text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                  isActive
                    ? "border-green-600 ring-2 ring-green-600/20 shadow-md"
                    : "border-gray-100 hover:border-green-200"
                }`}
              >
                <div className="relative aspect-[5/4] overflow-hidden bg-gray-100">
                  <Image
                    src={category.image}
                    alt={category.label}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

                  {isActive && (
                    <span className="absolute right-2 top-2 rounded-full bg-green-600 px-2 py-1 text-[10px] font-semibold text-white">
                      Selected
                    </span>
                  )}
                </div>

                <div className="flex min-h-[58px] items-center justify-between gap-2 px-3 py-3">
                  <span className="text-sm font-semibold text-gray-800 transition-colors group-hover:text-green-700">
                    {category.label}
                  </span>

                  <span className="text-green-600 transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default EcosystemStrip;
