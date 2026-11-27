import React from 'react';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  size = 'md',
}) => {
  const textColor = variant === 'dark' ? 'text-[#172B45]' : 'text-[#F8F6F0]';
  const iconSize = size === 'sm' ? 'w-8 h-8' : 'w-9 h-9';
  const fontSize = size === 'sm' ? 'text-base' : 'text-lg';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <span
        className={`${iconSize} rounded-lg bg-[#172B45] border border-[#C5A15A]/50 flex items-center justify-center shadow-sm shrink-0`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-5 h-5"
        >
          <path
            d="M16 4L27 10V22L16 28L5 22V10L16 4Z"
            stroke="#C5A15A"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M12 11V21M12 16L19.5 11M14.5 14.5L20 21"
            stroke="#F8F6F0"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="22.5" cy="11" r="1.4" fill="#C5A15A" />
        </svg>
      </span>
      <span
        className={`${fontSize} font-bold tracking-tight ${textColor} whitespace-nowrap shrink-0`}
      >
        KUBER BANK
      </span>
    </span>
  );
};
