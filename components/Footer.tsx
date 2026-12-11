"use client";
import { useState } from 'react';
import {
  ChevronRight,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  Sprout,
  X,
} from 'lucide-react';
import { CONTACT_INFO } from '../data/marketplaceData';

export type PolicyDocType =
  | 'privacy'
  | 'terms'
  | 'seller-guide'
  | 'buyer-guide';

const POLICY_CONTENT: Record<
  PolicyDocType,
  { title: string; body: string }
> = {
  'buyer-guide': {
    title: 'Buyer Guide',
    body: 'Browse listings across eight dedicated agricultural categories, review seller profiles and customer feedback, and use direct in-app messaging to confirm stock quality, quantities, and pickup schedules before finalizing transactions.',
  },
  'seller-guide': {
    title: 'Seller Guidelines',
    body: 'Publish clear photographs, accurate unit pricing, honest herd or harvest descriptions, and pickup locations. Respond promptly to buyer enquiries and keep your marketplace profile and wallet activity up to date.',
  },
  privacy: {
    title: 'Privacy Policy',
    body: 'This placeholder Privacy Policy summary outlines how EmilyAgros handles account profiles, agricultural product listings, seller-buyer messages, and marketplace wallet records. Replace this notice with your reviewed legal privacy policy before production launch.',
  },
  terms: {
    title: 'Terms of Service',
    body: 'This placeholder Terms of Service summary describes marketplace listing standards, direct buyer-seller negotiations, and account responsibilities on EmilyAgros. Replace this notice with your reviewed legal terms before production launch.',
  },
};

export function Footer() {
  const [activeDoc, setActiveDoc] = useState<PolicyDocType | null>(null);
  const currentYear = new Date().getFullYear();

  const scrollTo = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-white border-t border-black/[0.06] py-14">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-black/[0.06]">
          <div className="lg:col-span-4">
            <a
              href="#top"
              className="inline-flex items-center gap-2.5 font-display text-xl font-bold tracking-tight text-[#292929]"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#16A34A] text-white">
                <Sprout className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>EmilyAgros</span>
            </a>
            <p className="mt-4 text-[13.5px] leading-relaxed text-[#737373] max-w-xs">
              Connecting buyers and sellers across livestock, animal feeds,
              veterinary medicines, fresh produce, and agricultural supplies.
            </p>
            <p className="mt-3 text-[12.5px] text-[#858585]">
              {CONTACT_INFO.address} · {CONTACT_INFO.hours}
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-[13px] font-semibold text-[#292929] mb-3.5">
              Marketplace
            </h3>
            <ul className="space-y-2.5 text-[13.5px] text-[#737373]">
              {[
                { label: 'Categories', target: '#categories' },
                { label: 'Featured Listings', target: '#marketplace' },
                { label: 'Mobile App', target: '#features' },
                { label: 'Direct Messaging', target: '#messaging' },
              ].map((item) => (
                <li key={item.target}>
                  <button
                    type="button"
                    onClick={() => scrollTo(item.target)}
                    className="group inline-flex items-center gap-1.5 hover:text-[#292929] transition-colors cursor-pointer"
                  >
                    <ChevronRight
                      className="h-3.5 w-3.5 text-[#16A34A] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-rotate-12 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-[13px] font-semibold text-[#292929] mb-3.5">
              Useful Links
            </h3>
            <ul className="space-y-2.5 text-[13.5px] text-[#737373]">
              {(
                [
                  { label: 'Buyer Guide', doc: 'buyer-guide' },
                  { label: 'Seller Guidelines', doc: 'seller-guide' },
                  { label: 'Privacy Policy', doc: 'privacy' },
                  { label: 'Terms of Service', doc: 'terms' },
                ] as const
              ).map((item) => (
                <li key={item.doc}>
                  <button
                    type="button"
                    onClick={() => setActiveDoc(item.doc)}
                    className="group inline-flex items-center gap-1.5 hover:text-[#292929] transition-colors cursor-pointer"
                  >
                    <ChevronRight
                      className="h-3.5 w-3.5 text-[#16A34A] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-rotate-12 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-[13px] font-semibold text-[#292929] mb-3.5">
              Connect
            </h3>
            <ul className="space-y-2.5 text-[13.5px] text-[#737373]">
              {CONTACT_INFO.emails.map((email) => (
                <li key={email}>
                  <a
                    href={`mailto:${email}`}
                    className="inline-flex items-center gap-2 hover:text-[#292929] transition-colors"
                  >
                    <Mail
                      className="h-3.5 w-3.5 text-[#16A34A] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{email}</span>
                  </a>
                </li>
              ))}
              {CONTACT_INFO.phones.map((phone) => (
                <li key={phone}>
                  <a
                    href={`tel:${phone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-2 font-mono tabular-nums hover:text-[#292929] transition-colors"
                  >
                    <Phone
                      className="h-3.5 w-3.5 text-[#16A34A] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{phone}</span>
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('#download')}
                  className="group inline-flex items-center gap-1.5 hover:text-[#292929] transition-colors cursor-pointer"
                >
                  <ChevronRight
                    className="h-3.5 w-3.5 text-[#16A34A] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-rotate-12 shrink-0"
                    aria-hidden="true"
                  />
                  <span>Download iOS &amp; Android</span>
                </button>
              </li>

              {/* Social Icons */}
              <li className="pt-2 flex items-center gap-2.5">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('#contact');
                  }}
                  aria-label="EmilyAgros on Instagram"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/[0.08] bg-[#F7F8F6] text-[#525252] hover:bg-[#16A34A] hover:border-[#16A34A] hover:text-white transition-colors"
                >
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('#contact');
                  }}
                  aria-label="EmilyAgros on LinkedIn"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/[0.08] bg-[#F7F8F6] text-[#525252] hover:bg-[#16A34A] hover:border-[#16A34A] hover:text-white transition-colors"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('#contact');
                  }}
                  aria-label="EmilyAgros on X"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/[0.08] bg-[#F7F8F6] text-[#525252] hover:bg-[#16A34A] hover:border-[#16A34A] hover:text-white transition-colors"
                >
                  <svg
                    className="h-3.5 w-3.5"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12.5px] text-[#858585]">
          <p>© {currentYear} EmilyAgros. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setActiveDoc('privacy')}
              className="hover:text-[#292929] transition-colors cursor-pointer"
            >
              Privacy
            </button>
            <button
              type="button"
              onClick={() => setActiveDoc('terms')}
              className="hover:text-[#292929] transition-colors cursor-pointer"
            >
              Terms
            </button>
          </div>
        </div>
      </div>

      {/* Policy & Guide Modal */}
      {activeDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="policy-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs"
          onClick={() => setActiveDoc(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl border border-black/[0.08] bg-white p-6 sm:p-8 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between gap-4">
              <h3
                id="policy-modal-title"
                className="font-display text-xl font-bold text-[#292929]"
              >
                {POLICY_CONTENT[activeDoc].title}
              </h3>
              <button
                type="button"
                onClick={() => setActiveDoc(null)}
                aria-label="Close modal"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-black/[0.08] hover:bg-[#F7F8F6] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4 text-[#525252]" aria-hidden="true" />
              </button>
            </div>
            <p className="text-sm leading-relaxed text-[#525252]">
              {POLICY_CONTENT[activeDoc].body}
            </p>
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveDoc(null)}
                className="rounded-full bg-[#16A34A] hover:bg-[#15803D] px-5 py-2 text-sm font-medium text-white transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
