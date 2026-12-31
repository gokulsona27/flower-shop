import { useState } from 'react';
import { Flower2 } from 'lucide-react';

interface BotanicalImageProps {
  src: string;
  alt: string;
  fallbackLabel?: string;
  className?: string;
  imgClassName?: string;
}

export function BotanicalImage({
  src,
  alt,
  fallbackLabel,
  className = '',
  imgClassName = '',
}: BotanicalImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#ECEEE8] via-[#E5E8E0] to-[#DCE0D6] text-[#4C554D] px-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Flower2 className="w-8 h-8 stroke-[1.25] opacity-70" aria-hidden="true" />
        <span className="font-display text-lg tracking-tight text-[#2C332D]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-surface ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
