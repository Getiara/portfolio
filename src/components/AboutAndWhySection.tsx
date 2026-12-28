import {
  ArrowRight,
  BadgeDollarSign,
  Headphones,
  Layers,
  MessageSquare,
  SearchCheck,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { STUDIO_CONTACT } from '../lib/types';
import { useReveal } from '../hooks/useReveal';
import { StudioPortraitCard } from './KarachiVisuals';

interface AboutAndWhySectionProps {
  portraitUrl?: string;
  isAdmin?: boolean;
  onEditPortrait?: () => void;
}

const HIGHLIGHTS = [
  'WordPress & WooCommerce architecture',
  'Brand identity, graphics & print menus',
  'Conversion-focused layouts built for trust',
] as const;

const WHY_CHOOSE_ITEMS = [
  {
    title: 'Personalized Design',
    description: 'Every layout is tailored to your brand personality, audience, and business goals.',
    icon: Sparkles,
  },
  {
    title: 'Mobile Responsive',
    description: 'Clean browsing experiences tested across phones, tablets, and desktop screens.',
    icon: Smartphone,
  },
  {
    title: 'SEO-Friendly Structure',
    description: 'Semantic markup, fast page structure, and metadata ready for search discovery.',
    icon: SearchCheck,
  },
  {
    title: 'Affordable Packages',
    description: 'Clear, transparent pricing in PKR designed for growing businesses and startups.',
    icon: BadgeDollarSign,
  },
  {
    title: 'Fast Communication',
    description: 'Direct access via WhatsApp and email with straightforward project updates.',
    icon: MessageSquare,
  },
  {
    title: 'Reliable Support',
    description: 'Ongoing guidance after launch for updates, edits, and smooth maintenance.',
    icon: Headphones,
  },
] as const;

export function AboutAndWhySection({
  portraitUrl,
  isAdmin,
  onEditPortrait,
}: AboutAndWhySectionProps) {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <div ref={ref} className={`bg-white reveal-section ${visible ? 'is-visible' : ''}`}>
      {/* About Section */}
      <section id="about" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-22">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-[360px]">
              <StudioPortraitCard
                portraitUrl={portraitUrl}
                compact
                onReplaceClick={isAdmin ? onEditPortrait : undefined}
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-[#0B6A26] mb-2">
              About {STUDIO_CONTACT.brandName}
            </p>
            <h2 className="font-display font-extrabold text-[clamp(1.9rem,3.4vw,2.65rem)] tracking-tight text-[#151A18] headline-balance mb-5">
              Meet Your <span className="text-[#0B6A26]">Web Designer</span>
            </h2>

            <div className="space-y-4 text-[#37423E] text-base leading-relaxed max-w-2xl">
              <p>
                Hello! I&apos;m <strong>{STUDIO_CONTACT.ownerName}</strong>, a web designer,
                WordPress developer and graphic designer based in {STUDIO_CONTACT.location}.
              </p>
              <p>
                I help businesses, entrepreneurs, restaurants, professionals and startups build a
                strong online presence through modern websites and creative digital solutions.
              </p>
              <p>
                My goal is simple: create websites that look professional, build customer trust and
                help businesses grow.
              </p>
            </div>

            <ul className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-6 border-t border-[#151A18]/10">
              {HIGHLIGHTS.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[13px] font-medium text-[#151A18]">
                  <Layers className="w-4 h-4 text-[#0B6A26] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-[#002D22] hover:bg-[#001B15] text-white font-display font-bold text-sm px-6 py-3.5 rounded-full transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A8F000]"
              >
                Let&apos;s Discuss Your Project
                <ArrowRight className="w-4 h-4 text-[#A8F000]" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="bg-[#F7F8F6] border-t border-[#151A18]/6 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display font-extrabold text-[clamp(1.8rem,3.2vw,2.45rem)] tracking-tight text-[#151A18] headline-balance">
              Why Choose <span className="text-[#0B6A26]">{STUDIO_CONTACT.brandName}</span>?
            </h2>
            <p className="text-[#4B5551] text-base mt-2">
              Practical craft, honest pricing, and direct collaboration from start to launch
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_CHOOSE_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white rounded-2xl p-6 border border-[#151A18]/8 hover:border-[#A8F000] transition-all duration-200 hover:-translate-y-0.5 shadow-sm"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#002D22] text-[#A8F000] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-[#151A18] text-[17px] mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-[#4B5551] text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
