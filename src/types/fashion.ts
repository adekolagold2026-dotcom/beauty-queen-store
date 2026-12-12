export type CollectionCategory = 'All' | 'Outerwear' | 'Eveningwear' | 'Tailoring' | 'Bridal';

export interface CollectionPiece {
  id: string;
  code: string;
  title: string;
  category: Exclude<CollectionCategory, 'All'>;
  season: string;
  price: number;
  currency: string;
  leadTime: string;
  fabric: string;
  origin: string;
  availability: string;
  description: string;
  sizingNotes: string;
  imageSrc: string;
  imageAlt: string;
}

export type EnquiryCategory =
  | 'Bespoke Tailoring'
  | 'Bridal & Occasionwear'
  | 'Ready-to-Wear Order'
  | 'Wholesale & Stockist'
  | 'Press & Styling Pull';

export type ConsultationMode =
  | 'In-Studio Fitting (London)'
  | 'In-Studio Fitting (Lagos)'
  | 'Virtual Video Consultation'
  | 'Direct Order / Measurement Sheet';

export type PreferredContactMethod = 'Email' | 'Phone Call' | 'WhatsApp';

export type BudgetRange =
  | '$800 – $1,800'
  | '$1,800 – $3,500'
  | '$3,500 – $6,500'
  | '$6,500+'
  | 'Prefer to Discuss';

export type EnquiryStatus = 'New' | 'Consultation Scheduled' | 'In Production' | 'Archived';

export interface EnquiryFormData {
  fullName: string;
  email: string;
  phone: string;
  preferredContact: PreferredContactMethod;
  cityCountry: string;
  category: EnquiryCategory;
  interestedPiece: string;
  consultationMode: ConsultationMode;
  preferredDate: string;
  budgetRange: BudgetRange;
  sizingPreference: string;
  message: string;
}

export interface SubmittedEnquiry extends EnquiryFormData {
  id: string;
  referenceCode: string;
  submittedAt: string;
  status: EnquiryStatus;
}
