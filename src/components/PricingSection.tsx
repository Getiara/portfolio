import { Check, Crown, Gem, Rocket } from 'lucide-react';
import {
  buildWhatsAppUrl,
  PRICING_PLANS,
  STUDIO_CONTACT,
  type BudgetOption,
} from '../lib/types';
import { useReveal } from '../hooks/useReveal';

interface PricingSectionProps {
  onSelectPlanForForm: (budget: BudgetOption) => void;
}

const PLAN_ICONS = {
  starter: { icon: Rocket, color: 'text-[#0B6FA4] bg-[#0B6FA4]/10' },
  business: { icon: Gem, color: 'text-[#006B2E] bg-[#A8F000]/30' },
  premium: { icon: Crown, color: 'text-[#C2860A] bg-[#F5B014]/15' },
} as const;

export function PricingSection({ onSelectPlanForForm }: PricingSectionProps) {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      id="plans"
      ref={ref}
      className={`bg-[#F7F8F6] pt-12 sm:pt-16 pb-16 sm:pb-20 reveal-section ${visible ? 'is-visible' : ''}`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-display font-extrabold text-[clamp(1.9rem,3.4vw,2.65rem)] tracking-tight text-[#151A18] headline-balance">
            Our <span className="text-[#0B6A26]">Packages</span>
          </h2>
          <p className="text-[#4B5551] text-base mt-2">
            Flexible plans for every business need
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {PRICING_PLANS.map((plan) => {
            const iconMeta = PLAN_ICONS[plan.id as keyof typeof PLAN_ICONS] ?? PLAN_ICONS.starter;
            const Icon = iconMeta.icon;
            const whatsappHref = buildWhatsAppUrl(
              `Hello ${STUDIO_CONTACT.brandName}! I am interested in the ${plan.name} (${plan.priceLabel}). Please share the next steps and timeline.`,
            );

            return (
              <article
                key={plan.id}
                className={`relative bg-white rounded-2xl p-7 flex flex-col transition-all duration-200 hover:-translate-y-1 ${
                  plan.popular
                    ? 'border-2 border-[#39A800] shadow-xl lg:scale-[1.02]'
                    : 'border border-[#151A18]/10 shadow-sm hover:border-[#A8F000] hover:shadow-lg'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-px right-5 bg-[#209B26] text-white font-display font-bold text-[11px] px-4 py-1 rounded-b-lg tracking-wide">
                    Most Popular
                  </div>
                )}

                <div className="flex items-start gap-3.5 mb-5">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${iconMeta.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-display font-extrabold text-[#151A18] text-xl leading-tight">
                      {plan.name}
                    </h3>
                    <p className="text-[#4B5551] text-[13px] mt-0.5">{plan.subtitle}</p>
                  </div>
                </div>

                <div className="mb-6 pb-5 border-b border-[#151A18]/8">
                  <p className="font-display font-extrabold text-[#151A18] text-3xl sm:text-[34px] tracking-tight tabular-nums">
                    {plan.priceLabel}
                  </p>
                </div>

                <ul className="space-y-3 mb-7 flex-1">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-[14px] text-[#28322E]">
                      <Check className="w-4 h-4 text-[#209B26] shrink-0 mt-0.5" strokeWidth={2.6} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-col gap-2.5">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full inline-flex items-center justify-center py-3 px-5 rounded-full font-display font-bold text-sm transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#002D22] ${
                      plan.popular
                        ? 'bg-[#209B26] hover:bg-[#19801F] text-white shadow-md'
                        : 'bg-white hover:bg-[#002D22] text-[#151A18] hover:text-white border border-[#151A18]/25 hover:border-[#002D22]'
                    }`}
                  >
                    {plan.ctaLabel}
                  </a>
                  <button
                    type="button"
                    onClick={() => onSelectPlanForForm(plan.budgetValue)}
                    className="text-xs font-medium text-[#4B5551] hover:text-[#002D22] underline-offset-4 hover:underline transition-colors py-1"
                  >
                    Or send enquiry for this plan
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
