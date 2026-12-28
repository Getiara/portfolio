import { useState } from 'react';
import { Camera, Code2, Palette } from 'lucide-react';
import { STUDIO_CONTACT } from '../lib/types';

export function MazarEQuaidIllustration({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 460 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Illustration inspired by Mazar-e-Quaid architecture in Karachi"
      className={className}
    >
      <defs>
        <linearGradient id="quaidMarble" x1="230" y1="60" x2="230" y2="300" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFDF5" />
          <stop offset="55%" stopColor="#F2EADB" />
          <stop offset="100%" stopColor="#DDD1BA" />
        </linearGradient>
        <linearGradient id="quaidDomeShade" x1="160" y1="50" x2="300" y2="150" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#F0E6D2" />
          <stop offset="100%" stopColor="#CBBCA2" />
        </linearGradient>
        <linearGradient id="quaidArch" x1="230" y1="185" x2="230" y2="270" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1B2A24" />
          <stop offset="100%" stopColor="#0D1713" />
        </linearGradient>
        <linearGradient id="quaidTerrace" x1="230" y1="270" x2="230" y2="345" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E4DAC6" />
          <stop offset="100%" stopColor="#BCAE93" />
        </linearGradient>
      </defs>

      {/* Soft atmospheric sun glow */}
      <circle cx="290" cy="118" r="95" fill="#F8E7B9" fillOpacity="0.32" />

      {/* Finial spire */}
      <path d="M230 34V62" stroke="#D1C2A6" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="230" cy="31" r="4" fill="#E8DCC3" />

      {/* Main iconic marble dome */}
      <path
        d="M164 156C164 106 194 64 230 60C266 64 296 106 296 156H164Z"
        fill="url(#quaidDomeShade)"
        stroke="#D4C5AA"
        strokeWidth="1.5"
      />
      <path
        d="M230 62C250 76 262 112 262 156"
        stroke="#C5B599"
        strokeWidth="1"
        strokeOpacity="0.45"
      />

      {/* Drum base beneath dome */}
      <rect x="150" y="152" width="160" height="16" rx="2" fill="#EDE4D2" stroke="#D1C3A8" strokeWidth="1" />
      <path d="M166 168H294" stroke="#C6B79B" strokeWidth="1.5" />

      {/* Main square mausoleum structure */}
      <path
        d="M128 168H332L344 274H116L128 168Z"
        fill="url(#quaidMarble)"
        stroke="#CFC1A6"
        strokeWidth="1.5"
      />

      {/* Subtle architectural perspective line */}
      <path d="M300 168L310 274" stroke="#CBBCA2" strokeWidth="1.5" strokeOpacity="0.55" />

      {/* Center arched entrance */}
      <path
        d="M188 274V216C188 193 206 179 230 179C254 179 272 193 272 216V274H188Z"
        fill="url(#quaidArch)"
      />
      <path
        d="M196 274V218C196 200 211 188 230 188C249 188 264 200 264 218V274"
        stroke="#B8A98D"
        strokeWidth="1.5"
        strokeOpacity="0.45"
      />

      {/* Geometric entrance grille lines */}
      <path d="M230 190V274" stroke="#D7C8AE" strokeWidth="1.5" strokeOpacity="0.45" />
      <path d="M210 202V274M250 202V274" stroke="#D7C8AE" strokeWidth="1" strokeOpacity="0.35" />
      <path d="M196 226H264M196 248H264" stroke="#D7C8AE" strokeWidth="1" strokeOpacity="0.35" />

      {/* Upper facade decorative arches */}
      <path d="M148 192V181C148 176 156 176 156 181V192" fill="#2A3932" fillOpacity="0.7" />
      <path d="M161 192V181C161 176 169 176 169 181V192" fill="#2A3932" fillOpacity="0.7" />
      <path d="M291 192V181C291 176 299 176 299 181V192" fill="#2A3932" fillOpacity="0.7" />
      <path d="M304 192V181C304 176 312 176 312 181V192" fill="#2A3932" fillOpacity="0.7" />

      {/* Raised marble podium terrace */}
      <path d="M62 274H398L416 322H44L62 274Z" fill="url(#quaidTerrace)" />
      <path d="M146 274H314L324 318H136L146 274Z" fill="#EFE7D6" fillOpacity="0.8" />
      {/* Steps */}
      <path d="M158 283H302M153 292H307M148 301H312M143 310H317" stroke="#BAAB90" strokeWidth="1.5" />

      {/* Lawn & cypress silhouettes */}
      <ellipse cx="230" cy="342" rx="220" ry="30" fill="#1F4D37" fillOpacity="0.55" />
      <ellipse cx="86" cy="272" rx="9" ry="26" fill="#0F3B29" />
      <ellipse cx="106" cy="278" rx="7" ry="20" fill="#164A35" />
      <ellipse cx="362" cy="276" rx="8" ry="24" fill="#0F3B29" />
      <ellipse cx="384" cy="272" rx="9" ry="27" fill="#164A35" />
      <ellipse cx="404" cy="282" rx="7" ry="18" fill="#0C3122" />
    </svg>
  );
}

