import { useState } from 'react';
import { AppIcon } from './AppIcon';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackIcon?: string;
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackIcon = 'landscape',
  fallbackLabel = 'Musafir Rishikesh',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-sky-100 via-slate-100 to-orange-50 text-slate-600 select-none ${className}`}
        role="img"
        aria-label={alt}
      >
        <AppIcon name={fallbackIcon} size={28} className="text-primary/70 mb-1" />
        <span className="text-xs font-semibold tracking-wide text-slate-500 px-3 text-center">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
