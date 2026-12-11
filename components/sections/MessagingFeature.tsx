import { useEffect, useState, type FormEvent } from 'react';
import { ChevronLeft, Send } from 'lucide-react';
import {
  SAMPLE_CHAT_THREADS,
  type SampleChatThread,
  type SampleListing,
} from '../../data/marketplaceData';
import { PhoneMockup } from '../PhoneMockup';
import { SectionHeading } from '../SectionHeading';

interface MessagingFeatureProps {
  focusedListing?: SampleListing | null;
}

export function MessagingFeature({ focusedListing }: MessagingFeatureProps) {
  const [thread, setThread] = useState<SampleChatThread>(SAMPLE_CHAT_THREADS[0]);
  const [draft, setDraft] = useState('');

  useEffect(() => {
    if (!focusedListing) return;
    setThread({
      id: `thread-${focusedListing.id}`,
      sellerName: focusedListing.seller.name,
      sellerLocation: focusedListing.location,
      listingTitle: focusedListing.title,
      listingPrice: focusedListing.price,
      messages: [
        {
          id: `msg-${focusedListing.id}-1`,
          sender: 'buyer',
          text: `Hi ${focusedListing.seller.name}, I saw your ${focusedListing.title} listing. Is it still available for enquiry?`,
          time: '10:02',
        },
        {
          id: `msg-${focusedListing.id}-2`,
          sender: 'seller',
          text: `Hello! Yes, ${focusedListing.title} is available at ${focusedListing.location}. Let me know your preferred quantity and pickup schedule.`,
          time: '10:04',
        },
      ],
    });
  }, [focusedListing]);

  const handleSendSample = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;

    setThread((prev) => ({
      ...prev,
      messages: [
        ...prev.messages,
        {
          id: `msg-${Date.now()}`,
          sender: 'buyer',
          text: trimmed,
          time: 'Just now',
        },
      ],
    }));
    setDraft('');
  };

  return (
    <section
      id="messaging"
      className="bg-[#F7F8F6] py-20 lg:py-28 border-t border-black/[0.06]"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Clean Messaging Mock Screen inside iPhone */}
          <div className="lg:col-span-6 flex flex-col items-center order-2 lg:order-1">
            <PhoneMockup
              className="w-[300px] sm:w-[320px]"
              screenClassName="bg-[#F7F8F6] h-[540px]"
              label="EmilyAgros direct messaging mobile screen"
            >
              <div className="flex flex-col h-full">
                {/* Chat Header */}
                <div className="bg-white px-4 py-3 border-b border-black/[0.06] flex items-center gap-2.5 shrink-0">
                  <ChevronLeft
                    className="w-4 h-4 text-[#525252]"
                    aria-hidden="true"
                  />
                  <div className="w-8 h-8 rounded-full bg-[#14532D] text-white text-[11px] font-semibold flex items-center justify-center shrink-0">
                    {thread.sellerName
                      .split(' ')
                      .slice(0, 2)
                      .map((w) => w[0])
                      .join('')}
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-[12px] font-semibold text-[#292929] truncate">
                      {thread.sellerName}
                    </p>
                    <p className="text-[10px] text-[#858585] truncate">
                      {thread.sellerLocation}
                    </p>
                  </div>
                </div>

                {/* Linked Listing Summary Strip */}
                <div className="bg-white/90 px-4 py-2 border-b border-black/[0.05] flex items-center justify-between gap-2 text-[10.5px] shrink-0">
                  <span className="font-medium text-[#292929] truncate">
                    {thread.listingTitle}
                  </span>
                  <span className="font-semibold text-[#16A34A] tabular-nums shrink-0">
                    {thread.listingPrice}
                  </span>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-3.5 space-y-2.5">
                  {thread.messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`max-w-[84%] rounded-2xl px-3.5 py-2.5 text-[11px] leading-relaxed ${
                        msg.sender === 'buyer'
                          ? 'ml-auto rounded-br-sm bg-[#16A34A] text-white'
                          : 'mr-auto rounded-bl-sm bg-white border border-black/[0.06] text-[#292929]'
                      }`}
                    >
                      <p>{msg.text}</p>
                      <span
                        className={`block text-[9px] mt-1 tabular-nums ${
                          msg.sender === 'buyer'
                            ? 'text-white/75 text-right'
                            : 'text-[#858585]'
                        }`}
                      >
                        {msg.time}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Interactive Reply Box */}
                <form
                  onSubmit={handleSendSample}
                  className="bg-white px-3 py-2.5 border-t border-black/[0.06] flex items-center gap-2 shrink-0"
                >
                  <input
                    type="text"
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder="Try typing a sample enquiry..."
                    aria-label="Try typing a sample message to seller"
                    className="flex-1 rounded-full bg-[#F7F8F6] px-3.5 py-2 text-[11px] text-[#292929] placeholder:text-[#858585] focus:outline-none focus:ring-1 focus:ring-[#16A34A]"
                    disabled
                  />
                  <button
                    type="submit"
                    aria-label="Send sample message"
                    className="w-8 h-8 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </form>
              </div>
            </PhoneMockup>
          </div>

          {/* Right: Messaging Explanation & Capabilities */}
          <div className="lg:col-span-6 order-1 lg:order-2">
            <SectionHeading
              eyebrow="Direct Messaging"
              title="Connect Directly. Trade Confidently."
              description="Clear communication sits at the heart of agricultural trade. Message sellers straight from any listing to discuss stock details, negotiate bulk rates, and coordinate pickup or delivery."
            />

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8 border-t border-black/[0.06]">
              <div>
                <h3 className="font-display text-[16px] font-semibold text-[#292929]">
                  Direct Product Enquiries
                </h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-[#737373]">
                  Start conversations linked directly to a listing so both buyer and
                  seller see item specs, units, and location context immediately.
                </p>
              </div>

              <div>
                <h3 className="font-display text-[16px] font-semibold text-[#292929]">
                  Seller Profiles
                </h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-[#737373]">
                  Review farm locations, primary product focus, and active listings in
                  one transparent seller overview.
                </p>
              </div>

              <div>
                <h3 className="font-display text-[16px] font-semibold text-[#292929]">
                  Flexible Negotiation
                </h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-[#737373]">
                  Discuss lot sizes, seasonal harvest timing, and wholesale pricing
                  directly without middleman delays.
                </p>
              </div>

              <div>
                <h3 className="font-display text-[16px] font-semibold text-[#292929]">
                  Pickup &amp; Dispatch Coordination
                </h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-[#737373]">
                  Align trailer loading schedules, cold-chain drop-offs, and inspection
                  appointments in one conversation thread.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
