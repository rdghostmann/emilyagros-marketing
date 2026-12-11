import { STORE_CONFIG } from '@/data/marketplaceData';

interface StoreDownloadButtonsProps {
  variant?: 'dark' | 'light';
  onStoreClick?: (storeName: 'Google Play' | 'App Store') => void;
  onSelectStore?: (store: 'google-play' | 'app-store') => void;
}

export function StoreDownloadButtons({
  variant = 'dark',
  onStoreClick,
  onSelectStore,
}: StoreDownloadButtonsProps) {
  const buttonSurface =
    variant === 'dark'
      ? 'bg-white text-foreground hover:bg-white/90 border border-white/20 shadow-sm'
      : 'bg-foreground text-background hover:bg-foreground/90 border border-foreground/10 shadow-sm';

  const subTextClass =
    variant === 'dark' ? 'text-muted-foreground' : 'text-background/75';

  const handleClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    storeName: 'Google Play' | 'App Store'
  ) => {
    if (STORE_CONFIG.isPlaceholderUrl && (onStoreClick || onSelectStore)) {
      e.preventDefault();
      onStoreClick?.(storeName);
      onSelectStore?.(storeName === 'Google Play' ? 'google-play' : 'app-store');
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3 sm:gap-4">
      <a
        href={STORE_CONFIG.googlePlayUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => handleClick(e, 'Google Play')}
        aria-label="Download EmilyAgros on Google Play"
        className={`inline-flex items-center gap-3 rounded-xl px-5 py-3 transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary whitespace-nowrap shrink-0 min-h-[52px] ${buttonSurface}`}
      >
        <svg
          className="h-6 w-6 shrink-0"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M3.609 1.814L13.792 12 3.61 22.186a1.75 1.75 0 0 1-.61-1.335V3.149c0-.517.224-.995.609-1.335z"
            fill="#2E9D5B"
          />
          <path
            d="M17.246 8.546L13.792 12l3.454 3.454 3.902-2.212c.89-.505.89-1.979 0-2.484l-3.902-2.212z"
            fill="#EA9A28"
          />
          <path
            d="M13.792 12L3.61 22.186c.357.295.847.41 1.384.106l12.252-6.838L13.792 12z"
            fill="#D64933"
          />
          <path
            d="M13.792 12l3.454-3.454L4.994 1.708c-.537-.304-1.027-.189-1.385.106L13.792 12z"
            fill="#3B82F6"
          />
        </svg>
        <div className="text-left leading-tight">
          <span className={`block text-[11px] font-medium ${subTextClass}`}>
            Get it on
          </span>
          <span className="block text-sm font-bold tracking-tight">
            Google Play
          </span>
        </div>
      </a>

      <a
        href={STORE_CONFIG.appStoreUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => handleClick(e, 'App Store')}
        aria-label="Download EmilyAgros on the App Store"
        className={`inline-flex items-center gap-3 rounded-xl px-5 py-3 transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary whitespace-nowrap shrink-0 min-h-[52px] ${buttonSurface}`}
      >
        <svg
          className="h-6 w-6 shrink-0"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
        </svg>
        <div className="text-left leading-tight">
          <span className={`block text-[11px] font-medium ${subTextClass}`}>
            Download on the
          </span>
          <span className="block text-sm font-bold tracking-tight">
            App Store
          </span>
        </div>
      </a>
    </div>
  );
}
