import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { COLLECTION_PIECES } from '../data/collections';
import { CollectionCategory, CollectionPiece } from '../types/fashion';
import { ResilientImage } from './ResilientImage';

interface CollectionShowcaseProps {
  onEnquireForPiece: (piece: CollectionPiece) => void;
}

const CATEGORIES: CollectionCategory[] = ['All', 'Outerwear', 'Eveningwear', 'Tailoring', 'Bridal'];

export function CollectionShowcase({ onEnquireForPiece }: CollectionShowcaseProps) {
  const [selectedCategory, setSelectedCategory] = useState<CollectionCategory>('All');
  const [activePiece, setActivePiece] = useState<CollectionPiece | null>(null);

  useEffect(() => {
    if (!activePiece) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActivePiece(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePiece]);

  const filteredPieces =
    selectedCategory === 'All'
      ? COLLECTION_PIECES
      : COLLECTION_PIECES.filter((piece) => piece.category === selectedCategory);

  const formatPrice = (price: number) =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(price);

  return (
    <section id="collections" className="scroll-mt-20 border-b border-[#E5E5E0] bg-[#FAFAFA]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-16 lg:py-24">
        {/* Section Header + Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#E5E5E0]">
          <div className="max-w-xl">
            <p className="text-xs tracking-wide text-[#5C5C58] mb-2">
              Curated Lookbook <span aria-hidden="true">·</span> Autumn / Winter 2026
            </p>
            <h2 className="font-serif text-3xl lg:text-4xl font-medium text-[#141413] tracking-tight">
              Signature Pieces &amp; Commissions
            </h2>
          </div>

          <div
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F3F3F1] border border-[#E5E5E0]"
            role="tablist"
            aria-label="Filter collection by garment category"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B1D2F] ${
                    isActive
                      ? 'bg-[#141413] text-[#FAFAFA]'
                      : 'text-[#5C5C58] hover:text-[#141413]'
                  }`}
                >
                  {category === 'All' ? 'All Pieces' : category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Lookbook Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredPieces.map((piece) => (
            <article
              key={piece.id}
              className="group flex flex-col justify-between bg-[#FFFFFF] border border-[#E5E5E0] transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div>
                <button
                  type="button"
                  onClick={() => setActivePiece(piece)}
                  className="block w-full aspect-[3/4] overflow-hidden bg-[#F3F3F1] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B1D2F]"
                  aria-label={`Inspect details for ${piece.title}`}
                >
                  <ResilientImage
                    src={piece.imageSrc}
                    alt={piece.imageAlt}
                    fallbackTitle={piece.title}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </button>

                <div className="p-5">
                  {/* Unboxed clean metadata with typographic separator */}
                  <div className="flex items-center gap-2 text-xs text-[#5C5C58] mb-2">
                    <span>{piece.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums font-mono">{piece.code}</span>
                  </div>

                  <h3 className="font-serif text-xl font-medium text-[#141413] leading-snug">
                    {piece.title}
                  </h3>

                  <p className="mt-2 text-sm text-[#5C5C58] line-clamp-2 leading-relaxed">
                    {piece.fabric}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 border-t border-[#E5E5E0]/70 flex items-center justify-between gap-4">
                <div>
                  <span className="text-[15px] font-semibold text-[#141413] tabular-nums block">
                    {formatPrice(piece.price)}
                  </span>
                  <span className="text-xs text-[#5C5C58]">{piece.availability}</span>
                </div>

                <button
                  type="button"
                  onClick={() => onEnquireForPiece(piece)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border border-[#141413] text-[#141413] hover:bg-[#141413] hover:text-[#FAFAFA] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B1D2F]"
                >
                  <span>Enquire</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Garment Detail Quick-View Modal */}
      {activePiece && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="piece-modal-title"
          onClick={() => setActivePiece(null)}
        >
          <div
            className="bg-[#FAFAFA] border border-[#E5E5E0] max-w-3xl w-full grid grid-cols-1 md:grid-cols-12 overflow-hidden max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="md:col-span-6 bg-[#F3F3F1] aspect-[3/4] md:aspect-auto">
              <ResilientImage
                src={activePiece.imageSrc}
                alt={activePiece.imageAlt}
                fallbackTitle={activePiece.title}
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="text-xs text-[#5C5C58] flex items-center gap-2">
                    <span>{activePiece.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{activePiece.code}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActivePiece(null)}
                    className="w-9 h-9 inline-flex items-center justify-center text-[#5C5C58] hover:text-[#141413] hover:bg-[#F3F3F1] transition-colors cursor-pointer"
                    aria-label="Close garment details"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <h3
                  id="piece-modal-title"
                  className="font-serif text-2xl sm:text-3xl font-medium text-[#141413] mt-3"
                >
                  {activePiece.title}
                </h3>

                <p className="mt-2 text-lg font-semibold text-[#141413] tabular-nums">
                  {formatPrice(activePiece.price)}{' '}
                  <span className="text-xs font-normal text-[#5C5C58] ml-1">
                    · {activePiece.leadTime}
                  </span>
                </p>

                <p className="mt-5 text-sm text-[#5C5C58] leading-relaxed">
                  {activePiece.description}
                </p>

                <dl className="mt-6 pt-5 border-t border-[#E5E5E0] space-y-3 text-sm">
                  <div>
                    <dt className="text-xs text-[#5C5C58]">Textile Provenance</dt>
                    <dd className="text-[#141413] font-medium mt-0.5">{activePiece.fabric}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#5C5C58]">Construction</dt>
                    <dd className="text-[#141413] font-medium mt-0.5">{activePiece.origin}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#5C5C58]">Sizing &amp; Fit</dt>
                    <dd className="text-[#141413] mt-0.5">{activePiece.sizingNotes}</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-8 pt-5 border-t border-[#E5E5E0] flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const selected = activePiece;
                    setActivePiece(null);
                    onEnquireForPiece(selected);
                  }}
                  className="flex-1 py-3 px-5 text-sm font-medium bg-[#141413] text-[#FAFAFA] hover:bg-[#6B1D2F] transition-colors whitespace-nowrap cursor-pointer"
                >
                  Enquire About This Piece
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
