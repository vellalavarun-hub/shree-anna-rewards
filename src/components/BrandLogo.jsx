import React, { useState } from 'react';

const logoAssets = import.meta.glob('/src/assets/logo.png', { eager: true, import: 'default' });
const customLogoSrc = logoAssets['/src/assets/logo.png'] || null;

export default function BrandLogo({ size = 'md', showTagline = false, onBadge = false }) {
  const [imgError, setImgError] = useState(false);

  if (customLogoSrc && !imgError) {
    return (
      <div className="inline-flex items-center gap-2.5">
        <img
          src={customLogoSrc}
          alt="Shree Anna"
          onError={() => setImgError(true)}
          className={size === 'lg' ? 'h-12 w-auto object-contain' : 'h-9 w-auto object-contain'}
        />
        {showTagline && (
          <span className="text-[11px] font-medium tracking-wide opacity-90">
            A Millet Quick Service Restaurant
          </span>
        )}
      </div>
    );
  }

  const shreeClass = size === 'lg' ? 'text-[11px] tracking-[0.28em]' : 'text-[9px] tracking-[0.24em]';
  const annaClass = size === 'lg' ? 'text-2xl leading-none' : 'text-lg leading-none';
  const dotClass = size === 'lg' ? 'w-2 h-2' : 'w-1.5 h-1.5';

  return (
    <div className="inline-flex flex-col items-start">
      <div
        className={
          onBadge
            ? 'inline-flex flex-col items-center px-3 py-1.5 rounded-xl bg-[#FFF9EC] border border-[#F5B90A]/60 shadow-sm'
            : 'inline-flex flex-col items-center'
        }
      >
        <span className={`${shreeClass} font-bold uppercase text-[#0F4A33]`}>
          SHREE
        </span>
        <span className={`${annaClass} font-black tracking-tight text-[#0F4A33] mt-0.5`}>
          ANNA
        </span>
        <div className="flex items-center gap-1.5 mt-1" aria-hidden="true">
          <span className={`${dotClass} rounded-full bg-[#0F4A33]`} />
          <span className={`${dotClass} rounded-full bg-[#F5B90A]`} />
          <span className={`${dotClass} rounded-full bg-[#E8541F]`} />
        </div>
      </div>
      {showTagline && (
        <span className="text-[11px] font-medium mt-1.5 text-[#F5B90A]">
          A Millet Quick Service Restaurant
        </span>
      )}
    </div>
  );
}
