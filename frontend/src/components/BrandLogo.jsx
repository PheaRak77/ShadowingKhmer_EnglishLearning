import React, { memo } from 'react';

function BrandLogo({ size = 'md' }) {
  const isSmall = size === 'sm';
  return (
    <span className="inline-flex items-center gap-2 sm:gap-2.5 select-none whitespace-nowrap shrink-0">
      <span
        className={`${
          isSmall ? 'w-7 h-7 rounded-lg' : 'w-7 h-7 sm:w-8 sm:h-8 rounded-[9px] sm:rounded-[10px]'
        } relative inline-flex items-center justify-center shrink-0 shadow-sm ring-1 ring-black/5 dark:ring-white/15`}
        style={{
          background: 'linear-gradient(135deg, #E58C6E 0%, #D97757 52%, #C15D3B 100%)',
        }}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className={isSmall ? 'w-4 h-4' : 'w-4 h-4 sm:w-[18px] sm:h-[18px]'}
          aria-hidden="true"
        >
          {/* Sleek headphones arc + 3 crisp center voice-wave bars */}
          <path
            d="M4.5 13.5V12a7.5 7.5 0 0 1 15 0v1.5"
            stroke="#FAF9F5"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <rect x="3.5" y="13" width="3.2" height="6" rx="1.6" fill="#FAF9F5" />
          <rect x="17.3" y="13" width="3.2" height="6" rx="1.6" fill="#FAF9F5" />
          <rect x="9.3" y="12.2" width="1.5" height="5.2" rx="0.75" fill="#FAF9F5" fillOpacity="0.92" />
          <rect x="11.25" y="10.2" width="1.5" height="7.6" rx="0.75" fill="#FAF9F5" />
          <rect x="13.2" y="12.2" width="1.5" height="5.2" rx="0.75" fill="#FAF9F5" fillOpacity="0.92" />
        </svg>
      </span>
      <span
        className={`${
          isSmall ? 'text-sm' : 'text-[14px] sm:text-[15.5px]'
        } font-bold tracking-[-0.025em] leading-none text-slate-900`}
      >
        Shadowing<span className="text-[#2563EB] font-extrabold">Khmer</span>
      </span>
    </span>
  );
}

export default memo(BrandLogo);

