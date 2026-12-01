import React from 'react';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  showTagline?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  showTagline = false,
}) => {
  const isLight = variant === 'light';

  return (
    <a href="#home" className="group inline-flex items-center focus:outline-none">
      {/* Official Tricolor Condensed Wordmark: RAMESH (Gold) SOLAR (Green) / ENERGY (Blue) */}
      <div className="flex flex-col items-center leading-none transition-transform duration-300 group-hover:scale-[1.02]">
        <div className="font-brand flex items-baseline gap-1.5 text-[22px] font-bold uppercase tracking-wide sm:text-[24px]">
          <span
            className={isLight ? 'text-solar-yellow-400 drop-shadow-sm' : 'text-[#D99422]'}
          >
            RAMESH
          </span>
          <span
            className={isLight ? 'text-solar-green-500 drop-shadow-sm' : 'text-[#2E7D32]'}
          >
            SOLAR
          </span>
        </div>

        <span
          className={`font-brand mt-0.5 text-[18px] font-bold uppercase tracking-[0.14em] sm:text-[20px] ${
            isLight ? 'text-sky-300 drop-shadow-sm' : 'text-[#2B5797]'
          }`}
        >
          ENERGY
        </span>

        {showTagline && (
          <span
            className={`mt-1 text-[10px] font-semibold uppercase tracking-[0.14em] ${
              isLight ? 'text-slate-300' : 'text-slate-500'
            }`}
          >
            Bright Future Solar
          </span>
        )}
      </div>
    </a>
  );
};
