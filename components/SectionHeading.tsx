interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  inverted?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  inverted = false,
}: SectionHeadingProps) {
  const alignmentClasses =
    align === 'center' ? 'text-center mx-auto max-w-2xl' : 'text-left max-w-2xl';

  return (
    <div className={alignmentClasses}>
      <p
        className={`text-xs font-semibold tracking-wider mb-3 ${
          inverted ? 'text-secondary' : 'text-primary'
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`font-display text-3xl sm:text-4xl font-bold tracking-tight text-balance leading-[1.15] ${
          inverted ? 'text-white' : 'text-foreground'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed ${
            inverted ? 'text-white/85' : 'text-muted-foreground'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
