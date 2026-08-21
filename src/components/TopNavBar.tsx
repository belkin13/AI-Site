import { useState } from 'react';
import { PageId } from '../types';
import { Menu, X, ShieldAlert } from 'lucide-react';

interface TopNavBarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenSupport: () => void;
}

export function TopNavBar({ currentPage, onNavigate, onOpenSupport }: TopNavBarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: PageId; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (page: PageId) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav
      id="main-navigation"
      className="bg-white text-[#0f62fe] font-body text-sm font-normal fixed top-0 w-full z-50 border-b border-[#e0e0e0] shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
    >
      <div className="flex justify-between items-center px-4 sm:px-8 h-12 w-full max-w-full mx-auto">
        <div className="flex items-center gap-8 h-full">
          <button
            id="brand-logo-btn"
            onClick={() => handleNavClick('home')}
            className="text-xl font-semibold text-[#161616] tracking-tight hover:opacity-80 transition-opacity flex items-center gap-2 text-left"
          >
            DrupalForge
          </button>

          <div className="hidden md:flex space-x-6 items-center h-full">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`h-full flex items-center transition-colors duration-150 px-2 cursor-pointer text-sm ${
                    isActive
                      ? 'text-[#0f62fe] font-semibold border-b-2 border-[#0f62fe] pb-1'
                      : 'text-[#6f6f6f] hover:text-[#161616] hover:bg-[#f4f4f4]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            id="get-support-header-btn"
            onClick={onOpenSupport}
            className="bg-[#0f62fe] text-white hover:bg-[#0043ce] transition-colors duration-150 px-4 py-1 h-8 flex items-center text-sm font-semibold active:opacity-80 cursor-pointer shadow-[0_1px_3px_rgba(0,0,0,0.08)]"
          >
            Get Support
          </button>

          <button
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1 text-[#161616] hover:bg-[#f4f4f4] cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-[#e0e0e0] px-4 py-3 space-y-1 shadow-lg animate-in slide-in-from-top-2">
          {navItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                id={`mobile-nav-link-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-[#0f62fe] bg-[#f4f4f4] font-semibold border-l-4 border-[#0f62fe]'
                    : 'text-[#6f6f6f] hover:text-[#161616] hover:bg-[#f4f4f4]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <div className="pt-2 border-t border-[#e0e0e0] mt-2">
            <button
              id="mobile-emergency-ticket-btn"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenSupport();
              }}
              className="w-full flex items-center justify-center gap-2 bg-[#f4f4f4] text-[#da1e28] py-2 text-sm font-semibold border border-[#e0e0e0]"
            >
              <ShieldAlert size={16} />
              Emergency Incident Response (24/7)
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
