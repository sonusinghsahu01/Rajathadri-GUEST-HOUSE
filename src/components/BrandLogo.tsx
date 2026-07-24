import React, { useState } from 'react';

interface BrandLogoProps {
  className?: string;
  onClick?: () => void;
  compactFooter?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = '',
  onClick,
  compactFooter = false,
}) => {
  const [imageFailed, setImageFailed] = useState(false);

  if (compactFooter) {
    return (
      <div
        onClick={onClick}
        className={`flex items-center gap-2.5 sm:gap-3 cursor-pointer select-none group ${className}`}
        title="Rajathadri Guest House"
      >
        {!imageFailed ? (
          <img
            src="/logo_mark.svg"
            alt="Rajathadri Guest House Logo"
            onError={() => setImageFailed(true)}
            className="w-[40px] h-[40px] sm:w-[44px] sm:h-[44px] object-contain shrink-0 transition-transform duration-200 group-hover:scale-105"
          />
        ) : (
          <div className="w-[40px] h-[40px] sm:w-[44px] sm:h-[44px] rounded-xl bg-[#3B2A1A] text-[#C9A227] border border-[#C9A227]/40 flex items-center justify-center font-serif font-bold text-lg shrink-0">
            R
          </div>
        )}
        <div className="flex flex-col justify-center min-w-0">
          <span
            className="text-[#3B2A1A] font-bold text-[16px] sm:text-[18px] leading-tight tracking-tight whitespace-nowrap"
            style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 700 }}
          >
            Rajathadri Guest House
          </span>
          <span
            className="text-[#C9A227] font-medium text-[10px] sm:text-[11px] leading-none tracking-[1px] sm:tracking-[1.5px] mt-0.5 whitespace-nowrap"
            style={{ fontFamily: "'Inter', 'Poppins', sans-serif", fontWeight: 500 }}
          >
            Dharmasthala Online Room Booking
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={onClick}
      className={`flex items-center gap-[10px] min-[360px]:gap-[12px] lg:gap-4 cursor-pointer select-none group shrink-0 ${className}`}
      title="Rajathadri Guest House"
    >
      {/* Left Logo Image (40px–44px Mobile, 60px Desktop) */}
      {!imageFailed ? (
        <img
          src="/logo_mark.svg"
          alt="Rajathadri Guest House Logo"
          onError={() => setImageFailed(true)}
          className="w-[40px] h-[40px] min-[360px]:w-[42px] min-[360px]:h-[42px] sm:w-[44px] sm:h-[44px] lg:w-[60px] lg:h-[60px] object-contain shrink-0 transition-transform duration-200 group-hover:scale-105"
        />
      ) : (
        <div className="w-[40px] h-[40px] min-[360px]:w-[42px] min-[360px]:h-[42px] sm:w-[44px] sm:h-[44px] lg:w-[60px] lg:h-[60px] rounded-xl bg-[#3B2A1A] text-[#C9A227] border border-[#C9A227]/40 flex items-center justify-center font-serif font-bold text-base lg:text-2xl shadow-xs shrink-0">
          R
        </div>
      )}

      {/* Right Brand Text stacked vertically beside logo */}
      <div className="flex flex-col justify-center min-w-0">
        <h1
          className="text-[#3B2A1A] font-bold text-[14px] min-[360px]:text-[16px] min-[390px]:text-[18px] lg:text-[28px] leading-tight tracking-tight whitespace-nowrap"
          style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 700 }}
        >
          Rajathadri Guest House
        </h1>
        <p
          className="text-[#C9A227] font-medium text-[9px] min-[360px]:text-[10px] min-[390px]:text-[11px] lg:text-[14px] leading-none tracking-[0.5px] min-[360px]:tracking-[1px] min-[390px]:tracking-[1.5px] mt-0.5 lg:mt-1 whitespace-nowrap"
          style={{ fontFamily: "'Inter', 'Poppins', sans-serif", fontWeight: 500 }}
        >
          Dharmasthala Online Room Booking
        </p>
      </div>
    </div>
  );
};


