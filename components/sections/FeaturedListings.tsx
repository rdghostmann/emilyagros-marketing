import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Star,
  Users,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  SAMPLE_LISTINGS,
  type SampleListing,
} from '../../data/marketplaceData';
import { SectionHeading } from '../SectionHeading';

export type ListingFilter =
  | 'all'
  | 'livestock'
  | 'produce'
  | 'feeds-vet'
  | 'supplies-services';

interface FeaturedListingsProps {
  activeFilter: ListingFilter;
  onFilterChange: (filter: ListingFilter) => void;
  onMessageSeller: (listing: SampleListing) => void;
}

const FILTER_OPTIONS: { id: ListingFilter; label: string }[] = [
  { id: 'all', label: 'All Samples' },
  { id: 'livestock', label: 'Livestock' },
  { id: 'produce', label: 'Produce' },
  { id: 'feeds-vet', label: 'Feeds & Vet' },
  { id: 'supplies-services', label: 'Supplies' },
];

export function FeaturedListings({
  activeFilter,
  onFilterChange,
  onMessageSeller,
}: FeaturedListingsProps) {
  const [selectedListing, setSelectedListing] = useState<SampleListing | null>(
    null
  );
  const shouldReduceMotion = useReducedMotion();

  const filteredListings =
    activeFilter === 'all'
      ? SAMPLE_LISTINGS
      : SAMPLE_LISTINGS.filter((item) => item.filterGroup === activeFilter);

  return (
    <section id="marketplace" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <SectionHeading
            eyebrow="Marketplace Preview"
            title="Featured & Trending Listings"
            description="Illustrative product listings showing how sellers showcase livestock, fresh harvests, feeds, and farm supplies inside EmilyAgros."
          />

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter sample agricultural listings"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-border bg-muted/70 p-1 self-start lg:self-auto"
          
          >
            {FILTER_OPTIONS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  disabled={isActive}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => onFilterChange(tab.id)}
                  className={`rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 min-h-[38px] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary ${
                    isActive
                      ? 'bg-card text-foreground shadow-xs'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredListings.map((listing) => (
            <motion.article
              key={listing.id}
              layout={!shouldReduceMotion}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="group rounded-2xl border border-border bg-card overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:border-primary/40"
            >
              <div>
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
                  <img
                    src={listing.image}
                    alt={listing.imageAlt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"
                  />
                  <span className="absolute bottom-3 left-3 text-xs font-medium text-white/95">
                    {listing.kicker}
                  </span>
                </div>

                <div className="p-5 space-y-3">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span>{listing.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3 w-3 text-secondary" aria-hidden="true" />
                      {listing.location}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-foreground leading-snug">
                    {listing.title}
                  </h3>

                  <div className="flex items-baseline gap-1.5">
                    <span className="font-mono text-xl font-bold tabular-nums text-primary">
                      {listing.price}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {listing.unit}
                    </span>
                  </div>
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 border-t border-border/70 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/12 text-xs font-bold text-primary">
                      {listing.seller.initials}
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-foreground truncate">
                        {listing.seller.name}
                      </p>
                      <p className="text-[11px] text-muted-foreground truncate">
                        {listing.seller.business}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-xs shrink-0">
                    <Star
                      className="h-3.5 w-3.5 text-secondary fill-current"
                      aria-hidden="true"
                    />
                    <span className="font-mono font-semibold tabular-nums text-foreground">
                      {listing.seller.rating}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedListing(listing)}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-muted/60 px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-primary hover:text-primary-foreground hover:border-primary min-h-[42px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <span>View Details</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Interactive Listing Detail Modal */}
      <AnimatePresence>
        {selectedListing && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="listing-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs"
            onClick={() => setSelectedListing(null)}
          >
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 10 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-border bg-card shadow-2xl max-h-[90vh] flex flex-col"
            >
              <button
                type="button"
                onClick={() => setSelectedListing(null)}
                aria-label="Close listing details"
                className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="overflow-y-auto">
                <div className="aspect-[16/9] w-full bg-muted overflow-hidden">
                  <img
                    src={selectedListing.image}
                    alt={selectedListing.imageAlt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="p-6 sm:p-8 space-y-6">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                      <span className="font-semibold text-primary">
                        {selectedListing.kicker}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{selectedListing.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{selectedListing.location}</span>
                    </div>

                    <h3
                      id="listing-modal-title"
                      className="font-display text-2xl font-bold text-foreground"
                    >
                      {selectedListing.title}
                    </h3>

                    <div className="flex items-baseline gap-2 pt-1">
                      <span className="font-mono text-2xl font-bold tabular-nums text-primary">
                        {selectedListing.price}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        {selectedListing.unit}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
                    {selectedListing.description}
                  </p>

                  <ul className="space-y-2">
                    {selectedListing.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm text-foreground"
                      >
                        <CheckCircle2
                          className="h-4 w-4 text-primary shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Seller Profile Summary */}
                  <div className="rounded-xl border border-border bg-muted/45 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground shrink-0">
                        {selectedListing.seller.initials}
                      </span>
                      <div>
                        <p className="text-sm font-bold text-foreground">
                          {selectedListing.seller.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {selectedListing.seller.business} · Joined{' '}
                          {selectedListing.seller.memberSince}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1 font-medium text-foreground">
                        <Star
                          className="h-3.5 w-3.5 text-secondary fill-current"
                          aria-hidden="true"
                        />
                        <span className="tabular-nums">
                          {selectedListing.seller.rating}
                        </span>
                        <span className="text-muted-foreground">
                          ({selectedListing.seller.reviewCount})
                        </span>
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Users className="h-3.5 w-3.5" aria-hidden="true" />
                        <span className="tabular-nums">
                          {selectedListing.seller.followers}
                        </span>{' '}
                        followers
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        const target = selectedListing;
                        setSelectedListing(null);
                        onMessageSeller(target);
                      }}
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors min-h-[46px]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Preview Seller Chat</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedListing(null)}
                      className="inline-flex items-center justify-center rounded-xl border border-border bg-card px-5 py-3 text-sm font-semibold text-foreground hover:bg-muted transition-colors min-h-[46px]"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
