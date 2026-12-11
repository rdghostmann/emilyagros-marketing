// HomePage.tsx
"use client"
import { useEffect, useRef, useState } from 'react';
// import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/sections/HeroSection';
import { ImpactSection } from '@/components/sections/ImpactSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { MarketplaceCategories } from '@/components/sections/MarketplaceCategories';
import {
    FeaturedListings,
    type ListingFilter,
} from '@/components/sections/FeaturedListings';
import { FeaturesSection } from '@/components/sections/FeaturesSection';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { AppShowcase } from '@/components/sections/AppShowcase';
import { MessagingFeature } from '@/components/sections/MessagingFeature';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { DownloadSection } from '@/components/sections/DownloadSection';
import { WaitlistSection } from '@/components/sections/WaitlistSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { SampleListing } from '@/data/marketplaceData';
import { MotionConfig } from 'framer-motion';
import Link from 'next/link';
import { WaitlistModal } from '@/components/WaitlistModal';

const WAITLIST_DISMISSED_KEY = 'emilyagros_waitlist_popup_shown';

export default function App() {
    const [listingFilter, setListingFilter] = useState<ListingFilter>('all');
    const [focusedChatListing, setFocusedChatListing] =
        useState<SampleListing | null>(null);
    const [waitlistEmail, setWaitlistEmail] = useState<string | null>(null);
    const [waitlistModalOpen, setWaitlistModalOpen] = useState(false);
    const hasTriggeredPopupRef = useRef(false);

    useEffect(() => {
        try {
            if (sessionStorage.getItem(WAITLIST_DISMISSED_KEY) === 'true') {
                hasTriggeredPopupRef.current = true;
            }
        } catch {
            // Ignore storage access errors in restricted contexts
        }

        const handleScroll = () => {
            if (hasTriggeredPopupRef.current || waitlistEmail) return;
            const scrollableHeight =
                document.documentElement.scrollHeight - window.innerHeight;
            if (scrollableHeight <= 0) return;

            if (window.scrollY >= scrollableHeight * 0.5) {
                hasTriggeredPopupRef.current = true;
                setWaitlistModalOpen(true);
                try {
                    sessionStorage.setItem(WAITLIST_DISMISSED_KEY, 'true');
                } catch {
                    // Ignore storage access errors
                }
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [waitlistEmail]);

    const handleJoinWaitlist = (email: string) => {
        setWaitlistEmail(email);
        hasTriggeredPopupRef.current = true;
    };

    const handleCloseWaitlistModal = () => {
        setWaitlistModalOpen(false);
        hasTriggeredPopupRef.current = true;
    };

    const handleMessageSeller = (listing: SampleListing) => {
        setFocusedChatListing(listing);
        const messagingEl = document.getElementById('messaging');
        if (messagingEl) {
            messagingEl.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <MotionConfig reducedMotion="user">
            <div className="min-h-screen bg-background text-foreground flex flex-col">
                <Link
                    href="#main-content"
                    className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground"
                >
                    Skip to main content
                </Link>

                {/* <Navbar /> */}

                <main id="main-content" className="flex-1">
                    <HeroSection />
                    <ImpactSection />
                    <AboutSection onSelectCategory={setListingFilter} />
                    <MarketplaceCategories onSelectCategory={setListingFilter} />
                    <FeaturedListings
                        activeFilter={listingFilter}
                        onFilterChange={setListingFilter}
                        onMessageSeller={handleMessageSeller}
                    />
                    <FeaturesSection />
                    <HowItWorks />
                    <AppShowcase />
                    <MessagingFeature focusedListing={focusedChatListing} />
                    <TestimonialsSection />
                    <DownloadSection
                        onSelectStore={() => {
                            /* Store feedback notice is displayed inline inside DownloadSection */
                        }}
                    />
                    <WaitlistSection
                        submittedEmail={waitlistEmail}
                        onJoinWaitlist={handleJoinWaitlist}
                        onResetWaitlist={() => setWaitlistEmail(null)}
                    />
                    <ContactSection />
                </main>

                {/* <Footer /> */}

                <WaitlistModal
                    isOpen={waitlistModalOpen}
                    onClose={handleCloseWaitlistModal}
                    submittedEmail={waitlistEmail}
                    onJoinWaitlist={handleJoinWaitlist}
                    onResetWaitlist={() => setWaitlistEmail(null)}
                />
            </div>
        </MotionConfig>
    );
}


