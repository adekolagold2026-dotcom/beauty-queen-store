import { CollectionPiece } from '../types/fashion';

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_fashion_atelier_1797071948418.jpg',
  alt: 'Sunlit Beauty Queen Store studio with tailored wool coat on linen dress form and silk garments on brass rail',
};

export const ATELIER_CRAFTSMANSHIP_IMAGE = {
  src: '/src/assets/images/atelier_craftsmanship_1797071950026.jpg',
  alt: 'Tailor shears resting beside folded navy cashmere wool, chalk pattern markings, and pearl buttons on an oak cutting table',
};

export const COLLECTION_PIECES: CollectionPiece[] = [
  {
    id: 'piece-sorelle-coat',
    code: 'BQS-AW26-01',
    title: 'Sorelle Double-Breasted Overcoat',
    category: 'Outerwear',
    season: 'Autumn / Winter 2026',
    price: 2450,
    currency: 'USD',
    leadTime: '3–4 weeks bespoke',
    fabric: 'Biella 100% virgin wool & cashmere blend (540gsm)',
    origin: 'Cut & hand-finished in London',
    availability: 'Made to Measure',
    description:
      'Architectural storm-flap silhouette featuring horn buttons, full Bemberg cupro lining, and a detachable tonal waist belt shaped for effortless layering.',
    sizingNotes: 'Available in EU 34–48 standard sizing or drafted to individual client measurements.',
    imageSrc: '/src/assets/images/collection_tailored_coat_1797071948991.jpg',
    imageAlt: 'Double-breasted charcoal wool-cashmere overcoat paired with ivory tailored trousers',
  },
  {
    id: 'piece-celeste-gown',
    code: 'BQS-AW26-04',
    title: 'Celeste Bias-Cut Silk Gown',
    category: 'Eveningwear',
    season: 'Autumn / Winter 2026',
    price: 1980,
    currency: 'USD',
    leadTime: '2–3 weeks made to order',
    fabric: '30-momme Como heavyweight mulberry silk satin',
    origin: 'Hand-draped in London',
    availability: 'Ready to Order',
    description:
      'Fluid floor-length evening slip cut on a true 45-degree bias with an understated cowl neckline, delicate French seams, and an open architectural back.',
    sizingNotes: 'Custom hem length and strap adjustments included with every commission.',
    imageSrc: '/src/assets/images/collection_silk_gown_1797071949527.jpg',
    imageAlt: 'Champagne ivory bias-cut mulberry silk evening gown beside an arched studio window',
  },
  {
    id: 'piece-monolith-suit',
    code: 'BQS-AW26-07',
    title: 'Monolith Obsidian Two-Piece Suit',
    category: 'Tailoring',
    season: 'Autumn / Winter 2026',
    price: 2890,
    currency: 'USD',
    leadTime: '4–5 weeks bespoke',
    fabric: 'Super 150s worsted wool barathea with silk-lined lapels',
    origin: 'Full-canvas construction in London',
    availability: 'Bespoke Commission',
    description:
      'Unrestricted tailored two-piece ensemble with hand-padded peak lapels, soft natural shoulder pitch, and double-pleated wide trousers.',
    sizingNotes: 'Drafted individually for womenswear or menswear proportions across two studio fittings.',
    imageSrc: '/src/assets/images/collection_bespoke_suit_1797071950565.jpg',
    imageAlt: 'Obsidian black tailored two-piece wool suits in a limestone gallery space',
  },
  {
    id: 'piece-verona-bridal',
    code: 'BQS-BR26-02',
    title: 'Verona Sculpted Crepe & Organza Cape',
    category: 'Bridal',
    season: 'Bridal Capsule 2026',
    price: 3950,
    currency: 'USD',
    leadTime: '8–10 weeks couture',
    fabric: 'Double-faced Italian silk crepe & architectural silk organza',
    origin: 'Private Couture Atelier',
    availability: 'By Appointment',
    description:
      'Structured column gown accompanied by a removable translucent silk organza shoulder cape with subtle architectural pleats and hand-rolled edges.',
    sizingNotes: 'Includes three private fitting sessions and bespoke veil or train length calibration.',
    imageSrc: '/src/assets/images/collection_bridal_cape_1797071950157.jpg',
    imageAlt: 'Minimalist matte silk crepe bridal gown with sheer structured organza shoulder cape',
  },
];

export const BESPOKE_STAGES = [
  {
    number: '01.',
    title: 'Private Consultation & Brief',
    detail:
      'Share your occasion, silhouette preferences, and timeline via our enquiry form. A senior stylist responds within 24 hours to arrange your in-studio or virtual session.',
  },
  {
    number: '02.',
    title: 'Textile Selection & Pattern Drafting',
    detail:
      'Select from traceable European wools, mulberry silks, and hand-loomed heritage textiles while our patternmakers draft a bespoke paper block and initial calico toile.',
  },
  {
    number: '03.',
    title: 'Basted Fittings & Final Delivery',
    detail:
      'Refine shoulder balance, drape, and hem proportions across two to three dedicated fittings before final hand-finishing, pressing, and garment bag delivery.',
  },
];

export const CLIENT_TESTIMONIALS = [
  {
    quote:
      'Beauty Queen Store drafted my wedding ensemble from two virtual measurements and a single London fitting. Every seam sat effortlessly without a single alteration on arrival.',
    author: 'Amara Okafor',
    role: 'Art Director, Tate Publishing',
    commission: 'Verona Couture Bridal Commission · 2026',
  },
];
