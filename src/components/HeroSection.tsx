import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/collections';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onEnquireClick: () => void;
  onExploreCollections: () => void;
}

const ATELIER_HIGHLIGHTS = [
  {
    index: '01.',
    title: 'Bespoke Tailoring',
    detail: '4–5 weeks individual pattern & canvas construction',
  },
  {
    index: '02.',
    title: 'Private Bridal',
    detail: '3 studio fittings · custom veil & cape draping',
  },
  {
    index: '03.',
    title: 'Traceable Textiles',
    detail: 'Biella cashmere, Como silk & heritage weaves',
  },
  {
    index: '04.',
    title: 'Global Consultations',
    detail: 'London Mayfair, Lagos Victoria Island & virtual',
  },
];

export function HeroSection({ onEnquireClick, onExploreCollections }: HeroSectionProps) {
  return (
    <section id="top" className="scroll-mt-20 border-b border-[#E5E5E0]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 pt-10 pb-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs tracking-wide text-[#5C5C58] mb-5">
                London &amp; Lagos Atelier <span aria-hidden="true">·</span> Autumn / Winter 2026
              </p>

              <h1 className="font-serif font-medium text-[#141413] leading-[1.08] tracking-tight text-[clamp(2.35rem,4vw,3.75rem)] max-w-xl">
                Tailored silhouettes shaped for quiet permanence
              </h1>

              <p className="mt-6 text-base text-[#5C5C58] leading-relaxed max-w-[52ch]">
                Beauty Queen Store crafts small-batch ready-to-wear, made-to-measure tailoring, and
                private bridal commissions. Submit an enquiry to request lookbook pricing, fabric
                swatches, or a private fitting appointment.
              </p>
            </div>

            <div className="mt-10 pt-8 border-t border-[#E5E5E0] flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={onEnquireClick}
                className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-medium bg-[#141413] text-[#FAFAFA] hover:bg-[#6B1D2F] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B1D2F] focus-visible:ring-offset-2"
              >
                <span>Submit a Client Enquiry</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onExploreCollections}
                className="inline-flex items-center py-2 text-sm font-medium text-[#141413] hover:text-[#6B1D2F] underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Explore Seasonal Pieces
              </button>
            </div>
          </div>

          {/* Right Editorial Photography */}
          <div className="lg:col-span-7">
            <div className="relative w-full aspect-[16/10] lg:aspect-auto lg:h-full min-h-[340px] lg:min-h-[500px] overflow-hidden bg-[#F3F3F1] border border-[#E5E5E0]">
              <ResilientImage
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                fallbackTitle="Beauty Queen Store Studio"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Architectural Strip Below Hero Split */}
        <div className="mt-12 pt-8 border-t border-[#E5E5E0] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {ATELIER_HIGHLIGHTS.map((item) => (
            <div key={item.index} className="space-y-1.5">
              <p className="text-sm font-semibold text-[#141413] tabular-nums">
                <span className="font-mono text-xs text-[#6B1D2F] mr-2">{item.index}</span>
                {item.title}
              </p>
              <p className="text-sm text-[#5C5C58] leading-snug">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
