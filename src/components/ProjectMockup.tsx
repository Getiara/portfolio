import { useState } from 'react';
import { Globe, Layers, Sparkles, UtensilsCrossed } from 'lucide-react';
import type { PortfolioProjectRecord } from '../lib/types';

interface ProjectMockupProps {
  project: PortfolioProjectRecord;
}

export function ProjectMockup({ project }: ProjectMockupProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const hostname = (() => {
    try {
      return new URL(project.liveUrl).hostname.replace(/^www\./, '');
    } catch {
      return 'azherali.com';
    }
  })();

  if (project.previewImageUrl && !imgFailed) {
    return (
      <div className="relative aspect-[16/10] w-full rounded-t-xl overflow-hidden bg-[#001B15]">
        <img
          src={project.previewImageUrl}
          alt={`Preview of ${project.title}`}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
      </div>
    );
  }

  const themeConfig = {
    rose: {
      canvas: 'bg-gradient-to-br from-[#FBE9EF] via-[#F7DDE6] to-[#EBC4D3]',
      text: 'text-[#2D1A21]',
      sub: 'text-[#6A4553]',
      accentBtn: 'bg-[#C9487A] text-white',
      orb: 'bg-[#D9749B]/35',
      icon: Sparkles,
      eyebrow: 'Bridal & Salon Studio',
      headline: 'Beauty Redefined',
      cta: 'Book Appointment',
    },
    amber: {
      canvas: 'bg-gradient-to-br from-[#2A190E] via-[#412412] to-[#1A0E07]',
      text: 'text-white',
      sub: 'text-amber-100/80',
      accentBtn: 'bg-[#E65C1C] text-white',
      orb: 'bg-[#F59E0B]/30',
      icon: UtensilsCrossed,
      eyebrow: 'Kitchen & Culinary Hub',
      headline: 'Signature Flavors Crafted Fresh',
      cta: 'Explore Menu',
    },
    emerald: {
      canvas: 'bg-gradient-to-br from-[#E7F4EF] via-[#D4ECE3] to-[#B7DDD0]',
      text: 'text-[#0E2F26]',
      sub: 'text-[#316354]',
      accentBtn: 'bg-[#0F6E56] text-white',
      orb: 'bg-[#1D9E75]/25',
      icon: Layers,
      eyebrow: 'Skincare & Beauty Haven',
      headline: 'Timeless Care & Confidence',
      cta: 'Discover Services',
    },
    slate: {
      canvas: 'bg-gradient-to-br from-[#022A20] via-[#043D2E] to-[#001B15]',
      text: 'text-white',
      sub: 'text-white/75',
      accentBtn: 'bg-[#A8F000] text-[#001B15]',
      orb: 'bg-[#A8F000]/20',
      icon: Globe,
      eyebrow: 'Web Design & WordPress',
      headline: 'Grow Your Digital Presence',
      cta: 'View Portfolio',
    },
  }[project.theme];

  const Icon = themeConfig.icon;

  return (
    <div className="relative aspect-[16/10] w-full rounded-t-xl overflow-hidden bg-[#101815] flex flex-col border-b border-white/10">
      {/* Clean browser bar */}
      <div className="flex items-center justify-between gap-3 px-3.5 py-2 bg-[#0B1411] border-b border-white/10 shrink-0">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="w-2 h-2 rounded-full bg-white/25" />
          <span className="w-2 h-2 rounded-full bg-white/25" />
          <span className="w-2 h-2 rounded-full bg-white/25" />
        </div>
        <span className="text-[11px] font-medium text-white/60 truncate">{hostname}</span>
        <span className="text-[10px] text-white/40 whitespace-nowrap">Preview</span>
      </div>

      {/* Stylized UI mockup canvas */}
      <div className={`relative flex-1 p-5 sm:p-6 flex items-center justify-between gap-4 overflow-hidden ${themeConfig.canvas}`}>
        <div
          aria-hidden="true"
          className={`absolute -right-8 -bottom-10 w-44 h-44 rounded-full blur-2xl ${themeConfig.orb}`}
        />
        <div className="relative z-10 max-w-[68%] flex flex-col justify-center">
          <p className={`text-[10px] font-semibold tracking-wide mb-1.5 ${themeConfig.sub}`}>
            {themeConfig.eyebrow}
          </p>
          <p className={`font-display font-extrabold text-lg sm:text-xl leading-tight mb-2.5 ${themeConfig.text}`}>
            {themeConfig.headline}
          </p>
          <span
            className={`inline-flex items-center w-fit text-[11px] font-semibold px-3 py-1.5 rounded-full transition-transform duration-300 group-hover:translate-x-0.5 ${themeConfig.accentBtn}`}
          >
            {themeConfig.cta}
          </span>
        </div>

        {/* Right visual wireframe accent */}
        <div className="relative z-10 hidden xs:flex sm:flex flex-col items-end justify-center shrink-0">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white/15 backdrop-blur-sm border border-white/25 flex items-center justify-center shadow-lg transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-2">
            <Icon className={`w-7 h-7 sm:w-8 sm:h-8 ${project.theme === 'rose' || project.theme === 'emerald' ? themeConfig.text : 'text-[#A8F000]'}`} />
          </div>
          <span className={`mt-2 text-[10px] font-medium ${themeConfig.sub}`}>
            Responsive UI
          </span>
        </div>
      </div>
    </div>
  );
}
