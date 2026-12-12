import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onEnquireClick: () => void;
}

export function Header({ onEnquireClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAFAFA]/95 backdrop-blur-sm border-b border-[#E5E5E0]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#top"
          className="font-serif text-2xl font-semibold tracking-tight text-[#141413] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B1D2F]"
        >
          Beauty Queen Store
        </a>

        {/* Zone 2: 4 single-line text navigation links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#5C5C58]" aria-label="Primary Navigation">
          <a
            href="#collections"
            className="hover:text-[#141413] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B1D2F]"
          >
            Collections
          </a>
          <a
            href="#bespoke"
            className="hover:text-[#141413] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B1D2F]"
          >
            Bespoke
          </a>
          <a
            href="#atelier"
            className="hover:text-[#141413] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B1D2F]"
          >
            Atelier
          </a>
          <a
            href="#enquiry-form"
            className="hover:text-[#141413] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B1D2F]"
          >
            Enquiries
          </a>
        </nav>

        {/* Zone 3: 1 Primary CTA Button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onEnquireClick}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium bg-[#141413] text-[#FAFAFA] hover:bg-[#6B1D2F] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B1D2F] focus-visible:ring-offset-2"
          >
            Make an Enquiry
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#141413] hover:bg-[#F3F3F1] transition-colors cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E5E5E0] bg-[#FAFAFA] px-6 py-4 space-y-3">
          <nav className="flex flex-col space-y-2 text-base font-medium text-[#141413]">
            <button
              type="button"
              onClick={() => handleNavClick('collections')}
              className="text-left py-2.5 border-b border-[#E5E5E0] cursor-pointer"
            >
              Collections
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('bespoke')}
              className="text-left py-2.5 border-b border-[#E5E5E0] cursor-pointer"
            >
              Bespoke
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('atelier')}
              className="text-left py-2.5 border-b border-[#E5E5E0] cursor-pointer"
            >
              Atelier
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('enquiry-form')}
              className="text-left py-2.5 border-b border-[#E5E5E0] cursor-pointer"
            >
              Enquiries
            </button>
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onEnquireClick();
            }}
            className="w-full py-3 text-sm font-medium bg-[#141413] text-[#FAFAFA] hover:bg-[#6B1D2F] transition-colors cursor-pointer"
          >
            Make an Enquiry
          </button>
        </div>
      )}
    </header>
  );
}
