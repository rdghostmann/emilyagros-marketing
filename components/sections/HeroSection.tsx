// HeroSection.tsx
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { motion, useReducedMotion } from "framer-motion";
import { HERO_MEDIA_CONFIG } from '../../data/marketplaceData';
import Link from 'next/link';
import Image from 'next/image';

function CollaborateButton({
  className = '',
  onClick,
}: {
  className?: string;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group relative inline-flex h-10 w-fit items-center overflow-hidden rounded-full bg-primary text-primary-foreground p-1 ps-4 pe-12 text-sm font-medium transition-all duration-500 hover:ps-12 hover:pe-4 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${className}`}
    >
      <span className="relative z-10 transition-all duration-500">
        Let&apos;s Collaborate
      </span>

      <span className="absolute right-1 flex size-8 items-center justify-center rounded-full bg-background text-foreground transition-all duration-500 group-hover:right-[calc(100%-36px)] group-hover:rotate-45">
        <ArrowUpRight size={16} aria-hidden="true" />
      </span>
    </button>
  );
}

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="top"
      className="relative isolate flex h-screen items-center justify-center overflow-hidden bg-black"
    >
      {/* Full-bleed farmland media background */}
      <div
        data-media-slot="farmland-video-gif-placeholder"
        className="absolute inset-0 z-0 overflow-hidden"
      >
        {HERO_MEDIA_CONFIG.videoUrl ? (
          <video
            src={HERO_MEDIA_CONFIG.videoUrl}
            poster={HERO_MEDIA_CONFIG.fallbackImage}
            autoPlay={!shouldReduceMotion}
            loop
            muted
            playsInline
            aria-label={HERO_MEDIA_CONFIG.alt}
            className="h-full w-full object-cover object-center"
          />
        ) : HERO_MEDIA_CONFIG.gifUrl ? (
          <Image
            src={HERO_MEDIA_CONFIG.gifUrl}
            alt={HERO_MEDIA_CONFIG.alt}
            width={480}
            height={270}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center"
          />
        ) : (
          <motion.img
            src={HERO_MEDIA_CONFIG.fallbackImage}
            alt={HERO_MEDIA_CONFIG.alt}
            referrerPolicy="no-referrer"
            initial={shouldReduceMotion ? false : { scale: 1.04 }}
            animate={shouldReduceMotion ? undefined : { scale: 1 }}
            transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
            className="h-full w-full object-cover object-center"
          />
        )}
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-gradient-to-b from-black/55 via-black/60 to-black/70"
      />

      {/* Centered hero copy and calls to action */}
      <div className="relative z-20 mx-auto w-full max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-5 sm:space-y-6"
        >

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-white backdrop-blur-sm md:mb-8"
          >
            <Sparkles className="h-3 w-3 xl:h-4 xl:2-4" />
            <span className="text-[9px] md:text-xs font-medium">Nigeria's Fastest-Growing Agro Marketplace</span>
          </motion.div>

          <h1 className="mx-auto max-w-4xl font-display text-[clamp(2.35rem,5vw,4.25rem)] font-bold leading-[1.06] tracking-tight text-balance text-white">
            {/* Growing Agriculture. Connecting Markets. */}
            Buy Smarter. Sell Better. Grow Together
          </h1>

          <p className="mx-auto max-w-xl text-sm leading-relaxed text-white/85 sm:text-base lg:text-lg">
            EmilyAgros connects farmers, livestock owners, and agricultural suppliers in one mobile marketplace—discover products, negotiate directly, and grow your agribusiness.
          </p>

          {/* Centered CTA Controls inspired by reference */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3.5">

            <CollaborateButton
              onClick={() => {
                const target = document.getElementById('contact');
                if (target) {
                  target.scrollIntoView({
                    behavior: shouldReduceMotion ? 'auto' : 'smooth',
                  });
                }
              }}
            />

            <Link
              href="#marketplace"
              className="group relative inline-flex h-10 w-fit items-center overflow-hidden rounded-full border border-border bg-card text-foreground shadow-[0_10px_30px_-10px_rgba(20,40,25,0.14)] p-1 ps-4 pe-12 text-sm font-semibold transition-all duration-500 hover:ps-12 hover:pe-4 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span className="relative z-10 transition-all duration-500">
                Explore Marketplace
              </span>

              <span className="absolute right-1 flex size-8 items-center justify-center rounded-full bg-primary text-primary-foreground transition-all duration-500 group-hover:right-[calc(100%-36px)] group-hover:rotate-45">
                <ArrowUpRight size={16} aria-hidden="true" />
              </span>
            </Link>


          </div>
        </motion.div>
      </div>
    </section>


  );
}
