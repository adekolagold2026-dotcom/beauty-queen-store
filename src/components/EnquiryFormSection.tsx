import { useEffect, useState, FormEvent, RefObject } from 'react';
import { AlertCircle, CheckCircle2, ClipboardCheck, Copy, FileText } from 'lucide-react';
import { COLLECTION_PIECES } from '../data/collections';
import {
  BudgetRange,
  ConsultationMode,
  EnquiryCategory,
  EnquiryFormData,
  PreferredContactMethod,
  SubmittedEnquiry,
} from '../types/fashion';

interface EnquiryFormSectionProps {
  preselectedPieceTitle: string | null;
  formTriggerNonce: number;
  onClearPreselectedPiece: () => void;
  onSubmitEnquiry: (data: EnquiryFormData) => SubmittedEnquiry;
  savedCount: number;
  onOpenLedger: () => void;
  nameInputRef: RefObject<HTMLInputElement | null>;
}

const ENQUIRY_CATEGORIES: EnquiryCategory[] = [
  'Bespoke Tailoring',
  'Bridal & Occasionwear',
  'Ready-to-Wear Order',
  'Wholesale & Stockist',
  'Press & Styling Pull',
];

const CONSULTATION_MODES: ConsultationMode[] = [
  'In-Studio Fitting (London)',
  'In-Studio Fitting (Lagos)',
  'Virtual Video Consultation',
  'Direct Order / Measurement Sheet',
];

const CONTACT_METHODS: PreferredContactMethod[] = ['Email', 'Phone Call', 'WhatsApp'];

const BUDGET_RANGES: BudgetRange[] = [
  '$800 – $1,800',
  '$1,800 – $3,500',
  '$3,500 – $6,500',
  '$6,500+',
  'Prefer to Discuss',
];

const SIZING_OPTIONS = [
  'Custom Bespoke Measurements',
  'EU 34 / US 2 (XS)',
  'EU 36–38 / US 4–6 (S)',
  'EU 40–42 / US 8–10 (M)',
  'EU 44–46 / US 12–14 (L)',
  'Menswear Tailored (46–54)',
  'Need Sizing Guidance',
];

const INITIAL_FORM_STATE: EnquiryFormData = {
  fullName: '',
  email: '',
  phone: '',
  preferredContact: 'Email',
  cityCountry: '',
  category: 'Bespoke Tailoring',
  interestedPiece: 'General Collection / Multiple Pieces',
  consultationMode: 'In-Studio Fitting (London)',
  preferredDate: '',
  budgetRange: '$1,800 – $3,500',
  sizingPreference: 'Custom Bespoke Measurements',
  message: '',
};

type FormErrors = Partial<Record<keyof EnquiryFormData, string>>;

