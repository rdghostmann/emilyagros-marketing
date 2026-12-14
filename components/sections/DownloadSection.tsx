import { useState } from 'react';
import { Info, X } from 'lucide-react';
import { motion, useReducedMotion } from "framer-motion";
import { AppScreenView } from '../AppScreenViews';
import { PhoneMockup } from '../PhoneMockup';
import { SectionHeading } from '../SectionHeading';
import { StoreDownloadButtons } from '../StoreDownloadButtons';
import Image from 'next/image';

interface DownloadSectionProps {
  onSelectStore?: (store: 'google-play' | 'app-store') => void;
}

export function DownloadSection({ onSelectStore }: DownloadSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const [storeNotice, setStoreNotice] = useState<'google-play' | 'app-store' | null>(
    null
  );

  const handleSelectStore = (store: 'google-play' | 'app-store') => {
    setStoreNotice(store);
    onSelectStore?.(store);
  };

  const storeLabel = storeNotice === 'google-play' ? 'Google Play' : 'App Store';

  return (
    <section
      id="download"
      className="bg-white py-20 lg:py-28 border-t border-black/[0.06]"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="rounded-2xl bg-[#F7F8F6] border border-black/[0.06] px-7 py-12 sm:px-12 sm:py-16 lg:px-16 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Mobile App"
                title="Your Marketplace. Always Within Reach."
                description="Take EmilyAgros wherever agriculture takes you. Explore products, connect with sellers, and manage your agricultural marketplace activities from your smartphone."
              />

              <div className="mt-8">
                <StoreDownloadButtons
                  variant="light"
                  onSelectStore={handleSelectStore}
                />
              </div>

              {storeNotice && (
                <div
                  role="status"
                  className="mt-4 flex items-start justify-between gap-3 rounded-xl border border-border bg-white p-3.5 text-xs sm:text-sm text-foreground max-w-md shadow-xs"
                >
                  <div className="flex items-start gap-2.5">
                    <Info
                      className="h-4 w-4 text-primary shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <p>
                      {storeLabel} link is configured in{' '}
                      <code className="font-mono text-xs">STORE_CONFIG</code>. Replace the placeholder URL with your live EmilyAgros {storeLabel} listing before launch.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStoreNotice(null)}
                    aria-label="Dismiss store link notice"
                    className="text-muted-foreground hover:text-foreground shrink-0"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              )}

              <p className="mt-5 text-[13px] text-muted-foreground">
                Available for Android and iOS devices · Synced with your EmilyAgros account
              </p>
            </div>

            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className=""
              >
                <Image
                  src="/assets/images/82b4af1b-1eb9-404e-8ea1-2cadba22b860.png"
                  alt="EmilyAgros mobile app preview"
                  width={1254}
                  height={1254}
                  className="w-full h-auto rounded-2xl shadow-lg"
                  priority
                  />
                {/* <PhoneMockup
                  className="w-full"
                  screenClassName="bg-white h-[500px]"
                  label="EmilyAgros mobile home feed preview"
                >
                  <AppScreenView screenId="home" />
                </PhoneMockup> */}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
