interface FooterProps {
  onOpenLedger: () => void;
}

export function Footer({ onOpenLedger }: FooterProps) {
  return (
    <footer className="bg-[#FAFAFA]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div>
          <p className="font-serif text-xl font-semibold text-[#141413]">Beauty Queen Store</p>
          <p className="text-xs text-[#5C5C58] mt-1">
            London Mayfair <span aria-hidden="true">·</span> Lagos Victoria Island{' '}
            <span aria-hidden="true">·</span> Private Appointments
          </p>
          <p className="text-xs text-[#5C5C58] mt-2 tabular-nums flex flex-wrap items-center gap-x-3 gap-y-1">
            <a
              href="mailto:concierge@beautyqueenstore.com"
              className="text-[#141413] hover:text-[#6B1D2F] underline underline-offset-4 transition-colors"
            >
              concierge@beautyqueenstore.com
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="tel:+442079460418"
              className="text-[#141413] hover:text-[#6B1D2F] underline underline-offset-4 transition-colors"
            >
              +44 20 7946 0418
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="tel:+2348095550148"
              className="text-[#141413] hover:text-[#6B1D2F] underline underline-offset-4 transition-colors"
            >
              +234 809 555 0148
            </a>
          </p>
        </div>

        <nav className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#5C5C58]" aria-label="Footer Navigation">
          <a href="#collections" className="hover:text-[#141413] transition-colors">
            Collections
          </a>
          <a href="#bespoke" className="hover:text-[#141413] transition-colors">
            Bespoke Process
          </a>
          <a href="#enquiry-form" className="hover:text-[#141413] transition-colors">
            Customer Enquiries
          </a>
          <button
            type="button"
            onClick={onOpenLedger}
            className="hover:text-[#141413] transition-colors cursor-pointer"
          >
            Enquiries Ledger
          </button>
        </nav>

        <p className="text-xs text-[#5C5C58] tabular-nums">
          © {new Date().getFullYear()} Beauty Queen Store. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
