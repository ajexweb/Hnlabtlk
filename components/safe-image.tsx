'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Microscope } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
  aspectLabel?: string;
}

export function SafeImage({
  src,
  alt,
  priority = false,
  sizes = '(max-width: 1024px) 100vw, 50vw',
  className = 'object-cover',
  aspectLabel = 'Hindustan Laboratory',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F8FAF9] via-[#DCFCE7]/50 to-[#E5ECE8] p-6 text-center">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-black/10 bg-white/80 text-[#0B0D0C]">
          <Microscope className="h-6 w-6" aria-hidden="true" />
        </div>
        <p className="font-display text-sm font-semibold text-[#0B0D0C]">
          {aspectLabel}
        </p>
        <p className="mt-1 text-xs text-[#4B5550]">{alt}</p>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
