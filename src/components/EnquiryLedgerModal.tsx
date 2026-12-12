import { useEffect, useState } from 'react';
import { Check, Download, Trash2, X } from 'lucide-react';
import { EnquiryStatus, SubmittedEnquiry } from '../types/fashion';

interface EnquiryLedgerModalProps {
  isOpen: boolean;
  onClose: () => void;
  enquiries: SubmittedEnquiry[];
  onUpdateStatus: (id: string, status: EnquiryStatus) => void;
  onDeleteEnquiry: (id: string) => void;
}

const STATUS_FILTERS: Array<'All' | EnquiryStatus> = [
  'All',
  'New',
  'Consultation Scheduled',
  'In Production',
  'Archived',
];

const STATUS_OPTIONS: EnquiryStatus[] = [
  'New',
  'Consultation Scheduled',
  'In Production',
  'Archived',
];

export function EnquiryLedgerModal({
  isOpen,
  onClose,
  enquiries,
  onUpdateStatus,
  onDeleteEnquiry,
}: EnquiryLedgerModalProps) {
  const [filter, setFilter] = useState<'All' | EnquiryStatus>('All');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filtered =
    filter === 'All' ? enquiries : enquiries.filter((item) => item.status === filter);

  const handleExportCsv = () => {
    if (enquiries.length === 0) return;
    const headers = [
      'Reference',
      'Submitted At',
      'Status',
      'Full Name',
      'Email',
      'Phone',
      'Preferred Contact',
      'City & Country',
      'Category',
      'Piece',
      'Consultation Mode',
      'Preferred Date',
      'Budget',
      'Sizing',
      'Message',
    ];
    const escapeCell = (value: string) => `"${String(value).replace(/"/g, '""')}"`;
    const rows = enquiries.map((e) =>
      [
        e.referenceCode,
        e.submittedAt,
        e.status,
        e.fullName,
        e.email,
        e.phone,
        e.preferredContact,
        e.cityCountry,
        e.category,
        e.interestedPiece,
        e.consultationMode,
        e.preferredDate || 'Flexible',
        e.budgetRange,
        e.sizingPreference,
        e.message,
      ]
        .map(escapeCell)
        .join(','),
    );
    const csvContent = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `beauty-queen-store-enquiries-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const formatTimestamp = (iso: string) => {
    const date = new Date(iso);
    return new Intl.DateTimeFormat('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ledger-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-[#FAFAFA] h-full flex flex-col border-l border-[#E5E5E0]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 py-5 bg-[#FFFFFF] border-b border-[#E5E5E0] flex items-center justify-between gap-4">
          <div>
            <p className="text-xs text-[#5C5C58]">Client Concierge Records</p>
            <h2 id="ledger-title" className="font-serif text-2xl font-medium text-[#141413]">
              Enquiries Ledger ({enquiries.length})
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {enquiries.length > 0 && (
              <button
                type="button"
                onClick={handleExportCsv}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium border border-[#E5E5E0] bg-[#FAFAFA] text-[#141413] hover:border-[#141413] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Export CSV</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="w-9 h-9 inline-flex items-center justify-center text-[#5C5C58] hover:text-[#141413] hover:bg-[#F3F3F1] transition-colors cursor-pointer"
              aria-label="Close enquiries ledger"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Status Filter Bar */}
        <div className="px-6 py-3 bg-[#F3F3F1] border-b border-[#E5E5E0] flex flex-wrap gap-1.5">
          {STATUS_FILTERS.map((status) => {
            const active = filter === status;
            return (
              <button
                key={status}
                type="button"
                onClick={() => setFilter(status)}
                className={`px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#141413] text-[#FAFAFA]'
                    : 'text-[#5C5C58] hover:text-[#141413] bg-transparent'
                }`}
              >
                {status}
              </button>
            );
          })}
        </div>

        {/* Enquiry List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {filtered.length === 0 ? (
            <div className="bg-[#FFFFFF] border border-[#E5E5E0] p-10 text-center">
              <p className="font-serif text-xl text-[#141413]">No enquiries recorded</p>
              <p className="text-sm text-[#5C5C58] mt-2 max-w-sm mx-auto">
                {filter === 'All'
                  ? 'Submitted customer enquiries will appear here with full contact and garment notes.'
                  : `No enquiries currently match the "${filter}" status.`}
              </p>
            </div>
          ) : (
            filtered.map((item) => (
              <article
                key={item.id}
                className="bg-[#FFFFFF] border border-[#E5E5E0] p-5 space-y-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[#E5E5E0]">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#5C5C58]">
                      <span className="font-mono text-[#141413] font-medium tabular-nums">
                        {item.referenceCode}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{formatTimestamp(item.submittedAt)}</span>
                    </div>
                    <h3 className="font-serif text-xl font-medium text-[#141413] mt-1">
                      {item.fullName}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2">
                    <label htmlFor={`status-${item.id}`} className="sr-only">
                      Enquiry Status
                    </label>
                    <select
                      id={`status-${item.id}`}
                      value={item.status}
                      onChange={(e) => onUpdateStatus(item.id, e.target.value as EnquiryStatus)}
                      className="px-2.5 py-1.5 text-xs font-medium bg-[#F3F3F1] border border-[#E5E5E0] text-[#141413] focus:outline-none focus:border-[#141413]"
                    >
                      {STATUS_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>

                    {confirmDeleteId === item.id ? (
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => {
                            onDeleteEnquiry(item.id);
                            setConfirmDeleteId(null);
                          }}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium bg-[#991B1B] text-white cursor-pointer"
                        >
                          <Check className="w-3 h-3" aria-hidden="true" />
                          <span>Confirm</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="px-2 py-1.5 text-xs text-[#5C5C58] hover:text-[#141413] cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(item.id)}
                        className="p-1.5 text-[#5C5C58] hover:text-[#991B1B] transition-colors cursor-pointer"
                        aria-label={`Remove enquiry ${item.referenceCode}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-[#5C5C58] block">Contact</span>
                    <span className="text-[#141413] font-medium">{item.email}</span>
                    <span className="text-[#5C5C58] block tabular-nums">
                      {item.phone} · Prefers {item.preferredContact}
                    </span>
                  </div>
                  <div>
                    <span className="text-[#5C5C58] block">Commission</span>
                    <span className="text-[#141413] font-medium">{item.category}</span>
                    <span className="text-[#5C5C58] block">{item.interestedPiece}</span>
                  </div>
                  <div>
                    <span className="text-[#5C5C58] block">Consultation &amp; Location</span>
                    <span className="text-[#141413]">{item.consultationMode}</span>
                    <span className="text-[#5C5C58] block">{item.cityCountry}</span>
                  </div>
                  <div>
                    <span className="text-[#5C5C58] block">Budget &amp; Sizing</span>
                    <span className="text-[#141413] tabular-nums">{item.budgetRange}</span>
                    <span className="text-[#5C5C58] block">
                      {item.sizingPreference}
                      {item.preferredDate ? ` · ${item.preferredDate}` : ''}
                    </span>
                  </div>
                </div>

                <p className="text-sm text-[#141413] bg-[#FAFAFA] border border-[#E5E5E0] p-3 leading-relaxed">
                  {item.message}
                </p>
              </article>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
