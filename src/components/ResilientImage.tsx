import { useState } from 'react';
import { Scissors } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#F3F3F1] border border-[#E5E5E0] text-[#5C5C58] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Scissors className="w-6 h-6 mb-3 text-[#6B1D2F]/70 stroke-[1.5]" aria-hidden="true" />
        <p className="font-serif text-lg text-[#141413]">{fallbackTitle || 'Beauty Queen Store'}</p>
        <p className="text-xs text-[#5C5C58] mt-1 max-w-[24ch]">Editorial garment study</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
