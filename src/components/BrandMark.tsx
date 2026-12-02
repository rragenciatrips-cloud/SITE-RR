import { useState } from 'react';
import { SITE_CONFIG } from '../data/siteContent';

interface BrandMarkProps {
  variant?: 'dark' | 'light';
  showText?: boolean;
}

export function BrandMark({ variant = 'dark', showText = true }: BrandMarkProps) {
  const isLight = variant === 'light';
  const [imgError, setImgError] = useState(false);

  return (
    <span className="inline-flex items-center gap-2 sm:gap-3 whitespace-nowrap shrink-0">
      {!imgError ? (
        <img
          src={SITE_CONFIG.logoUrl}
          alt="Logo oficial RR Agência de Viagem"
          width={46}
          height={46}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className={`w-8 h-8 sm:w-11 sm:h-11 rounded-full object-cover shrink-0 shadow-xs ${
            isLight ? 'ring-2 ring-white/30' : 'ring-2 ring-[#052858]/15'
          }`}
        />
      ) : (
        <span
          aria-hidden="true"
          className={`w-8 h-8 sm:w-11 sm:h-11 rounded-full flex items-center justify-center font-display font-bold text-xs sm:text-base shrink-0 ${
            isLight ? 'bg-white text-[#052858]' : 'bg-[#052858] text-[#FF9500]'
          }`}
        >
          RR
        </span>
      )}

      {showText && (
        <span
          className={`font-display text-[13px] min-[390px]:text-sm sm:text-lg font-bold tracking-tight whitespace-nowrap ${
            isLight ? 'text-white' : 'text-[#052858]'
          }`}
        >
          RR <span className="font-semibold">Agência de Viagem</span>
        </span>
      )}
    </span>
  );
}
