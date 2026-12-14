// HeroSection2.tsx
import { useRef, useState } from 'react';
import { ArrowUpRight, Pause, Play } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { HERO_MEDIA_CONFIG } from '@/data/marketplaceData';

interface HeroSectionProps {
  onCollaborate?: () => void;
  onExploreMarketplace?: () => void;
}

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
      className={`group relative inline-flex h-11 min-h-[44px] w-fit items-center overflow-hidden rounded-full bg-accent text-accent-foreground p-1 ps-5 pe-13 text-sm font-semibold transition-all duration-300 hover:ps-13 hover:pe-5 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${className}`}
    >
      <span className="relative z-10 transition-all duration-300">
        Let&apos;s Collaborate
      </span>

      <span className="absolute right-1.5 flex size-8 items-center justify-center rounded-full bg-hero-bg text-white transition-all duration-300 group-hover:right-[calc(100%-38px)] group-hover:rotate-45">
        <ArrowUpRight size={16} aria-hidden="true" />
      </span>
    </button>
  );
}

function ExploreButton({ onClick }: { onClick?: () => void }) {
  return (
    <a
      href="#marketplace"
      onClick={(event) => {
        if (onClick) {
          event.preventDefault();
          onClick();
        }
      }}
      className="group relative inline-flex h-11 min-h-[44px] w-fit items-center overflow-hidden rounded-full border border-white/25 bg-white/10 backdrop-blur-sm text-white p-1 ps-5 pe-13 text-sm font-medium transition-all duration-300 hover:bg-white/15 hover:border-white/40 hover:ps-13 hover:pe-5 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
    >
      <span className="relative z-10 transition-all duration-300">
        Explore Marketplace
      </span>

      <span className="absolute right-1.5 flex size-8 items-center justify-center rounded-full bg-white text-hero-bg transition-all duration-300 group-hover:right-[calc(100%-38px)] group-hover:rotate-45">
        <ArrowUpRight size={16} aria-hidden="true" />
      </span>
    </a>
  );
}

