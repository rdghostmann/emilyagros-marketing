
"use client";

import {
  ArrowUpRight,
  Handshake,
  TrendingUp,
  Sprout,
  Leaf,
  ShieldPlus,
} from "lucide-react";

import { motion, useReducedMotion } from "framer-motion";
import type { ListingFilter } from "./FeaturedListings";
import { SectionHeading } from "../SectionHeading";
import Link from "next/link";

interface AboutSectionProps {
  onSelectCategory?: (filterGroup: ListingFilter) => void;
}

const ABOUT_CARDS = [
    {
    id: "mission",
    title: "Our Mission",
    description:
      "To revolutionize agricultural trade in Nigeria by connecting farmers directly with buyers through innovative technology.",
    icon: Leaf,
    variant: "muted",
  },
   {
    id: "community",
    title: "Community First",
    description:
      "Building a trusted community where farmers and buyers trade with confidence and transparency.",
    icon: ShieldPlus,
    variant: "default",
  },
  {
    id: "marketplace",
    title: "Agricultural Marketplace",
    description:
      "Discover livestock, animal feeds, veterinary medicines, fresh produce, farm supplies, and breeding services in one dedicated marketplace.",
    icon: Sprout,
    variant: "primary",
    footer: [
      "Structured Categories",
      "Clear Unit Pricing",
      "Regional Location Tags",
    ],
  },
  {
    id: "connections",
    title: "Direct Connections",
    description:
      "Connect with sellers, discuss products, negotiate prices, and build lasting agricultural business relationships.",
    icon: Handshake,
    variant: "muted",
    footerText: "In-app buyer & seller chat",
  },
  // {
  //   id: "growth",
  //   title: "Business Growth",
  //   description:
  //     "Reach regional buyers, collect customer reviews, grow followers, and manage your agricultural business.",
  //   icon: TrendingUp,
  //   variant: "default",
  //   footerText: "Storefront & wallet tools",
  // },

 
] as const;

export function AboutSection({ onSelectCategory }: AboutSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  const handleEcosystemClick = (filterGroup: ListingFilter) => {
    onSelectCategory?.(filterGroup);

    document.getElementById("marketplace")?.scrollIntoView({
      behavior: shouldReduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="mb-12 flex flex-col justify-between gap-6 sm:mb-16 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="About EmilyAgros"
            title="A Smarter Way to Connect Agriculture."
            description="EmilyAgros simplifies agricultural commerce by bringing livestock keepers, crop farmers, input suppliers, and regional buyers together in one dedicated mobile ecosystem."
          />

          <Link
            href="#how-it-works"
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-primary transition-colors hover:text-primary/80"
          >
            <span>See how it works</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* About Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ABOUT_CARDS.map((card, index) => {
            const Icon = card.icon;

            return (
              <motion.article
                key={card.id}
                initial={
                  shouldReduceMotion
                    ? false
                    : { opacity: 0, y: 16 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`flex flex-col justify-between gap-6 rounded-2xl border border-border p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-8 ${
                  card.variant === "muted"
                    ? "bg-muted/45"
                    : "bg-card"
                }`}
              >
                <div className="space-y-4">
                  <div
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${
                      card.variant === "primary"
                        ? "bg-primary/10 text-primary"
                        : card.id === "community"
                          ? "bg-secondary/15 text-secondary"
                          : "bg-primary/10 text-primary"
                    }`}
                  >
                    <Icon
                      className="h-5 w-5"
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="font-display text-xl font-bold text-foreground">
                    {card.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {card.description}
                  </p>
                </div>

             
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
