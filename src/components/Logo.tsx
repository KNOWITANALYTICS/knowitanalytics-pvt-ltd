import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'full' | 'mark' | 'badge';
  size?: 'sm' | 'md' | 'lg';
  theme?: 'dark' | 'light';
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  variant = 'full',
  size = 'md',
  theme = 'dark',
}) => {
  const iconSizes = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-12 h-12',
  };

  const textSizes = {
    sm: 'text-base',
    md: 'text-xl',
    lg: 'text-2xl',
  };

  const isLight = theme === 'light';

  // SVG representation of the official Knowit Analytics emblem:
  // Open book base + Ascending bar chart columns + Upward growth curve + Lightbulb of wisdom
  const Emblem = (
    <div className={`relative ${iconSizes[size]} shrink-0 flex items-center justify-center`}>
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-sm"
      >
        <defs>
          <linearGradient id="bookGrad" x1="10" y1="90" x2="90" y2="90" gradientUnits="userSpaceOnUse">
            <stop stopColor="#0B3056" />
            <stop offset="0.5" stopColor="#0284C7" />
            <stop offset="1" stopColor="#0B3056" />
          </linearGradient>
          <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#0284C7" />
          </linearGradient>
          <linearGradient id="bulbGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>
        </defs>

        {/* Circular ambient subtle ring */}
        <circle cx="50" cy="50" r="46" stroke="#0284C7" strokeWidth="1.5" strokeOpacity="0.25" strokeDasharray="3 3" />

        {/* Open Book Base */}
        <path
          d="M16 68C28 62 42 62 50 67C58 62 72 62 84 68V76C72 70 58 70 50 75C42 70 28 70 16 76V68Z"
          fill="url(#bookGrad)"
        />

        {/* Bar 1 (Left) */}
        <rect x="25" y="46" width="9" height="20" rx="1.5" fill="#0284C7" />

        {/* Bar 2 (Center Left) */}
        <rect x="37" y="36" width="9" height="30" rx="1.5" fill="#0EA5E9" />

        {/* Bar 3 (Center - with Lightbulb stem) */}
        <rect x="49" y="28" width="9" height="38" rx="1.5" fill="#0284C7" />

        {/* Bar 4 (Right) */}
        <rect x="61" y="20" width="9" height="46" rx="1.5" fill="#0369A1" />

        {/* Lightbulb on Top of Bar 3 */}
        <circle cx="53.5" cy="18" r="6.5" fill="url(#bulbGrad)" />
        <path d="M51.5 24H55.5V26H51.5Z" fill="#D97706" />
        <circle cx="53.5" cy="17" r="2.5" fill="#FEF3C7" />

        {/* Dynamic Upward Growth Swoosh Arrow */}
        <path
          d="M20 62C30 52 48 42 74 30"
          stroke="#F8FAFC"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M20 62C30 52 48 42 74 30"
          stroke="#0EA5E9"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Arrowhead */}
        <path
          d="M66 28L75 29L74 38"
          stroke="#0EA5E9"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    </div>
  );

  if (variant === 'mark') {
    return Emblem;
  }

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {Emblem}
      <div className="flex flex-col">
        <div className="flex items-center gap-1.5 leading-none">
          <span
            className={`font-heading font-extrabold tracking-tight ${textSizes[size]} ${
              isLight ? 'text-white' : 'text-slate-900'
            }`}
          >
            KNOWIT
          </span>
          <span
            className={`font-heading font-extrabold tracking-wider ${textSizes[size]} text-sky-600`}
          >
            ANALYTICS
          </span>
        </div>
        <span
          className={`text-[9px] sm:text-[10px] uppercase font-semibold tracking-widest mt-0.5 ${
            isLight ? 'text-slate-300' : 'text-slate-500'
          }`}
        >
          IT Training Institute · Jaipur
        </span>
      </div>
    </div>
  );
};