export function HeroSection2({
  onCollaborate,
  onExploreMarketplace,
}: HeroSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const desktopVideoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(!shouldReduceMotion);
  const [desktopVideoError, setDesktopVideoError] = useState(false);
  const [mobileVideoSrc, setMobileVideoSrc] = useState<string>(
    HERO_MEDIA_CONFIG.mobileVideoUrl
  );
  const [mobileVideoFailed, setMobileVideoFailed] = useState(false);

  const handleCollaborateClick = () => {
    if (onCollaborate) {
      onCollaborate();
      return;
    }
    const target = document.getElementById('contact');
    if (target) {
      target.scrollIntoView({
        behavior: shouldReduceMotion ? 'auto' : 'smooth',
      });
    }
  };

  const handleExploreClick = () => {
    if (onExploreMarketplace) {
      onExploreMarketplace();
      return;
    }
    const target = document.getElementById('marketplace');
    if (target) {
      target.scrollIntoView({
        behavior: shouldReduceMotion ? 'auto' : 'smooth',
      });
    }
  };

  const toggleDesktopPlayback = () => {
    const video = desktopVideoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const handleMobileVideoError = () => {
    if (mobileVideoSrc !== HERO_MEDIA_CONFIG.desktopVideoUrl) {
      setMobileVideoSrc(HERO_MEDIA_CONFIG.desktopVideoUrl);
      return;
    }

    setMobileVideoFailed(true);
  };

  return (
    <section
      id="top"
      aria-label="EmilyAgros Agricultural Marketplace Hero"
      className="relative bg-hero-bg text-white overflow-hidden"
    >
      {/* =====================================================================
          DESKTOP / LARGE SCREEN LAYOUT (lg+):
          Full-bleed background video with left-aligned editorial copy block
      ===================================================================== */}
      <div className="hidden lg:flex relative min-h-[680px] xl:min-h-[760px] items-center">
        {/* Background Video Layer */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          {!desktopVideoError ? (
            <video
              ref={desktopVideoRef}
              src={HERO_MEDIA_CONFIG.desktopVideoUrl}
              poster={HERO_MEDIA_CONFIG.fallbackImage}
              autoPlay={!shouldReduceMotion}
              loop
              muted
              playsInline
              preload="auto"
              onError={() => setDesktopVideoError(true)}
              aria-label={HERO_MEDIA_CONFIG.alt}
              className="h-full w-full object-cover object-center"
            />
          ) : (
            <img
              src={HERO_MEDIA_CONFIG.fallbackImage}
              alt={HERO_MEDIA_CONFIG.alt}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center"
            />
          )}

          {/* Measured left-to-right scrim ensuring >= 4.5:1 text contrast on the left
              while keeping the floating agricultural island animation clear on the right */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#09160E]/92 via-[#09160E]/72 via-50% to-[#09160E]/15"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#09160E]/65 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#09160E]/45 to-transparent"
          />
        </div>

        {/* Left-Hand Side Text Content */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-8 py-28 xl:py-32">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl xl:max-w-[620px] text-left space-y-6"
          >
            {/* Unboxed editorial regional trust kicker */}
            <p className="text-sm font-medium tracking-wide text-accent">
              Nigeria&apos;s Fastest-Growing Agro Marketplace
            </p>

            <h1 className="font-display text-[clamp(2.75rem,4.3vw,4.15rem)] font-bold tracking-tight text-white leading-[1.06] text-balance">
              Buy Smarter. Sell Better. Grow Together
            </h1>

            <p className="max-w-lg text-base xl:text-lg leading-relaxed text-white/85">
              EmilyAgros connects farmers, livestock owners, and agricultural
              suppliers in one mobile marketplace—discover products, negotiate
              directly, and grow your agribusiness.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <CollaborateButton onClick={handleCollaborateClick} />
              <ExploreButton onClick={handleExploreClick} />
            </div>
          </motion.div>
        </div>

        {/* Accessible video playback control */}
        {!desktopVideoError && (
          <button
            type="button"
            onClick={toggleDesktopPlayback}
            aria-label={isPlaying ? 'Pause background video' : 'Play background video'}
            className="hidden absolute bottom-6 right-8 z-20 inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#09160E]/70 px-3.5 py-2 text-xs font-medium text-white/90 backdrop-blur-sm transition-colors hover:bg-[#09160E]/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer whitespace-nowrap shrink-0"
          >
            {isPlaying ? (
              <>
                <Pause size={14} aria-hidden="true" />
                <span>Pause scene</span>
              </>
            ) : (
              <>
                <Play size={14} aria-hidden="true" />
                <span>Play scene</span>
              </>
            )}
          </button>
        )}
      </div>

      {/* =====================================================================
          MOBILE & TABLET STACKED LAYOUT (< lg):
          Video stacked cleanly on top, text content stacked below
      ===================================================================== */}
      <div className="lg:hidden flex flex-col">
        {/* Top Stacked Video */}
        <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] bg-hero-bg overflow-hidden">
          {!mobileVideoFailed ? (
            <video
              key={mobileVideoSrc}
              src={mobileVideoSrc}
              poster={HERO_MEDIA_CONFIG.fallbackImage}
              autoPlay={!shouldReduceMotion}
              loop
              muted
              playsInline
              preload="auto"
              onError={handleMobileVideoError}
              aria-label={HERO_MEDIA_CONFIG.alt}
              className="h-full w-full object-cover object-center"
            />
          ) : (
            <img
              src={HERO_MEDIA_CONFIG.fallbackImage}
              alt={HERO_MEDIA_CONFIG.alt}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center"
            />
          )}

          {/* Soft bottom gradient bridging the stacked video into the text surface */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#09160E] via-[#09160E]/45 to-transparent"
          />
        </div>

        {/* Below Stacked Text Block */}
        <div className="px-5 pt-4 pb-12 sm:px-8 sm:pt-6 sm:pb-14 bg-[#09160E] ">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto max-w-2xl text-left space-y-4 sm:space-y-5"
          >
            <p className="text-xs sm:text-sm font-medium tracking-wide text-accent">
              Nigeria&apos;s Fastest-Growing Agro Marketplace
            </p>

            <h1 className="font-display text-[clamp(2rem,7.2vw,2.85rem)] font-bold tracking-tight text-white leading-[1.08] text-balance">
              Buy Smarter. Sell Better. Grow Together
            </h1>

            <p className="text-sm sm:text-base leading-relaxed text-white/85">
              EmilyAgros connects farmers, livestock owners, and agricultural
              suppliers in one mobile marketplace—discover products, negotiate
              directly, and grow your agribusiness.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <CollaborateButton onClick={handleCollaborateClick} />
              <ExploreButton onClick={handleExploreClick} />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
