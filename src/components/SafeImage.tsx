import { useState } from 'react';
import { Flame } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  fallbackLabel?: string;
}

/**
 * Resilient image component with graceful dark-luxury fallback container
 * so broken image frames never appear.
 */
export function SafeImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackLabel,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#1A1412] via-[#130F0E] to-[#26110D] text-[#E5A93C]/80 ${className}`}
      >
        <Flame className="h-8 w-8 stroke-[1.5]" />
        <span className="px-4 text-center text-xs font-medium tracking-wide text-[#B6ABA3]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
