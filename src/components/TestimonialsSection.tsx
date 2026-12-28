import { useState } from 'react';
import { Pencil, Quote, Star, UserRound } from 'lucide-react';
import type { TestimonialRecord } from '../lib/types';
import { useReveal } from '../hooks/useReveal';

interface TestimonialsSectionProps {
  testimonials: TestimonialRecord[];
  isAdmin?: boolean;
  onEditTestimonials?: () => void;
}

function TestimonialAvatar({
  avatarUrl,
  clientName,
}: {
  avatarUrl?: string;
  clientName: string;
}) {
  const [failed, setFailed] = useState(false);

  if (avatarUrl && !failed) {
    const needsOuterRingCrop = avatarUrl.includes('Elegant_Green-Ring_Profile_Portrait');
    return (
      <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#A8F000] shrink-0 bg-[#002D22]">
        <img
          src={avatarUrl}
          alt={`${clientName} profile`}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`w-full h-full object-cover ${
            needsOuterRingCrop ? 'object-center scale-[1.18]' : 'object-top'
          }`}
        />
      </div>
    );
  }

  return (
    <div
      className="w-12 h-12 rounded-full bg-[#002D22] text-[#A8F000] border-2 border-[#A8F000]/70 flex items-center justify-center shrink-0"
      aria-hidden="true"
    >
      <UserRound className="w-6 h-6" strokeWidth={1.8} />
    </div>
  );
}

export function TestimonialsSection({
  testimonials,
  isAdmin,
  onEditTestimonials,
}: TestimonialsSectionProps) {
  const { ref, visible } = useReveal<HTMLElement>();
  const items = testimonials.slice(0, 3);
  const hasSamples = items.some((t) => t.isSample);

  return (
    <section
      id="testimonials"
      ref={ref}
      className={`bg-white py-16 sm:py-20 reveal-section ${visible ? 'is-visible' : ''}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center gap-4">
            <span aria-hidden="true" className="hidden sm:block h-[2px] w-10 bg-[#A8F000] rounded-full" />
            <h2 className="font-display font-extrabold text-[clamp(1.85rem,3.3vw,2.5rem)] tracking-tight text-[#151A18] headline-balance">
              What Our <span className="text-[#0B6A26]">Clients Say</span>
            </h2>
            <span aria-hidden="true" className="hidden sm:block h-[2px] w-10 bg-[#A8F000] rounded-full" />
          </div>
          <p className="text-[#4B5551] text-sm sm:text-base mt-2.5">
            {hasSamples
              ? 'Sample testimonials — replace names, photos, and ratings once verified client feedback is supplied.'
              : 'Verified feedback from businesses we have supported'}
          </p>
          {isAdmin && onEditTestimonials && (
            <button
              type="button"
              onClick={onEditTestimonials}
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#002D22] hover:text-[#0B6A26] underline-offset-4 hover:underline"
            >
              <Pencil className="w-3.5 h-3.5" />
              Edit testimonials in Studio Dashboard
            </button>
          )}
        </div>

        {/* 3 equal-height cards in 1 row on desktop, 1 card per row on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {items.map((item) => {
            const starCount =
              !item.isSample && typeof item.rating === 'number'
                ? Math.max(1, Math.min(5, Math.round(item.rating)))
                : !item.isSample
                  ? 5
                  : 0;

            return (
              <article
                key={item.id}
                className="group h-full bg-[#F7F8F6] rounded-2xl p-7 border border-[#002D22]/10 shadow-sm hover:shadow-xl hover:border-[#A8F000] hover:-translate-y-1 transition-all duration-200 flex flex-col"
              >
                {/* Top row: Quote mark + Sample label */}
                <div className="flex items-start justify-between gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-[#002D22] text-[#A8F000] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
                    <Quote className="w-5 h-5" />
                  </div>
                  {item.isSample && (
                    <span className="text-[11px] font-medium text-[#4B5551] tracking-wide">
                      Sample Testimonial
                    </span>
                  )}
                </div>

                {/* Review text */}
                <blockquote className="text-[15px] text-[#151A18] leading-relaxed flex-1 mb-6">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>

                {/* Bottom row: Circular profile photo placeholder, name, category & verified-only 5-star rating */}
                <div className="pt-5 border-t border-[#002D22]/10 flex items-center justify-between gap-3 mt-auto">
                  <div className="flex items-center gap-3 min-w-0">
                    <TestimonialAvatar
                      avatarUrl={item.avatarUrl}
                      clientName={item.clientName}
                    />
                    <div className="min-w-0">
                      <p className="font-display font-bold text-[#151A18] text-sm leading-snug truncate">
                        {item.clientName}
                      </p>
                      <p className="text-xs font-medium text-[#0B6A26] mt-0.5 truncate">
                        {item.clientRole}
                      </p>
                    </div>
                  </div>

                  {/* Show 5-star rating ONLY for verified (non-sample) reviews */}
                  {starCount > 0 ? (
                    <div
                      className="flex items-center gap-0.5 shrink-0"
                      aria-label={`${starCount} out of 5 stars verified rating`}
                    >
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3.5 h-3.5 ${
                            i < starCount
                              ? 'text-[#F59E0B] fill-[#F59E0B]'
                              : 'text-[#151A18]/20'
                          }`}
                        />
                      ))}
                    </div>
                  ) : (
                    <span
                      className="text-[10px] font-medium text-[#4B5551]/80 text-right leading-tight shrink-0"
                      title="Five-star rating displays only once verified client feedback is saved"
                    >
                      Unrated
                      <br />
                      Placeholder
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
