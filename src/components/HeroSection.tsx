import { useState } from 'react';
import { ArrowRight, Camera, Headphones, Images, ShieldCheck, Zap } from 'lucide-react';
import { STUDIO_CONTACT } from '../lib/types';
import { CurveDivider, MazarEQuaidIllustration } from './KarachiVisuals';

interface HeroSectionProps {
  portraitUrl?: string;
  isAdmin?: boolean;
  onEditPortrait?: () => void;
}

export function HeroSection({ portraitUrl, isAdmin, onEditPortrait }: HeroSectionProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const activePortrait = portraitUrl || STUDIO_CONTACT.defaultPortraitPath;
  const showPortrait = Boolean(activePortrait && activePortrait !== failedSrc);

  return (
    <section id="home" className="relative bg-[#002D22] overflow-hidden">
      {/* Rich emerald atmospheric background gradients inspired by Karachi sky */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_82%_40%,rgba(196,220,210,0.26)_0%,rgba(0,45,34,0.14)_48%,rgba(0,27,21,0.92)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute -top-24 -left-24 w-[460px] h-[460px] rounded-full bg-[#A8F000]/10 blur-3xl pointer-events-none"
      />

      {/* Karachi architectural skyline cue */}
      <div
        aria-hidden="true"
        className="hidden md:block absolute bottom-4 right-[0%] lg:right-[2%] w-[360px] lg:w-[440px] opacity-90 pointer-events-none"
      >
        <MazarEQuaidIllustration className="w-full h-auto" />
      </div>

      {/* Handwritten "Karachi Pakistan" script accent echoing reference */}
      <div
        aria-hidden="true"
        className="hidden sm:block absolute top-10 right-6 lg:right-14 -rotate-6 text-right select-none pointer-events-none z-10"
      >
        <p className="font-script font-bold text-3xl lg:text-4xl leading-[0.88] text-[#001B15]/80 drop-shadow-[0_1px_12px_rgba(255,255,255,0.45)]">
          Karachi
          <br />
          Pakistan
        </p>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 lg:pt-16 pb-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-end">
          {/* Left Content Column */}
          <div className="lg:col-span-7 text-left pb-6 lg:pb-20">
            <p className="animate-hero-enter font-display font-semibold text-[#A8F000] text-base sm:text-lg tracking-wide mb-3">
              {STUDIO_CONTACT.ownerName}
            </p>

            <h1 className="animate-hero-enter-delay-1 font-display font-extrabold text-white tracking-tight leading-[1.06] headline-balance text-[clamp(2.35rem,5vw,4.15rem)]">
              Professional
              <br />
              <span className="text-[#A8F000]">Web Designer</span>
              <br />
              &amp; WordPress Developer
            </h1>

            <p className="animate-hero-enter-delay-1 font-display font-bold text-white text-xl sm:text-2xl mt-3">
              In {STUDIO_CONTACT.location}
            </p>

            <p className="animate-hero-enter-delay-2 text-white/80 text-base sm:text-[17px] leading-relaxed max-w-xl mt-4">
              I design modern, fast and SEO-friendly websites that turn visitors into customers.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="animate-hero-enter-delay-2 flex flex-wrap items-center gap-3.5 mt-7">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-[#A8F000] hover:bg-[#96d800] text-[#001B15] font-display font-bold text-sm sm:text-[15px] px-6 py-3.5 rounded-full transition-all duration-200 hover:-translate-y-0.5 shadow-lg shadow-[#A8F000]/15 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Get a Free Quote
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#work"
                className="inline-flex items-center gap-2 bg-transparent hover:bg-white/10 text-white border border-white/40 hover:border-[#A8F000] font-display font-semibold text-sm sm:text-[15px] px-6 py-3.5 rounded-full transition-all duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A8F000]"
              >
                <Images className="w-4 h-4" />
                View Portfolio
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="animate-hero-enter-delay-3 mt-9 pt-6 border-t border-white/12 flex flex-wrap items-center gap-x-6 gap-y-4 sm:gap-x-8">
              <div className="flex items-center gap-2.5 text-white">
                <Zap className="w-5 h-5 text-[#A8F000] shrink-0" />
                <span className="text-sm font-medium leading-tight">
                  Fast
                  <br />
                  Delivery
                </span>
              </div>
              <span aria-hidden="true" className="hidden sm:block h-8 w-px bg-white/18" />
              <div className="flex items-center gap-2.5 text-white">
                <ShieldCheck className="w-5 h-5 text-[#A8F000] shrink-0" />
                <span className="text-sm font-medium leading-tight">
                  Affordable
                  <br />
                  Prices
                </span>
              </div>
              <span aria-hidden="true" className="hidden sm:block h-8 w-px bg-white/18" />
              <div className="flex items-center gap-2.5 text-white">
                <Headphones className="w-5 h-5 text-[#A8F000] shrink-0" />
                <span className="text-sm font-medium leading-tight">
                  Ongoing
                  <br />
                  Support
                </span>
              </div>
            </div>
          </div>

          {/* Right Cutout Portrait — transparent background blended over Karachi backdrop */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-start items-end">
            <div className="relative w-full max-w-[340px] sm:max-w-[380px] lg:max-w-[410px] lg:-ml-4 flex items-end justify-center">
              {showPortrait && (
                <img
                  src={activePortrait}
                  alt={`${STUDIO_CONTACT.ownerName}, ${STUDIO_CONTACT.title}`}
                  referrerPolicy="no-referrer"
                  onError={() => setFailedSrc(activePortrait)}
                  className="animate-hero-enter-delay-1 w-full h-auto max-h-[360px] sm:max-h-[400px] lg:max-h-[420px] object-contain object-bottom select-none drop-shadow-[0_20px_38px_rgba(0,0,0,0.48)]"
                />
              )}
              {isAdmin && onEditPortrait && (
                <button
                  type="button"
                  onClick={onEditPortrait}
                  className="absolute bottom-8 right-2 inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#001B15] bg-[#A8F000]/95 hover:bg-[#96d800] px-3 py-1.5 rounded-full shadow-lg transition-colors whitespace-nowrap"
                >
                  <Camera className="w-3.5 h-3.5" />
                  Replace Photo
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Sweeping neon-lime curved divider overlapping the base of the cutout portrait cleanly */}
      <div className="relative z-20 -mt-10 sm:-mt-12 md:-mt-14">
        <CurveDivider topColor="transparent" bottomColor="#F7F8F6" />
      </div>
    </section>
  );
}
