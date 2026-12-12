import {
  ATELIER_CRAFTSMANSHIP_IMAGE,
  BESPOKE_STAGES,
  CLIENT_TESTIMONIALS,
} from '../data/collections';
import { ResilientImage } from './ResilientImage';

interface AtelierSectionProps {
  onEnquireClick: () => void;
}

export function AtelierSection({ onEnquireClick }: AtelierSectionProps) {
  const testimonial = CLIENT_TESTIMONIALS[0];

  return (
    <section id="bespoke" className="scroll-mt-20 border-b border-[#E5E5E0] bg-[#F3F3F1]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left: Craftsmanship Visual + Quantified Turnaround Strip */}
          <div id="atelier" className="scroll-mt-20 lg:col-span-6 flex flex-col justify-between gap-8">
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#FAFAFA] border border-[#E5E5E0]">
              <ResilientImage
                src={ATELIER_CRAFTSMANSHIP_IMAGE.src}
                alt={ATELIER_CRAFTSMANSHIP_IMAGE.alt}
                fallbackTitle="Bespoke Atelier Table"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-[#E5E5E0]">
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-medium text-[#141413] tabular-nums">
                  24 hrs
                </p>
                <p className="text-xs text-[#5C5C58] mt-1">Stylist response on all enquiries</p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-medium text-[#141413] tabular-nums">
                  14 days
                </p>
                <p className="text-xs text-[#5C5C58] mt-1">First calico toile turnaround</p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-medium text-[#141413] tabular-nums">
                  3 fittings
                </p>
                <p className="text-xs text-[#5C5C58] mt-1">Included per bespoke commission</p>
              </div>
            </div>
          </div>

          {/* Right: Editorial Process & Attributable Testimonial */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-xs tracking-wide text-[#5C5C58] mb-2">
                Bespoke Commission Process <span aria-hidden="true">·</span> Made to Measure
              </p>
              <h2 className="font-serif text-3xl lg:text-4xl font-medium text-[#141413] tracking-tight">
                From individual measurement to finished garment
              </h2>

              <div className="mt-8 divide-y divide-[#E5E5E0] border-t border-b border-[#E5E5E0]">
                {BESPOKE_STAGES.map((stage) => (
                  <div key={stage.number} className="py-5">
                    <h3 className="text-base font-semibold text-[#141413]">
                      <span className="font-mono text-xs text-[#6B1D2F] mr-2.5 tabular-nums">
                        {stage.number}
                      </span>
                      {stage.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#5C5C58] leading-relaxed max-w-[62ch]">
                      {stage.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Attributable Client Testimonial adjacent to Bespoke Claims */}
            <div className="mt-8 pt-6">
              <blockquote className="text-[#141413] leading-relaxed italic font-serif text-lg">
                “{testimonial.quote}”
              </blockquote>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
                <div className="text-xs text-[#5C5C58]">
                  <span className="font-semibold text-[#141413]">{testimonial.author}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{testimonial.role}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{testimonial.commission}</span>
                </div>

                <button
                  type="button"
                  onClick={onEnquireClick}
                  className="text-xs font-medium text-[#6B1D2F] hover:text-[#141413] underline underline-offset-4 whitespace-nowrap cursor-pointer"
                >
                  Begin Your Commission
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
