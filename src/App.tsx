/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PageId } from './types';
import { TopNavBar } from './components/TopNavBar';
import { Footer } from './components/Footer';
import { HomeScreen } from './components/HomeScreen';
import { ServicesScreen } from './components/ServicesScreen';
import { AboutScreen } from './components/AboutScreen';
import { ContactScreen } from './components/ContactScreen';
import { AuditModal } from './components/AuditModal';
import { SupportModal } from './components/SupportModal';
import { SdcMethodologyModal } from './components/SdcMethodologyModal';
import { CaseStudiesModal } from './components/CaseStudiesModal';
import { LegalModal } from './components/LegalModal';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [isAuditModalOpen, setIsAuditModalOpen] = useState(false);
  const [isSupportModalOpen, setIsSupportModalOpen] = useState(false);
  const [isSdcModalOpen, setIsSdcModalOpen] = useState(false);
  const [isCaseStudiesModalOpen, setIsCaseStudiesModalOpen] = useState(false);
  const [legalModalType, setLegalModalType] = useState<'privacy' | 'terms' | 'cookies' | null>(null);

  const handleNavigate = (page: PageId) => {
    setCurrentPage(page);
  };

  return (
    <div id="drupalforge-app" className="min-h-screen flex flex-col bg-white text-[#161616] antialiased">
      {/* Fixed Navigation Header */}
      <TopNavBar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenSupport={() => setIsSupportModalOpen(true)}
      />

      {/* Main Content Area with top padding to account for fixed 48px header */}
      <div className="pt-12 flex-1 flex flex-col w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="flex-1 w-full flex flex-col"
          >
            {currentPage === 'home' && (
              <HomeScreen
                onNavigate={handleNavigate}
                onOpenAudit={() => setIsAuditModalOpen(true)}
                onOpenSupport={() => setIsSupportModalOpen(true)}
              />
            )}

            {currentPage === 'services' && (
              <ServicesScreen
                onNavigate={handleNavigate}
                onOpenSdc={() => setIsSdcModalOpen(true)}
                onOpenAudit={() => setIsAuditModalOpen(true)}
                onOpenSupport={() => setIsSupportModalOpen(true)}
              />
            )}

            {currentPage === 'about' && (
              <AboutScreen
                onNavigate={handleNavigate}
                onOpenCaseStudies={() => setIsCaseStudiesModalOpen(true)}
              />
            )}

            {currentPage === 'contact' && <ContactScreen />}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Global Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenLegal={(type) => setLegalModalType(type)}
      />

      {/* Modals & Dialogs */}
      <AuditModal
        isOpen={isAuditModalOpen}
        onClose={() => setIsAuditModalOpen(false)}
      />

      <SupportModal
        isOpen={isSupportModalOpen}
        onClose={() => setIsSupportModalOpen(false)}
      />

      <SdcMethodologyModal
        isOpen={isSdcModalOpen}
        onClose={() => setIsSdcModalOpen(false)}
      />

      <CaseStudiesModal
        isOpen={isCaseStudiesModalOpen}
        onClose={() => setIsCaseStudiesModalOpen(false)}
        onSelectContact={() => {
          setIsCaseStudiesModalOpen(false);
          handleNavigate('contact');
        }}
      />

      <LegalModal
        type={legalModalType}
        onClose={() => setLegalModalType(null)}
      />
    </div>
  );
}
