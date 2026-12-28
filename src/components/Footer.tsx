import {
  Facebook,
  Globe,
  Instagram,
  Linkedin,
  MapPin,
  MessageCircle,
  Youtube,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  SERVICE_OPTIONS,
  STUDIO_CONTACT,
  type StudioProfileRecord,
} from '../lib/types';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  studioProfile: StudioProfileRecord;
  onOpenStudio: () => void;
  userSignedIn: boolean;
  isAdmin: boolean;
}

export function Footer({
  studioProfile,
  onOpenStudio,
  userSignedIn,
  isAdmin,
}: FooterProps) {
  const socials = [
    { label: 'Facebook', href: studioProfile.facebookUrl, icon: Facebook, color: 'bg-[#1877F2]' },
    { label: 'Instagram', href: studioProfile.instagramUrl, icon: Instagram, color: 'bg-[#E1306C]' },
    { label: 'LinkedIn', href: studioProfile.linkedinUrl, icon: Linkedin, color: 'bg-[#0A66C2]' },
    { label: 'YouTube', href: studioProfile.youtubeUrl, icon: Youtube, color: 'bg-[#FF0000]' },
  ];

  return (
    <footer className="bg-[#001B15] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-white/10">
          {/* Brand Column */}
          <div>
            <BrandLogo showTagline />
            <p className="text-xs text-white/65 leading-relaxed mt-4 max-w-xs">
              Modern WordPress web design, e-commerce websites, branding, and SEO audits tailored for businesses in Karachi and beyond.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-display font-bold text-sm text-white mb-3">Navigation</h3>
            <ul className="space-y-2 text-xs text-white/70">
              {['Home', 'Services', 'Work', 'Plans', 'About', 'Contact'].map((label) => (
                <li key={label}>
                  <a
                    href={`#${label.toLowerCase()}`}
                    className="hover:text-[#A8F000] transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display font-bold text-sm text-white mb-3">Services</h3>
            <ul className="space-y-2 text-xs text-white/70">
              {SERVICE_OPTIONS.map((service) => (
                <li key={service}>
                  <a href="#services" className="hover:text-[#A8F000] transition-colors">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div>
            <h3 className="font-display font-bold text-sm text-white mb-3">Get In Touch</h3>
            <ul className="space-y-2.5 text-xs text-white/75">
              <li className="flex items-center gap-2">
                <Globe className="w-3.5 h-3.5 text-[#A8F000] shrink-0" />
                <a
                  href={STUDIO_CONTACT.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#A8F000] transition-colors"
                >
                  {STUDIO_CONTACT.websiteDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#A8F000] shrink-0" />
                <span>{STUDIO_CONTACT.location}</span>
              </li>
              <li className="flex items-center gap-2">
                <MessageCircle className="w-3.5 h-3.5 text-[#A8F000] shrink-0" />
                <a
                  href={buildWhatsAppUrl(`Hello ${STUDIO_CONTACT.brandName}!`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#A8F000] transition-colors tabular-nums"
                >
                  {STUDIO_CONTACT.whatsappDisplay}
                </a>
              </li>
            </ul>

            {userSignedIn && (
              <button
                type="button"
                onClick={onOpenStudio}
                className="mt-4 text-xs font-semibold text-[#A8F000] hover:underline"
              >
                {isAdmin ? 'Open Studio Dashboard' : 'My Saved Enquiries'}
              </button>
            )}
          </div>
        </div>

        {/* Bottom bar matching reference */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/65">
          <p>© 2026 {STUDIO_CONTACT.brandName}. All Rights Reserved.</p>

          <div className="flex items-center gap-3">
            <span className="text-white/75">Follow Me:</span>
            <div className="flex items-center gap-2">
              {socials.map((s) => {
                const Icon = s.icon;
                const isConfigured = Boolean(s.href);
                if (isConfigured) {
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-white transition-transform hover:scale-110 ${s.color}`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </a>
                  );
                }
                return (
                  <a
                    key={s.label}
                    href="#contact"
                    title={`${s.label} link can be added in Studio Settings`}
                    aria-label={`${s.label} placeholder`}
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-white/85 opacity-80 hover:opacity-100 transition-opacity ${s.color}`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
