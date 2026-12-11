import type { ReactNode } from 'react';

interface PhoneMockupProps {
  children: ReactNode;
  className?: string;
  screenClassName?: string;
  size?: 'sm' | 'md' | 'lg';
  label?: string;
}

export function PhoneMockup({
  children,
  className = '',
  screenClassName = '',
  size = 'md',
  label = 'EmilyAgros mobile app preview',
}: PhoneMockupProps) {
  const sizeStyles = {
    sm: 'w-[240px] h-[495px] rounded-[2.4rem] p-[8px]',
    md: 'w-[272px] sm:w-[292px] h-[560px] sm:h-[600px] rounded-[2.75rem] p-[9px]',
    lg: 'w-[280px] sm:w-[308px] h-[575px] sm:h-[632px] rounded-[2.9rem] p-[10px]',
  }[size];

  const hasCustomHeight = Boolean(screenClassName);

  return (
    <div
      role="region"
      aria-label={label}
      className={`relative select-none bg-[#171d18] shadow-[0_24px_60px_-15px_rgba(20,38,24,0.38)] ring-1 ring-white/15 ${
        hasCustomHeight ? 'rounded-[2.75rem] p-[9px]' : sizeStyles
      } ${className}`}
    >
      {/* Side hardware buttons */}
      <span
        aria-hidden="true"
        className="absolute -left-[3px] top-24 h-8 w-[3px] rounded-l bg-[#2d382f]"
      />
      <span
        aria-hidden="true"
        className="absolute -left-[3px] top-36 h-12 w-[3px] rounded-l bg-[#2d382f]"
      />
      <span
        aria-hidden="true"
        className="absolute -right-[3px] top-28 h-14 w-[3px] rounded-r bg-[#2d382f]"
      />

      {/* Inner display screen */}
      <div
        className={`relative w-full overflow-hidden rounded-[2.2rem] bg-[#fafbf8] text-foreground flex flex-col ${
          screenClassName || 'h-full'
        }`}
      >
        {/* Status bar + Dynamic Island */}
        <div className="relative flex items-center justify-between px-5 pt-2.5 pb-1.5 text-[10px] font-semibold text-foreground/80 shrink-0 bg-[#fafbf8]">
          <span className="tabular-nums">9:41</span>
          <div
            aria-hidden="true"
            className="h-[18px] w-[74px] rounded-full bg-[#131714] flex items-center justify-end pr-2"
          >
            <span className="h-2 w-2 rounded-full bg-[#243428] ring-1 ring-white/10" />
          </div>
          <div className="flex items-center gap-1" aria-hidden="true">
            <span className="inline-block h-2 w-3 rounded-[2px] border border-foreground/50 relative">
              <span className="absolute inset-[1.5px] bg-primary rounded-[1px]" />
            </span>
          </div>
        </div>

        {/* Screen viewport */}
        <div className="flex-1 overflow-hidden flex flex-col">{children}</div>

        {/* Home indicator bar */}
        <div className="py-1.5 flex justify-center bg-[#fafbf8] shrink-0">
          <span
            aria-hidden="true"
            className="h-1 w-24 rounded-full bg-foreground/20"
          />
        </div>
      </div>
    </div>
  );
}
