import { PageId } from '../types';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onOpenLegal: (type: 'privacy' | 'terms' | 'cookies') => void;
}

export function Footer({ onNavigate, onOpenLegal }: FooterProps) {
  return (
    <footer
      id="main-footer"
      className="bg-white text-[#0f62fe] font-body text-xs font-normal w-full border-t border-[#e0e0e0] mt-auto"
    >
      <div className="flex flex-col md:flex-row justify-between items-center px-4 sm:px-8 py-6 w-full max-w-7xl mx-auto gap-4">
        <button
          id="footer-logo-btn"
          onClick={() => {
            onNavigate('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="text-lg font-bold text-[#161616] tracking-tight hover:opacity-80 transition-opacity"
        >
          DrupalForge
        </button>

        <div className="text-[#6f6f6f] text-center text-xs">
          &copy; 2024 DrupalForge. All rights reserved.
        </div>

        <div className="flex space-x-6">
          <button
            id="footer-privacy-btn"
            onClick={() => onOpenLegal('privacy')}
            className="text-[#6f6f6f] hover:text-[#0f62fe] hover:underline transition-all cursor-pointer text-xs"
          >
            Privacy Policy
          </button>
          <button
            id="footer-terms-btn"
            onClick={() => onOpenLegal('terms')}
            className="text-[#6f6f6f] hover:text-[#0f62fe] hover:underline transition-all cursor-pointer text-xs"
          >
            Terms of Service
          </button>
          <button
            id="footer-cookies-btn"
            onClick={() => onOpenLegal('cookies')}
            className="text-[#6f6f6f] hover:text-[#0f62fe] hover:underline transition-all cursor-pointer text-xs"
          >
            Cookie Settings
          </button>
        </div>
      </div>
    </footer>
  );
}
