import {
  CreditCard,
  Globe,
  Palette,
  ShoppingCart,
  TrendingUp,
  UtensilsCrossed,
} from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

const SERVICES = [
  {
    title: 'WordPress Web Design',
    description: 'Professional, responsive business websites.',
    icon: Globe,
    iconTint: 'text-[#0B6FA4] bg-[#0B6FA4]/10',
  },
  {
    title: 'E-Commerce Websites',
    description: 'Fully functional online stores with shopping cart and checkout.',
    icon: ShoppingCart,
    iconTint: 'text-[#002D22] bg-[#002D22]/8',
  },
  {
    title: 'Graphic Design',
    description: 'Professional brand identity and marketing graphics.',
    icon: Palette,
    iconTint: 'text-[#003E2E] bg-[#A8F000]/25',
  },
  {
    title: 'Business Cards',
    description: 'Creative and memorable business card designs.',
    icon: CreditCard,
    iconTint: 'text-[#154360] bg-[#154360]/10',
  },
  {
    title: 'Hotel & Restaurant Menus',
    description: 'Attractive digital and printable restaurant menus.',
    icon: UtensilsCrossed,
    iconTint: 'text-[#1E2924] bg-[#1E2924]/8',
  },
  {
    title: 'SEO & Website Audit',
    description: 'Website analysis and improvement recommendations.',
    icon: TrendingUp,
    iconTint: 'text-[#002D22] bg-[#A8F000]/25',
  },
] as const;

export function ServicesSection() {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      id="services"
      ref={ref}
      className={`bg-[#F7F8F6] pt-12 sm:pt-16 pb-16 sm:pb-20 reveal-section ${visible ? 'is-visible' : ''}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading matching reference accent lines */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <div className="flex items-center justify-center gap-4">
            <span aria-hidden="true" className="hidden sm:block h-[2px] w-10 bg-[#A8F000] rounded-full" />
            <h2 className="font-display font-extrabold text-[clamp(1.9rem,3.4vw,2.65rem)] tracking-tight text-[#151A18] headline-balance">
              My <span className="text-[#0B6A26]">Services</span>
            </h2>
            <span aria-hidden="true" className="hidden sm:block h-[2px] w-10 bg-[#A8F000] rounded-full" />
          </div>
          <p className="text-[#4B5551] text-base mt-2.5">
            Creative and result-driven solutions for your business
          </p>
        </div>

        {/* Six Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 sm:gap-5">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.title}
                className="group bg-white rounded-2xl p-6 text-center border border-[#151A18]/8 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#A8F000] hover:shadow-lg flex flex-col items-center"
              >
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-4 transition-transform duration-200 group-hover:scale-110 ${service.iconTint}`}
                >
                  <Icon className="w-7 h-7" strokeWidth={1.9} />
                </div>
                <h3 className="font-display font-bold text-[#151A18] text-[15px] leading-snug mb-2">
                  {service.title}
                </h3>
                <p className="text-[#4B5551] text-[13px] leading-relaxed">
                  {service.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
