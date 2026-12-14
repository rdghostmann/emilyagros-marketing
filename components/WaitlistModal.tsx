import { useEffect } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { SectionHeading } from './SectionHeading';
import { WaitlistForm } from './WaitlistForm';

interface WaitlistModalProps {
  isOpen: boolean;
  onClose: () => void;
  submittedEmail: string | null;
  onJoinWaitlist: (email: string) => void;
  onResetWaitlist: () => void;
}

export function WaitlistModal({
  isOpen,
  onClose,
  submittedEmail,
  onJoinWaitlist,
  onResetWaitlist,
}: WaitlistModalProps) {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="waitlist-modal-heading"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs"
          onClick={onClose}
        >
          <motion.div
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0, scale: 0.96, y: 12 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.96, y: 12 }
            }
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl rounded-2xl border border-black/[0.08] bg-white px-6 py-10 sm:px-10 sm:py-12 shadow-2xl text-center"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close waitlist popup"
              className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/[0.08] bg-[#F7F8F6] text-[#525252] hover:text-[#292929] hover:bg-black/5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div id="waitlist-modal-heading">
              <SectionHeading
                align="center"
                eyebrow="EmilyAgros Waitlist"
                title="Get News and Updates on EmilyAgros."
                description="Enter your email address to receive launch updates, marketplace news, and early-access notices."
              />
            </div>

            <div className="mt-8">
              <WaitlistForm
                inputId="waitlist-modal-email"
                submittedEmail={submittedEmail}
                onJoinWaitlist={onJoinWaitlist}
                onReset={onResetWaitlist}
              />
            </div>

            {!submittedEmail && (
              <button
                type="button"
                onClick={onClose}
                className="hidden mt-5 text-[13px] font-medium text-[#858585] hover:text-[#292929] transition-colors cursor-pointer"
              >
                No thanks, continue browsing
              </button>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
