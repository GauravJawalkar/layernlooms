import { useId } from 'react';
import Image from 'next/image';

interface LogoProps {
  className?: string;
  priority?: boolean;
  festive?: boolean;
  variant?: 'default' | 'footer';
}

const HAT_SIZE_CLASSES: Record<NonNullable<LogoProps['variant']>, string> = {
  default: '-right-1.7 -top-3.5 h-8 w-10 sm:-right-4 sm:-top-4.5 sm:h-9 sm:w-12',
  footer: '-right-3 -top-4.5 h-11 w-14 sm:-right-5 sm:-top-6 sm:h-14 sm:w-18 lg:-right-6 lg:-top-7 lg:h-16 lg:w-20',
};

const Logo = ({
  className = "w-auto h-12 lg:h-14",
  priority = false,
  festive = true,
  variant = 'default',
}: LogoProps) => {
  const uid = useId();
  const redId = `santaHatRed-${uid}`;
  const foldId = `santaHatFold-${uid}`;
  const furId = `santaFur-${uid}`;

  return (
    <div className="relative inline-flex items-center">
      {festive && (
        <svg
          viewBox="0 0 64 48"
          aria-hidden="true"
          className={`pointer-events-none absolute z-10 rotate-[18deg] drop-shadow-[0_3px_6px_rgba(0,0,0,0.45)] ${HAT_SIZE_CLASSES[variant]}`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id={redId} x1="10%" y1="0%" x2="90%" y2="100%">
              <stop offset="0%" stopColor="#f87171" />
              <stop offset="40%" stopColor="#dc2626" />
              <stop offset="100%" stopColor="#7f1d1d" />
            </linearGradient>
            <linearGradient id={foldId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#991b1b" />
              <stop offset="100%" stopColor="#450a0a" />
            </linearGradient>
            <linearGradient id={furId} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="65%" stopColor="#f1f5f9" />
              <stop offset="100%" stopColor="#cbd5e1" />
            </linearGradient>
          </defs>
          {/* Main red velvet cone */}
          <path
            d="M11 33 C14 14, 28 5, 44 10 C49 12, 53 16, 51 22 C49 21, 45 19, 41 20 C39 24, 39 28, 40 33 Z"
            fill={`url(#${redId})`}
          />
          {/* Subtle fold shadow where tip droops */}
          <path
            d="M36 14 C42 14, 48 17, 50 22 C46 20, 41 20, 38 24 C36 20, 35 17, 36 14 Z"
            fill={`url(#${foldId})`}
            opacity="0.55"
          />
          {/* Fluffy white pom-pom */}
          <circle cx="53" cy="23" r="5.5" fill={`url(#${furId})`} />
          {/* Plush curved white fur brim */}
          <path
            d="M7 33 C7 29.5, 11 28, 25.5 28 C40 28, 44 29.5, 44 33 C44 36.5, 40 38, 25.5 38 C11 38, 7 36.5, 7 33 Z"
            fill={`url(#${furId})`}
            stroke="rgba(15, 23, 42, 0.18)"
            strokeWidth="0.9"
          />
        </svg>
      )}
      <Image
        src="/logo.png"
        alt="LayerNLooms Logo"
        width={360}
        height={218}
        className={`${className} object-contain dark:invert`}
        priority={priority}
      />
    </div>
  );
};

export default Logo;