export function EnquiryFormSection({
  preselectedPieceTitle,
  formTriggerNonce,
  onClearPreselectedPiece,
  onSubmitEnquiry,
  savedCount,
  onOpenLedger,
  nameInputRef,
}: EnquiryFormSectionProps) {
  const [form, setForm] = useState<EnquiryFormData>(INITIAL_FORM_STATE);
  const [errors, setErrors] = useState<FormErrors>({});
  const [receipt, setReceipt] = useState<SubmittedEnquiry | null>(null);
  const [copiedRef, setCopiedRef] = useState(false);

  useEffect(() => {
    if (formTriggerNonce > 0) {
      setReceipt(null);
      setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 360);
    }
  }, [formTriggerNonce, nameInputRef]);

  useEffect(() => {
    if (preselectedPieceTitle) {
      const matchedPiece = COLLECTION_PIECES.find((p) => p.title === preselectedPieceTitle);
      setReceipt(null);
      setForm((prev) => ({
        ...prev,
        interestedPiece: preselectedPieceTitle,
        category:
          matchedPiece?.category === 'Bridal'
            ? 'Bridal & Occasionwear'
            : matchedPiece?.category === 'Tailoring'
              ? 'Bespoke Tailoring'
              : 'Ready-to-Wear Order',
      }));
    }
  }, [preselectedPieceTitle, formTriggerNonce]);

  const validate = (data: EnquiryFormData): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!data.fullName.trim() || data.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email.trim() || !emailRegex.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address so our stylist can reply.';
    }

    const digitsOnly = data.phone.replace(/[^\d]/g, '');
    if (!data.phone.trim() || digitsOnly.length < 7) {
      nextErrors.phone = 'Please provide a valid phone or WhatsApp number (min. 7 digits).';
    }

    if (!data.cityCountry.trim()) {
      nextErrors.cityCountry = 'Please enter your city and country for studio or shipping coordination.';
    }

    if (data.preferredDate) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const selected = new Date(data.preferredDate + 'T00:00:00');
      if (selected < today) {
        nextErrors.preferredDate = 'Preferred date cannot be in the past.';
      }
    }

    if (!data.message.trim() || data.message.trim().length < 15) {
      nextErrors.message =
        'Please share a brief note about your enquiry, occasion, or desired timeline (min. 15 characters).';
    } else if (data.message.length > 1000) {
      nextErrors.message = 'Enquiry message must be 1,000 characters or fewer.';
    }

    return nextErrors;
  };

  const handleFieldChange = <K extends keyof EnquiryFormData>(
    field: K,
    value: EnquiryFormData[K],
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(form);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstErrorKey = Object.keys(validationErrors)[0];
      const firstErrorEl = document.getElementById(firstErrorKey);
      if (firstErrorEl) {
        firstErrorEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        firstErrorEl.focus({ preventScroll: true });
      }
      return;
    }

    const saved = onSubmitEnquiry({
      ...form,
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      cityCountry: form.cityCountry.trim(),
      message: form.message.trim(),
    });

    setReceipt(saved);
    setErrors({});
    onClearPreselectedPiece();
    setForm(INITIAL_FORM_STATE);
  };

  const handleCopyReference = async () => {
    if (!receipt) return;
    try {
      await navigator.clipboard.writeText(receipt.referenceCode);
      setCopiedRef(true);
      setTimeout(() => setCopiedRef(false), 2500);
    } catch {
      setCopiedRef(false);
    }
  };

  const now = new Date();
  const minDateString = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

  return (
    <section id="enquiry-form" className="scroll-mt-20 bg-[#FAFAFA] border-b border-[#E5E5E0]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Studio Contact Details & Enquiry Ledger Access */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-10">
            <div>
              <p className="text-xs tracking-wide text-[#5C5C58] mb-2">
                Client Concierge <span aria-hidden="true">·</span> Direct Enquiries
              </p>
              <h2 className="font-serif text-3xl lg:text-4xl font-medium text-[#141413] tracking-tight">
                Make a Private Enquiry
              </h2>
              <p className="mt-4 text-sm text-[#5C5C58] leading-relaxed">
                Whether commissioning a bespoke suit, reserving a seasonal runway piece, or
                requesting wholesale terms, complete the form with your details and our client
                relations director will respond within one business day.
              </p>

              <div className="mt-8 pt-8 border-t border-[#E5E5E0] space-y-6 text-sm">
                <div>
                  <h3 className="font-semibold text-[#141413]">London Mayfair Atelier</h3>
                  <p className="text-[#5C5C58] mt-1">18 Mount Street, Mayfair, London W1K 2TH</p>
                  <p className="text-xs text-[#5C5C58] mt-1 tabular-nums">
                    Tue – Sat · 10:00 – 18:30 GMT
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#141413]">Lagos Victoria Island Salon</h3>
                  <p className="text-[#5C5C58] mt-1">14 Adeola Odeku Street, Victoria Island, Lagos</p>
                  <p className="text-xs text-[#5C5C58] mt-1 tabular-nums">
                    Mon – Sat · 09:30 – 18:00 WAT
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#141413]">Direct Store Contact</h3>
                  <div className="mt-1.5 space-y-1 text-sm">
                    <p className="text-[#5C5C58]">
                      Email:{' '}
                      <a
                        href="mailto:concierge@beautyqueenstore.com"
                        className="text-[#141413] font-medium hover:text-[#6B1D2F] underline underline-offset-4 transition-colors"
                      >
                        concierge@beautyqueenstore.com
                      </a>
                    </p>
                    <p className="text-[#5C5C58] tabular-nums">
                      Phone (London):{' '}
                      <a
                        href="tel:+442079460418"
                        className="text-[#141413] font-medium hover:text-[#6B1D2F] underline underline-offset-4 transition-colors"
                      >
                        +44 20 7946 0418
                      </a>
                    </p>
                    <p className="text-[#5C5C58] tabular-nums">
                      Phone (Lagos):{' '}
                      <a
                        href="tel:+2348095550148"
                        className="text-[#141413] font-medium hover:text-[#6B1D2F] underline underline-offset-4 transition-colors"
                      >
                        +234 809 555 0148
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Client Enquiry Ledger Trigger */}
            <div className="p-5 bg-[#F3F3F1] border border-[#E5E5E0]">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-[#141413]">Submitted Enquiries Ledger</p>
                  <p className="text-xs text-[#5C5C58] mt-1">
                    Review saved customer requests, update consultation statuses, or export records.
                  </p>
                </div>
                <span className="font-mono text-sm font-medium text-[#141413] tabular-nums shrink-0">
                  {savedCount}
                </span>
              </div>
              <button
                type="button"
                onClick={onOpenLedger}
                className="mt-4 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium border border-[#141413] text-[#141413] bg-[#FAFAFA] hover:bg-[#141413] hover:text-[#FAFAFA] transition-colors cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Open Enquiries Ledger ({savedCount})</span>
              </button>
            </div>
          </div>

          {/* Right Column: Customer Enquiry Form OR Confirmation Receipt */}
          <div className="lg:col-span-8">
            {receipt ? (
              <div
                className="bg-[#FFFFFF] border border-[#E5E5E0] p-8 sm:p-10"
                role="status"
                aria-live="polite"
              >
                <div className="flex items-start gap-3 pb-6 border-b border-[#E5E5E0]">
                  <CheckCircle2
                    className="w-6 h-6 text-[#1B4332] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-medium text-[#1B4332]">
                      Enquiry Received &amp; Logged
                    </p>
                    <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#141413] mt-1">
                      Thank you, {receipt.fullName}
                    </h3>
                    <p className="text-sm text-[#5C5C58] mt-2">
                      Your fashion enquiry has been recorded. Our atelier concierge will reach out
                      via <span className="font-medium text-[#141413]">{receipt.preferredContact}</span>{' '}
                      within 24 hours.
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 p-4 bg-[#F3F3F1] border border-[#E5E5E0]">
                  <div>
                    <span className="text-xs text-[#5C5C58] block">Enquiry Reference</span>
                    <span className="font-mono text-base font-medium text-[#141413] tabular-nums">
                      {receipt.referenceCode}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyReference}
                    className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium border border-[#E5E5E0] bg-[#FFFFFF] text-[#141413] hover:border-[#141413] transition-colors cursor-pointer"
                  >
                    {copiedRef ? (
                      <>
                        <ClipboardCheck className="w-3.5 h-3.5 text-[#1B4332]" aria-hidden="true" />
                        <span>Reference Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy Reference</span>
                      </>
                    )}
                  </button>
                </div>

                <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 text-sm border-b border-[#E5E5E0] pb-6">
                  <div>
                    <dt className="text-xs text-[#5C5C58]">Contact Details</dt>
                    <dd className="text-[#141413] mt-0.5">{receipt.email}</dd>
                    <dd className="text-[#5C5C58] tabular-nums">{receipt.phone}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#5C5C58]">Location</dt>
                    <dd className="text-[#141413] mt-0.5">{receipt.cityCountry}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#5C5C58]">Enquiry Category &amp; Piece</dt>
                    <dd className="text-[#141413] font-medium mt-0.5">{receipt.category}</dd>
                    <dd className="text-[#5C5C58]">{receipt.interestedPiece}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#5C5C58]">Consultation &amp; Sizing</dt>
                    <dd className="text-[#141413] mt-0.5">{receipt.consultationMode}</dd>
                    <dd className="text-[#5C5C58]">
                      {receipt.sizingPreference}
                      {receipt.preferredDate ? ` · Target: ${receipt.preferredDate}` : ''}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-[#5C5C58]">Client Brief</dt>
                    <dd className="text-[#141413] mt-1 leading-relaxed">{receipt.message}</dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setReceipt(null)}
                    className="px-5 py-2.5 text-sm font-medium bg-[#141413] text-[#FAFAFA] hover:bg-[#6B1D2F] transition-colors cursor-pointer"
                  >
                    Submit Another Enquiry
                  </button>
                  <button
                    type="button"
                    onClick={onOpenLedger}
                    className="px-5 py-2.5 text-sm font-medium border border-[#E5E5E0] text-[#141413] hover:border-[#141413] transition-colors cursor-pointer"
                  >
                    View in Enquiries Ledger
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-[#FFFFFF] border border-[#E5E5E0] p-6 sm:p-10 space-y-8"
              >
                {preselectedPieceTitle && (
                  <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-[#F3F3F1] border border-[#E5E5E0] text-sm">
                    <p className="text-[#141413]">
                      Enquiring about:{' '}
                      <span className="font-semibold">{preselectedPieceTitle}</span>
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        onClearPreselectedPiece();
                        handleFieldChange('interestedPiece', 'General Collection / Multiple Pieces');
                      }}
                      className="text-xs text-[#5C5C58] hover:text-[#141413] underline underline-offset-4 cursor-pointer"
                    >
                      Clear selection
                    </button>
                  </div>
                )}

                {/* Part 1: Personal Contact Details */}
                <div>
                  <h3 className="text-sm font-semibold text-[#141413] pb-3 border-b border-[#E5E5E0]">
                    01. Customer Contact Details
                  </h3>

                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="fullName" className="block text-xs font-medium text-[#141413] mb-1.5">
                        Full Name <span className="text-[#6B1D2F]">*</span>
                      </label>
                      <input
                        ref={nameInputRef}
                        id="fullName"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        placeholder="e.g. Chidinma Adeyemi"
                        value={form.fullName}
                        onChange={(e) => handleFieldChange('fullName', e.target.value)}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                        className={`w-full px-3.5 py-2.5 text-sm bg-[#FAFAFA] border text-[#141413] placeholder:text-[#5C5C58]/60 focus:outline-none focus:bg-[#FFFFFF] transition-colors ${
                          errors.fullName
                            ? 'border-[#991B1B] focus:border-[#991B1B]'
                            : 'border-[#E5E5E0] focus:border-[#141413]'
                        }`}
                      />
                      {errors.fullName && (
                        <p
                          id="fullName-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-[#991B1B]"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.fullName}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-xs font-medium text-[#141413] mb-1.5">
                        Email Address <span className="text-[#6B1D2F]">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="name@example.com"
                        value={form.email}
                        onChange={(e) => handleFieldChange('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                        className={`w-full px-3.5 py-2.5 text-sm bg-[#FAFAFA] border text-[#141413] placeholder:text-[#5C5C58]/60 focus:outline-none focus:bg-[#FFFFFF] transition-colors ${
                          errors.email
                            ? 'border-[#991B1B] focus:border-[#991B1B]'
                            : 'border-[#E5E5E0] focus:border-[#141413]'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="email-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-[#991B1B]"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-xs font-medium text-[#141413] mb-1.5">
                        Phone or WhatsApp Number <span className="text-[#6B1D2F]">*</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="+44 7700 900123"
                        value={form.phone}
                        onChange={(e) => handleFieldChange('phone', e.target.value)}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'phone-error' : undefined}
                        className={`w-full px-3.5 py-2.5 text-sm bg-[#FAFAFA] border text-[#141413] tabular-nums placeholder:text-[#5C5C58]/60 focus:outline-none focus:bg-[#FFFFFF] transition-colors ${
                          errors.phone
                            ? 'border-[#991B1B] focus:border-[#991B1B]'
                            : 'border-[#E5E5E0] focus:border-[#141413]'
                        }`}
                      />
                      {errors.phone && (
                        <p
                          id="phone-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-[#991B1B]"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="cityCountry" className="block text-xs font-medium text-[#141413] mb-1.5">
                        City &amp; Country <span className="text-[#6B1D2F]">*</span>
                      </label>
                      <input
                        id="cityCountry"
                        name="cityCountry"
                        type="text"
                        placeholder="e.g. London, United Kingdom"
                        value={form.cityCountry}
                        onChange={(e) => handleFieldChange('cityCountry', e.target.value)}
                        aria-invalid={Boolean(errors.cityCountry)}
                        aria-describedby={errors.cityCountry ? 'cityCountry-error' : undefined}
                        className={`w-full px-3.5 py-2.5 text-sm bg-[#FAFAFA] border text-[#141413] placeholder:text-[#5C5C58]/60 focus:outline-none focus:bg-[#FFFFFF] transition-colors ${
                          errors.cityCountry
                            ? 'border-[#991B1B] focus:border-[#991B1B]'
                            : 'border-[#E5E5E0] focus:border-[#141413]'
                        }`}
                      />
                      {errors.cityCountry && (
                        <p
                          id="cityCountry-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-[#991B1B]"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.cityCountry}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-5">
                    <span className="block text-xs font-medium text-[#141413] mb-2">
                      Preferred Contact Method
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {CONTACT_METHODS.map((method) => {
                        const active = form.preferredContact === method;
                        return (
                          <button
                            key={method}
                            type="button"
                            onClick={() => handleFieldChange('preferredContact', method)}
                            className={`px-4 py-2 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                              active
                                ? 'bg-[#141413] text-[#FAFAFA] border-[#141413]'
                                : 'bg-[#FAFAFA] text-[#5C5C58] border-[#E5E5E0] hover:border-[#141413] hover:text-[#141413]'
                            }`}
                          >
                            {method}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Part 2: Garment & Commission Specifications */}
                <div>
                  <h3 className="text-sm font-semibold text-[#141413] pb-3 border-b border-[#E5E5E0]">
                    02. Garment &amp; Consultation Specifications
                  </h3>

                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="category" className="block text-xs font-medium text-[#141413] mb-1.5">
                        Enquiry Type
                      </label>
                      <select
                        id="category"
                        name="category"
                        value={form.category}
                        onChange={(e) =>
                          handleFieldChange('category', e.target.value as EnquiryCategory)
                        }
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAFA] border border-[#E5E5E0] text-[#141413] focus:outline-none focus:border-[#141413] focus:bg-[#FFFFFF]"
                      >
                        {ENQUIRY_CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="interestedPiece" className="block text-xs font-medium text-[#141413] mb-1.5">
                        Collection Piece or Silhouette
                      </label>
                      <select
                        id="interestedPiece"
                        name="interestedPiece"
                        value={form.interestedPiece}
                        onChange={(e) => handleFieldChange('interestedPiece', e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAFA] border border-[#E5E5E0] text-[#141413] focus:outline-none focus:border-[#141413] focus:bg-[#FFFFFF]"
                      >
                        <option value="General Collection / Multiple Pieces">
                          General Collection / Multiple Pieces
                        </option>
                        {COLLECTION_PIECES.map((piece) => (
                          <option key={piece.id} value={piece.title}>
                            {piece.title} ({piece.code})
                          </option>
                        ))}
                        <option value="Custom Bespoke Design Brief">
                          Custom Bespoke Design Brief
                        </option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="consultationMode" className="block text-xs font-medium text-[#141413] mb-1.5">
                        Consultation Preference
                      </label>
                      <select
                        id="consultationMode"
                        name="consultationMode"
                        value={form.consultationMode}
                        onChange={(e) =>
                          handleFieldChange('consultationMode', e.target.value as ConsultationMode)
                        }
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAFA] border border-[#E5E5E0] text-[#141413] focus:outline-none focus:border-[#141413] focus:bg-[#FFFFFF]"
                      >
                        {CONSULTATION_MODES.map((mode) => (
                          <option key={mode} value={mode}>
                            {mode}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="preferredDate" className="block text-xs font-medium text-[#141413] mb-1.5">
                        Preferred Fitting or Event Date
                      </label>
                      <input
                        id="preferredDate"
                        name="preferredDate"
                        type="date"
                        min={minDateString}
                        value={form.preferredDate}
                        onChange={(e) => handleFieldChange('preferredDate', e.target.value)}
                        aria-invalid={Boolean(errors.preferredDate)}
                        aria-describedby={errors.preferredDate ? 'preferredDate-error' : undefined}
                        className={`w-full px-3.5 py-2.5 text-sm bg-[#FAFAFA] border text-[#141413] tabular-nums focus:outline-none focus:bg-[#FFFFFF] ${
                          errors.preferredDate
                            ? 'border-[#991B1B] focus:border-[#991B1B]'
                            : 'border-[#E5E5E0] focus:border-[#141413]'
                        }`}
                      />
                      {errors.preferredDate && (
                        <p
                          id="preferredDate-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-[#991B1B]"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.preferredDate}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="sizingPreference" className="block text-xs font-medium text-[#141413] mb-1.5">
                        Sizing &amp; Fit Preference
                      </label>
                      <select
                        id="sizingPreference"
                        name="sizingPreference"
                        value={form.sizingPreference}
                        onChange={(e) => handleFieldChange('sizingPreference', e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAFA] border border-[#E5E5E0] text-[#141413] focus:outline-none focus:border-[#141413] focus:bg-[#FFFFFF]"
                      >
                        {SIZING_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="budgetRange" className="block text-xs font-medium text-[#141413] mb-1.5">
                        Estimated Budget Range
                      </label>
                      <select
                        id="budgetRange"
                        name="budgetRange"
                        value={form.budgetRange}
                        onChange={(e) =>
                          handleFieldChange('budgetRange', e.target.value as BudgetRange)
                        }
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAFA] border border-[#E5E5E0] text-[#141413] focus:outline-none focus:border-[#141413] focus:bg-[#FFFFFF]"
                      >
                        {BUDGET_RANGES.map((range) => (
                          <option key={range} value={range}>
                            {range}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="mt-5">
                    <div className="flex items-center justify-between mb-1.5">
                      <label htmlFor="message" className="block text-xs font-medium text-[#141413]">
                        Enquiry Details &amp; Design Notes <span className="text-[#6B1D2F]">*</span>
                      </label>
                      <span className="text-xs text-[#5C5C58] tabular-nums">
                        {form.message.length} / 1000
                      </span>
                    </div>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      maxLength={1000}
                      placeholder="Describe fabric preferences, colourways, event timeline, measurements, or wholesale quantities..."
                      value={form.message}
                      onChange={(e) => handleFieldChange('message', e.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'message-error' : undefined}
                      className={`w-full px-3.5 py-2.5 text-sm bg-[#FAFAFA] border text-[#141413] placeholder:text-[#5C5C58]/60 focus:outline-none focus:bg-[#FFFFFF] transition-colors ${
                        errors.message
                          ? 'border-[#991B1B] focus:border-[#991B1B]'
                          : 'border-[#E5E5E0] focus:border-[#141413]'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="message-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-[#991B1B]"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Submit Bar */}
                <div className="pt-4 border-t border-[#E5E5E0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-[#5C5C58] max-w-md">
                    By submitting, your details are saved privately for our client concierge team to
                    coordinate your enquiry.
                  </p>

                  <button
                    type="submit"
                    className="px-7 py-3 text-sm font-medium bg-[#141413] text-[#FAFAFA] hover:bg-[#6B1D2F] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B1D2F] focus-visible:ring-offset-2"
                  >
                    Submit Enquiry
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
