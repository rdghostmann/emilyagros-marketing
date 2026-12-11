import { SectionHeading } from '../SectionHeading';
import { WaitlistForm } from '../WaitlistForm';

interface WaitlistSectionProps {
  submittedEmail: string | null;
  onJoinWaitlist: (email: string) => void;
  onResetWaitlist: () => void;
}

export function WaitlistSection({
  submittedEmail,
  onJoinWaitlist,
  onResetWaitlist,
}: WaitlistSectionProps) {
  return (
    <section
      id="waitlist"
      className="bg-white py-16 lg:py-24 border-t border-black/[0.06]"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl mx-auto text-center">
          <SectionHeading
            align="center"
            eyebrow="Project Waitlist"
            title="Get News and Updates on EmilyAgros."
            description="Enter your email address to receive launch updates, marketplace news, and early-access notices."
          />

          <div className="mt-8">
            <WaitlistForm
              inputId="waitlist-email"
              submittedEmail={submittedEmail}
              onJoinWaitlist={onJoinWaitlist}
              onReset={onResetWaitlist}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
