import { useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, Mail } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

interface WaitlistFormProps {
  inputId: string;
  submittedEmail: string | null;
  onJoinWaitlist: (email: string) => void;
  onReset: () => void;
  buttonLabel?: string;
}

export function WaitlistForm({
  inputId,
  submittedEmail,
  onJoinWaitlist,
  onReset,
  buttonLabel = 'Join Waitlist',
}: WaitlistFormProps) {
  const shouldReduceMotion = useReducedMotion();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    onJoinWaitlist(trimmed);
    setEmail('');
  };

  return (
    <AnimatePresence mode="wait">
      {submittedEmail ? (
        <motion.div
          key="waitlist-confirmed"
          role="status"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex flex-col sm:flex-row items-center gap-3 rounded-2xl bg-[#F7F8F6] border border-black/[0.06] px-6 py-4 text-left"
        >
          <CheckCircle2
            className="w-5 h-5 text-[#16A34A] shrink-0"
            aria-hidden="true"
          />
          <div className="text-[14px] text-[#525252] text-center sm:text-left">
            <span>Updates will be sent to </span>
            <span className="font-semibold text-[#292929]">
              {submittedEmail}
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              setError('');
              onReset();
            }}
            className="sm:ml-2 text-[13px] font-medium text-[#16A34A] hover:text-[#14532D] underline underline-offset-2 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A] rounded"
          >
            Use another email
          </button>
        </motion.div>
      ) : (
        <motion.form
          key="waitlist-form"
          onSubmit={handleSubmit}
          noValidate
          initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-lg mx-auto w-full"
        >
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 rounded-2xl sm:rounded-full bg-[#F7F8F6] border border-black/[0.08] p-2 sm:pl-5 focus-within:bg-white focus-within:border-[#16A34A] focus-within:ring-2 focus-within:ring-[#16A34A]/20 transition-all">
            <label htmlFor={inputId} className="sr-only">
              Email address
            </label>
            <div className="flex items-center gap-3 flex-1 min-w-0 px-2 sm:px-0 py-1.5 sm:py-0">
              <Mail
                className="w-4 h-4 text-[#858585] shrink-0"
                aria-hidden="true"
              />
              <input
                id={inputId}
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Enter your email address"
                autoComplete="email"
                aria-invalid={Boolean(error)}
                aria-describedby={error ? `${inputId}-error` : undefined}
                className="w-full bg-transparent text-[14.5px] text-[#292929] placeholder:text-[#858585] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#1C1C1C] hover:bg-[#292929] text-white pl-5 pr-1.5 py-1.5 text-[13.5px] font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A] focus-visible:ring-offset-2"
            >
              <span>{buttonLabel}</span>
              <span className="w-8 h-8 rounded-full bg-[#16A34A] text-white inline-flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </button>
          </div>

          {error && (
            <p
              id={`${inputId}-error`}
              role="alert"
              className="mt-2.5 text-[13px] text-red-600"
            >
              {error}
            </p>
          )}
        </motion.form>
      )}
    </AnimatePresence>
  );
}
