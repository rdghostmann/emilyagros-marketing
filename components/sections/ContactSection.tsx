import { useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { SectionHeading } from '../SectionHeading';
import { CONTACT_INFO } from '@/data/marketplaceData';
import Link from 'next/link';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Buyer Support');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!emailValid) {
      setError('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 10) {
      setError('Please enter a short message (at least 10 characters).');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="bg-[#F7F8F6] py-20 lg:py-24 border-t border-black/[0.06]"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Contact EmilyAgros"
              title="Questions About Listing or Buying?"
              description="Reach our marketplace team for seller onboarding guidance, category inquiries, or general platform support."
            />

            <div className="mt-8 space-y-5 text-[14px] text-[#525252]">
              <div className="flex items-start gap-3">
                <Mail
                  className="w-4 h-4 text-[#16A34A] shrink-0 mt-1"
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <p className="text-[12px] font-semibold text-[#292929]">
                    Email Us
                  </p>
                  {CONTACT_INFO.emails.map((addr) => (
                    <Link
                      key={addr}
                      href={`mailto:${addr}`}
                      className="block hover:text-[#292929] transition-colors"
                    >
                      {addr}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone
                  className="w-4 h-4 text-[#16A34A] shrink-0 mt-1"
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <p className="text-[12px] font-semibold text-[#292929]">
                    Call Us
                  </p>
                  {CONTACT_INFO.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\s+/g, '')}`}
                      className="block font-mono tabular-nums hover:text-[#292929] transition-colors"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin
                  className="w-4 h-4 text-[#16A34A] shrink-0 mt-1"
                  aria-hidden="true"
                />
                <div className="space-y-0.5">
                  <p className="text-[12px] font-semibold text-[#292929]">
                    Visit Us
                  </p>
                  <p>{CONTACT_INFO.address}</p>
                  <p className="text-[13px] text-[#737373]">
                    {CONTACT_INFO.hours}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl border border-black/[0.06] p-6 sm:p-8">
              {submitted ? (
                <div role="status" className="py-8 text-center">
                  <CheckCircle2
                    className="w-10 h-10 text-[#16A34A] mx-auto mb-3"
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-[20px] font-semibold text-[#292929]">
                    Message Received
                  </h3>
                  <p className="mt-2 text-[14.5px] text-[#737373] max-w-md mx-auto">
                    Thank you, {name}. Your {topic.toLowerCase()} note has been
                    recorded for preview. Connect a backend mail service to
                    deliver inquiries to {CONTACT_INFO.emails[0]}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="mt-6 px-4 py-2 rounded-lg bg-[#F7F8F6] text-[13px] font-medium text-[#292929] hover:bg-black/5 transition-colors cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[13px] font-medium text-[#292929] mb-1.5"
                      >
                        Full name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F8F6] border border-black/[0.08] text-[14px] text-[#292929] placeholder:text-[#858585] focus:outline-none focus:ring-2 focus:ring-[#16A34A]/30 focus:border-[#16A34A]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[13px] font-medium text-[#292929] mb-1.5"
                      >
                        Email address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@farm.com"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F8F6] border border-black/[0.08] text-[14px] text-[#292929] placeholder:text-[#858585] focus:outline-none focus:ring-2 focus:ring-[#16A34A]/30 focus:border-[#16A34A]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-[13px] font-medium text-[#292929] mb-1.5"
                    >
                      Topic
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F8F6] border border-black/[0.08] text-[14px] text-[#292929] focus:outline-none focus:ring-2 focus:ring-[#16A34A]/30 focus:border-[#16A34A]"
                    >
                      <option value="Buyer Support">Buyer Support</option>
                      <option value="Seller Onboarding">Seller Onboarding</option>
                      <option value="Marketplace Categories">
                        Marketplace Categories
                      </option>
                      <option value="General Inquiry">General Inquiry</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[13px] font-medium text-[#292929] mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us what products or livestock you are looking to buy or list..."
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F8F6] border border-black/[0.08] text-[14px] text-[#292929] placeholder:text-[#858585] focus:outline-none focus:ring-2 focus:ring-[#16A34A]/30 focus:border-[#16A34A] resize-y"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-[13px] text-red-600">
                      {error}
                    </p>
                  )}

                  <div className="pt-1 flex justify-end">
                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white text-[13.5px] font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A] focus-visible:ring-offset-2 min-h-[42px]"
                    >
                      Send Message
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