export function KarachiSkylineLineArt({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 360 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <g stroke="#A8F000" strokeOpacity="0.34" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
        {/* Stylized minaret/tower */}
        <path d="M16 146V102H34V146" />
        <path d="M21 102V84H29V102" />
        <path d="M25 84V74" />
        {/* Modern Karachi towers */}
        <path d="M46 146V64L68 54V146" />
        <path d="M53 76H61M53 90H61M53 104H61M53 118H61" />
        <path d="M80 146V92H112V146" />
        <path d="M88 106H104M88 120H104" />
        {/* Tall arched landmark silhouette */}
        <path d="M126 146V52C126 30 148 16 158 14C168 16 190 30 190 52V146" />
        <path d="M138 146V60C138 42 150 32 158 30C166 32 178 42 178 60V146" />
        <path d="M150 146V92C150 82 166 82 166 92V146" />
        {/* Side domes and commercial skyline */}
        <path d="M206 146V80L224 68L242 80V146" />
        <path d="M224 68V52" />
        <path d="M256 146V96C256 76 286 76 286 96V146" />
        <path d="M271 78V66" />
        <path d="M300 146V58H326V146" />
        <path d="M307 72H319M307 88H319M307 104H319M307 120H319" />
        <path d="M336 146V108H352V146" />
        <path d="M2 146H358" strokeOpacity="0.45" />
      </g>
    </svg>
  );
}

interface StudioPortraitCardProps {
  portraitUrl?: string;
  compact?: boolean;
  onReplaceClick?: () => void;
}

export function StudioPortraitCard({
  portraitUrl = '',
  compact = false,
  onReplaceClick,
}: StudioPortraitCardProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const activeSrc = portraitUrl || STUDIO_CONTACT.defaultPortraitPath;
  const showImage = Boolean(activeSrc && activeSrc !== failedSrc);
  const isCustomExternal = Boolean(portraitUrl && portraitUrl === activeSrc);

  return (
    <div
      className={`relative rounded-[28px] overflow-hidden border border-white/15 bg-gradient-to-br from-[#064232] via-[#022A20] to-[#001B15] shadow-2xl ${
        compact ? 'aspect-[4/4.3]' : 'aspect-[4/4.4] max-w-[390px] w-full'
      }`}
    >
      {/* Subtle architectural glow behind cutout portrait */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_55%_32%,rgba(168,240,0,0.18)_0%,rgba(168,240,0,0.04)_42%,transparent_72%)] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-3 rounded-[22px] border border-white/10 pointer-events-none"
      />

      {showImage ? (
        <>
          <img
            src={activeSrc}
            alt={`Portrait of ${STUDIO_CONTACT.ownerName}, founder of ${STUDIO_CONTACT.brandName}`}
            referrerPolicy="no-referrer"
            onError={() => setFailedSrc(activeSrc)}
            className={`absolute inset-x-0 bottom-0 w-full ${
              isCustomExternal
                ? 'h-full object-cover object-top'
                : 'h-[96%] object-contain object-bottom drop-shadow-[0_14px_28px_rgba(0,0,0,0.45)]'
            }`}
          />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#001B15]/95 via-[#001B15]/50 to-transparent pointer-events-none" />
        </>
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
          <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-[#A8F000] to-[#68B800] flex items-center justify-center text-[#001B15] font-display font-extrabold text-3xl tracking-tight shadow-lg mb-5">
            AA
          </div>
          <p className="font-display font-bold text-white text-xl leading-tight">
            {STUDIO_CONTACT.ownerName}
          </p>
          <p className="text-xs text-[#A8F000] mt-1.5 font-medium tracking-wide">
            {STUDIO_CONTACT.brandName} · Karachi
          </p>
          <div className="mt-5 flex items-center gap-3 text-white/55 text-xs">
            <span className="inline-flex items-center gap-1">
              <Code2 className="w-3.5 h-3.5 text-[#A8F000]" />
              WordPress
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <Palette className="w-3.5 h-3.5 text-[#A8F000]" />
              UI &amp; Brand
            </span>
          </div>
        </div>
      )}

      <div className="absolute bottom-0 inset-x-0 p-5 flex items-end justify-between gap-3">
        <div>
          <p className="font-display font-bold text-white text-lg leading-tight">
            {STUDIO_CONTACT.ownerName}
          </p>
          <p className="text-xs text-[#A8F000] mt-0.5">{STUDIO_CONTACT.brandName} · Karachi</p>
        </div>
        {onReplaceClick && (
          <button
            type="button"
            onClick={onReplaceClick}
            className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#001B15] bg-[#A8F000] hover:bg-[#96d800] px-3 py-1.5 rounded-full transition-colors whitespace-nowrap shrink-0"
          >
            <Camera className="w-3 h-3" />
            Replace
          </button>
        )}
      </div>
    </div>
  );
}

interface CurveDividerProps {
  topColor: string;
  bottomColor: string;
  flip?: boolean;
}

export function CurveDivider({ topColor, bottomColor, flip = false }: CurveDividerProps) {
  return (
    <div
      className="relative w-full overflow-hidden leading-none -my-px select-none pointer-events-none"
      style={{ backgroundColor: topColor }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 96"
        preserveAspectRatio="none"
        className={`block w-full h-10 sm:h-14 md:h-[74px] ${flip ? 'scale-x-[-1]' : ''}`}
      >
        <path
          d="M0 10C320 92 780 96 1440 16V96H0V10Z"
          fill="#A8F000"
        />
        <path
          d="M0 24C340 100 810 100 1440 28V96H0V24Z"
          fill={bottomColor}
        />
      </svg>
    </div>
  );
}
