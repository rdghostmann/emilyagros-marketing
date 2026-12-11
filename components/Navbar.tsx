
"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { NAV_LINKS } from "../data/marketplaceData";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const shouldReduceMotion = useReducedMotion();

  // Track scroll position
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 18);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Close mobile menu when scrolling
  useEffect(() => {
    if (isScrolled) {
      setMobileMenuOpen(false);
    }
  }, [isScrolled]);

  // Close menu on Escape
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [mobileMenuOpen]);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  // Dynamic navigation colors
  const navLinkStyles = isScrolled
    ? "text-muted-foreground hover:text-primary"
    : "text-white/90 hover:text-white";

  return (
    <>
      {/* SINGLE NAVBAR */}
      <header
        className={`
          sticky top-0 z-50 w-full
          border-b
          transition-all duration-300 ease-in-out
          ${
            isScrolled
              ? "bg-background/95 backdrop-blur-xl border-border shadow-[0_4px_20px_rgba(20,40,25,0.06)]"
              : "bg-transparent border-transparent"
          }
        `}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 md:h-[76px] items-center justify-between gap-5">

            {/* BRAND */}
            <Link
              href="/"
              onClick={handleLinkClick}
              aria-label="EmilyAgros homepage"
              className="flex shrink-0 items-center gap-2"
            >
              <Image
                src="/logo.png"
                alt="EmilyAgros logo"
                width={56}
                height={56}
                priority
                className="h-12 w-12 md:h-14 md:w-14 object-contain"
              />

              <span
                className={`
                  text-xl md:text-2xl font-bold tracking-tight
                  transition-colors duration-300
                  ${
                    isScrolled
                      ? "text-primary"
                      : "text-white"
                  }
                `}
              >
                EmilyAgros
              </span>
            </Link>

            {/* DESKTOP NAVIGATION */}
            <nav
              aria-label="Primary navigation"
              className="hidden md:flex items-center gap-6 lg:gap-8"
            >
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`
                    group relative py-2
                    whitespace-nowrap text-sm font-medium
                    transition-colors duration-200
                    ${navLinkStyles}
                    focus-visible:outline-2
                    focus-visible:outline-offset-4
                    focus-visible:outline-primary
                    rounded-sm
                  `}
                >
                  {item.label}

                  {/* Hover underline */}
                  <span
                    className="
                      absolute bottom-0 left-0
                      h-0.5 w-0 rounded-full
                      bg-primary
                      transition-all duration-300
                      group-hover:w-full
                    "
                  />
                </Link>
              ))}
            </nav>

            {/* ACTIONS */}
            <div className="flex shrink-0 items-center gap-3">

              {/* Desktop Download Button */}
              <Link
                href="#download"
                className="
                  hidden sm:inline-flex
                  min-h-10 items-center justify-center
                  rounded-lg bg-primary
                  px-5 py-2
                  text-sm font-semibold
                  text-primary-foreground
                  transition-all duration-200
                  hover:bg-primary/90
                  hover:-translate-y-0.5
                  focus-visible:outline-2
                  focus-visible:outline-offset-2
                  focus-visible:outline-primary
                "
              >
                Download App
              </Link>

              {/* Mobile Menu Button */}
              <button
                type="button"
                onClick={() =>
                  setMobileMenuOpen((prev) => !prev)
                }
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-navigation-drawer"
                aria-label={
                  mobileMenuOpen
                    ? "Close navigation menu"
                    : "Open navigation menu"
                }
                className={`
                  md:hidden inline-flex h-11 w-11
                  items-center justify-center
                  rounded-lg border
                  transition-colors duration-200
                  focus-visible:outline-2
                  focus-visible:outline-offset-2
                  focus-visible:outline-primary
                  ${
                    isScrolled
                      ? "border-border bg-card text-foreground hover:bg-muted"
                      : "border-white/30 bg-white/10 text-white hover:bg-white/20"
                  }
                `}
              >
                {mobileMenuOpen ? (
                  <X className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Menu className="h-5 w-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* MOBILE DRAWER - PART OF THE SAME NAVBAR */}
        <AnimatePresence initial={false}>
          {mobileMenuOpen && (
            <motion.div
              id="mobile-navigation-drawer"
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, height: 0, y: -8 }
              }
              animate={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 1, height: "auto", y: 0 }
              }
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, height: 0, y: -8 }
              }
              transition={{
                duration: shouldReduceMotion ? 0 : 0.2,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="
                md:hidden overflow-hidden
                border-t border-border
                bg-background/95 backdrop-blur-xl
                shadow-lg
              "
            >
              <nav
                aria-label="Mobile navigation"
                className="flex flex-col gap-1 px-4 pb-5 pt-3"
              >
                {NAV_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={handleLinkClick}
                    className="
                      flex min-h-12 items-center
                      rounded-lg px-4 py-3
                      text-base font-medium
                      text-foreground
                      transition-colors duration-200
                      hover:bg-primary/5
                      hover:text-primary
                    "
                  >
                    {item.label}
                  </Link>
                ))}

                {/* Mobile Download Button */}
                <div className="pt-3">
                  <Link
                    href="#download"
                    onClick={handleLinkClick}
                    className="
                      flex min-h-12 w-full
                      items-center justify-center
                      rounded-lg bg-primary
                      px-5 py-3
                      text-base font-semibold
                      text-primary-foreground
                      transition-colors duration-200
                      hover:bg-primary/90
                    "
                  >
                    Download App
                  </Link>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
