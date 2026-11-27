import React, { useState } from 'react';
import { ArrowLeft, CreditCard, Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  mode: 'landing' | 'atm';
  onOpenAtm: () => void;
  onReturnHome: () => void;
  onNavigateSection: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { label: 'Home', id: 'home' },
  { label: 'Services', id: 'services' },
  { label: 'About', id: 'about' },
  { label: 'Contact', id: 'contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  mode,
  onOpenAtm,
  onReturnHome,
  onNavigateSection,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    if (mode === 'atm') {
      onReturnHome();
      setTimeout(() => onNavigateSection(sectionId), 60);
    } else {
      onNavigateSection(sectionId);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F8F6F0]/95 backdrop-blur-md border-b border-[#172B45]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Title */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15A] rounded-lg py-1 cursor-pointer"
          aria-label="KUBER BANK Home"
        >
          <BrandLogo variant="dark" />
        </button>

        {/* Zone 2: Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#172B45]/80"
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleLinkClick(item.id)}
              className="relative py-1 hover:text-[#172B45] transition-colors whitespace-nowrap shrink-0 cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15A] rounded"
            >
              <span>{item.label}</span>
              <span className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#C5A15A] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
            </button>
          ))}
        </nav>

        {/* Zone 3: Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          {mode === 'landing' ? (
            <button
              type="button"
              onClick={onOpenAtm}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#172B45] text-[#F8F6F0] text-sm font-semibold hover:bg-[#223B5C] active:scale-[0.99] transition-all duration-150 shadow-sm whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F6F0]"
            >
              <CreditCard className="w-4 h-4 text-[#C5A15A]" />
              <span>Access ATM</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onReturnHome}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white text-[#172B45] border border-[#172B45]/15 text-sm font-semibold hover:border-[#C5A15A] hover:bg-[#F8F6F0] transition-all duration-150 shadow-sm whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15A]"
            >
              <ArrowLeft className="w-4 h-4 text-[#C5A15A]" />
              <span>Back to Website</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#172B45]/15 bg-white text-[#172B45] hover:border-[#C5A15A] transition-colors cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#172B45]/10 bg-white px-4 py-3 space-y-1 shadow-md">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleLinkClick(item.id)}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#172B45] hover:bg-[#F8F6F0] transition-colors cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
};
