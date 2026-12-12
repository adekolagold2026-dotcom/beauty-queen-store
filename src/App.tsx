/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import { AtelierSection } from './components/AtelierSection';
import { CollectionShowcase } from './components/CollectionShowcase';
import { EnquiryFormSection } from './components/EnquiryFormSection';
import { EnquiryLedgerModal } from './components/EnquiryLedgerModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import {
  CollectionPiece,
  EnquiryFormData,
  EnquiryStatus,
  SubmittedEnquiry,
} from './types/fashion';

const STORAGE_KEY = 'beauty_queen_store_enquiries_v1';
const LEGACY_STORAGE_KEY = 'atelier_kora_enquiries_v1';

function loadSavedEnquiries(): SubmittedEnquiry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [enquiries, setEnquiries] = useState<SubmittedEnquiry[]>(() => loadSavedEnquiries());
  const [preselectedPieceTitle, setPreselectedPieceTitle] = useState<string | null>(null);
  const [formTriggerNonce, setFormTriggerNonce] = useState(0);
  const [ledgerOpen, setLedgerOpen] = useState(false);
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(enquiries));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [enquiries]);

  const scrollToEnquiryForm = () => {
    setFormTriggerNonce((prev) => prev + 1);
    const el = document.getElementById('enquiry-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToCollections = () => {
    const el = document.getElementById('collections');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleEnquireForPiece = (piece: CollectionPiece) => {
    setPreselectedPieceTitle(piece.title);
    scrollToEnquiryForm();
  };

  const handleSubmitEnquiry = (formData: EnquiryFormData): SubmittedEnquiry => {
    const randomDigits = Math.floor(1000 + Math.random() * 9000);
    const newEntry: SubmittedEnquiry = {
      ...formData,
      id: `${Date.now()}-${randomDigits}`,
      referenceCode: `BQS-2026-${randomDigits}`,
      submittedAt: new Date().toISOString(),
      status: 'New',
    };
    setEnquiries((prev) => [newEntry, ...prev]);
    return newEntry;
  };

  const handleUpdateStatus = (id: string, status: EnquiryStatus) => {
    setEnquiries((prev) =>
      prev.map((entry) => (entry.id === id ? { ...entry, status } : entry)),
    );
  };

  const handleDeleteEnquiry = (id: string) => {
    setEnquiries((prev) => prev.filter((entry) => entry.id !== id));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#141413]">
      <Header onEnquireClick={scrollToEnquiryForm} />

      <main className="flex-1">
        <HeroSection
          onEnquireClick={scrollToEnquiryForm}
          onExploreCollections={scrollToCollections}
        />

        <CollectionShowcase onEnquireForPiece={handleEnquireForPiece} />

        <AtelierSection onEnquireClick={scrollToEnquiryForm} />

        <EnquiryFormSection
          preselectedPieceTitle={preselectedPieceTitle}
          formTriggerNonce={formTriggerNonce}
          onClearPreselectedPiece={() => setPreselectedPieceTitle(null)}
          onSubmitEnquiry={handleSubmitEnquiry}
          savedCount={enquiries.length}
          onOpenLedger={() => setLedgerOpen(true)}
          nameInputRef={nameInputRef}
        />
      </main>

      <Footer onOpenLedger={() => setLedgerOpen(true)} />

      <EnquiryLedgerModal
        isOpen={ledgerOpen}
        onClose={() => setLedgerOpen(false)}
        enquiries={enquiries}
        onUpdateStatus={handleUpdateStatus}
        onDeleteEnquiry={handleDeleteEnquiry}
      />
    </div>
  );
}
