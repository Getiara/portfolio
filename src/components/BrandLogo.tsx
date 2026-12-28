import { STUDIO_CONTACT } from '../lib/types';

interface BrandLogoProps {
  showTagline?: boolean;
  className?: string;
}

export function BrandLogo({ showTagline = false, className = '' }: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 shrink-0 ${className}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M17.2 5H24.6L36 35H27.8L25.4 28H15.2L12.7 35H4.5L17.2 5Z"
          fill="#A8F000"
        />
        <path
          d="M20.4 13.8L17.1 22.8H23.6L20.4 13.8Z"
          fill="#002D22"
        />
        <path
          d="M4.5 35L11.2 19.5L15.2 28L12.7 35H4.5Z"
          fill="#78C800"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-display font-bold text-white text-[17px] tracking-tight whitespace-nowrap">
          {STUDIO_CONTACT.brandName}
        </span>
        {showTagline && (
          <span className="text-[11px] font-medium text-white/75 tracking-wide mt-1 whitespace-nowrap">
            {STUDIO_CONTACT.tagline}
          </span>
        )}
      </span>
    </span>
  );
}
