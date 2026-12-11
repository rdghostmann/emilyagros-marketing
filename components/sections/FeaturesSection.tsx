import {
  MessageSquare,
  PlusCircle,
  Search,
  TrendingUp,
  UserCheck,
  Wallet,
} from 'lucide-react';
import { motion, useReducedMotion } from "framer-motion";
import {
  PLATFORM_FEATURES,
  type PlatformFeature,
} from '../../data/marketplaceData';
import { SectionHeading } from '../SectionHeading';

const FEATURE_ICONS: Record<PlatformFeature['iconName'], typeof Search> = {
  Search,
  PlusCircle,
  MessageSquare,
  UserCheck,
  Wallet,
  TrendingUp,
};

export function FeaturesSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="features"
      className="py-20 sm:py-28 bg-muted/40 border-y border-border/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16">
          <SectionHeading
            eyebrow="Platform Capabilities"
            title="Built for Practical Agricultural Trade."
            description="Every screen in EmilyAgros focuses on the daily workflows of farmers, livestock keepers, input merchants, and wholesale buyers."
          />
          <p className="text-sm font-medium text-muted-foreground max-w-xs">
            One mobile account covers listing management, buyer messaging, seller profiles, and wallet tracking.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PLATFORM_FEATURES.map((feature, index) => {
            const Icon = FEATURE_ICONS[feature.iconName];
            return (
              <motion.article
                key={feature.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.35,
                  delay: Math.min(index * 0.05, 0.2),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="rounded-2xl border border-border bg-card p-7 flex flex-col justify-between gap-6 transition-all duration-200 hover:-translate-y-1 hover:border-primary/35"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs font-semibold tabular-nums text-muted-foreground">
                      {feature.number}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-foreground">
                    {feature.title}
                  </h3>

                  <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
                    {feature.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-border/70">
                  <p className="text-xs font-semibold text-primary">
                    {feature.outcome}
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
