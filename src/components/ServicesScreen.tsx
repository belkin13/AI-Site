import { useState } from 'react';
import { PageId } from '../types';
import { DETAILED_SERVICES, ServiceDetail } from '../data/servicesData';
import {
  Shield,
  TrendingUp,
  Code2,
  Paintbrush,
  FileText,
  Check,
  ArrowRight,
  Calculator,
  Layers
} from 'lucide-react';

interface ServicesScreenProps {
  onNavigate: (page: PageId) => void;
  onOpenSdc: () => void;
  onOpenAudit: () => void;
  onOpenSupport: () => void;
}

export function ServicesScreen({ onNavigate, onOpenSdc, onOpenAudit, onOpenSupport }: ServicesScreenProps) {
  const [selectedService, setSelectedService] = useState<ServiceDetail | null>(null);

  // Migration Estimator interactive widget state
  const [fromVersion, setFromVersion] = useState<'7' | '8' | '9'>('7');
  const [targetVersion, setTargetVersion] = useState<'10' | '11'>('10');
  const [hasCustomModules, setHasCustomModules] = useState(true);
  const [contentNodes, setContentNodes] = useState<'small' | 'medium' | 'enterprise'>('medium');

  const calculateEstimate = () => {
    let weeks = fromVersion === '7' ? 8 : fromVersion === '8' ? 5 : 3;
    if (targetVersion === '11') weeks += 1;
    if (hasCustomModules) weeks += 3;
    if (contentNodes === 'enterprise') weeks += 4;
    else if (contentNodes === 'medium') weeks += 2;
    return weeks;
  };

  return (
    <div id="services-screen-root" className="max-w-7xl mx-auto px-4 sm:px-8 pt-12 md:pt-16 pb-20 w-full">
      {/* Header */}
      <header id="services-header" className="mb-12 md:mb-16 max-w-3xl text-left">
        <h1
          id="services-main-heading"
          className="text-4xl md:text-5xl font-semibold text-[#161616] mb-4 tracking-tight leading-tight"
        >
          Enterprise Drupal Services
        </h1>
        <p className="text-base md:text-lg text-[#6f6f6f] font-normal leading-relaxed">
          Architecting, securing, and scaling complex Drupal ecosystems. We deliver technical mastery
          for mission-critical platforms requiring absolute reliability.
        </p>
      </header>

      {/* Bento Grid (Matching Screen 2 exact geometry) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
        {/* 1. Ongoing Support & Security (2 cols x 2 rows on large) */}
        <div
          id="bento-support-security"
          className="bg-[#f4f4f4] p-6 md:p-8 hover:bg-[#e0e0e0] transition-colors group lg:col-span-2 lg:row-span-2 flex flex-col justify-between border border-[#e0e0e0]"
        >
          <div>
            <div className="w-12 h-12 bg-[#0f62fe] flex items-center justify-center mb-6 text-white shadow-sm">
              <Shield size={26} className="fill-white/20" />
            </div>
            <h3 className="text-2xl font-semibold text-[#161616] mb-3 tracking-tight">
              Ongoing Support &amp; Security
            </h3>
            <p className="text-[#6f6f6f] text-sm md:text-base mb-6 max-w-lg leading-relaxed">
              Proactive maintenance, critical security patching, and 24/7 incident response. We ensure
              your Drupal platform remains stable, performant, and secure against evolving threats.
            </p>
            <ul className="space-y-3 text-sm text-[#525252] mb-6">
              <li className="flex items-center gap-2.5">
                <Check size={18} className="text-[#0f62fe] stroke-[3]" />
                <span>Automated vulnerability scanning</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check size={18} className="text-[#0f62fe] stroke-[3]" />
                <span>Performance monitoring &amp; tuning</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check size={18} className="text-[#0f62fe] stroke-[3]" />
                <span>SLA-backed response times</span>
              </li>
            </ul>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#e0e0e0]">
            <button
              id="services-sla-support-btn"
              onClick={onOpenSupport}
              className="bg-[#0f62fe] text-white text-sm font-semibold px-4 py-2.5 hover:bg-[#0043ce] transition-colors flex items-center gap-2 cursor-pointer"
            >
              <span>Request 24/7 Support SLA</span>
              <ArrowRight size={14} />
            </button>
            <button
              id="services-view-security-details-btn"
              onClick={() => setSelectedService(DETAILED_SERVICES[0])}
              className="text-[#0f62fe] border border-[#0f62fe] bg-white text-sm font-semibold px-4 py-2.5 hover:bg-[#d0e2ff] transition-colors cursor-pointer"
            >
              View Scope Details
            </button>
          </div>
        </div>

        {/* 2. Version Migrations */}
        <div
          id="bento-migrations"
          className="bg-[#f4f4f4] p-6 hover:bg-[#e0e0e0] transition-colors group flex flex-col justify-between border border-[#e0e0e0]"
        >
          <div>
            <div className="w-10 h-10 bg-[#161616] text-white flex items-center justify-center mb-4">
              <TrendingUp size={20} />
            </div>
            <h3 className="text-lg font-semibold text-[#161616] mb-2 tracking-tight">
              Version Migrations (7/8/9 to 10/11)
            </h3>
            <p className="text-[#6f6f6f] text-sm leading-relaxed mb-4">
              Seamless transitions from legacy Drupal versions. Data integrity guaranteed through
              rigorous ETL processes and automated testing.
            </p>
          </div>
          <button
            id="services-migrations-details-btn"
            onClick={() => setSelectedService(DETAILED_SERVICES[1])}
            className="text-[#0f62fe] text-xs font-semibold hover:underline flex items-center gap-1 w-max cursor-pointer"
          >
            <span>Read migration specs</span>
            <ArrowRight size={12} />
          </button>
        </div>

        {/* 3. Custom Module Development */}
        <div
          id="bento-custom-modules"
          className="bg-[#f4f4f4] p-6 hover:bg-[#e0e0e0] transition-colors group flex flex-col justify-between border border-[#e0e0e0]"
        >
          <div>
            <div className="w-10 h-10 bg-[#161616] text-white flex items-center justify-center mb-4">
              <Code2 size={20} />
            </div>
            <h3 className="text-lg font-semibold text-[#161616] mb-2 tracking-tight">
              Custom Module Development
            </h3>
            <p className="text-[#6f6f6f] text-sm leading-relaxed mb-4">
              Bespoke backend architecture extending core functionality. Adherence to strict Drupal
              coding standards and API integrations.
            </p>
          </div>
          <button
            id="services-modules-details-btn"
            onClick={() => setSelectedService(DETAILED_SERVICES[2])}
            className="text-[#0f62fe] text-xs font-semibold hover:underline flex items-center gap-1 w-max cursor-pointer"
          >
            <span>Architectural standards</span>
            <ArrowRight size={12} />
          </button>
        </div>

        {/* 4. Theme Development (Canvas + SDC) (2 cols wide) */}
        <div
          id="bento-theme-development"
          className="bg-[#f4f4f4] p-6 md:p-8 hover:bg-[#e0e0e0] transition-colors lg:col-span-2 flex flex-col justify-between border border-[#e0e0e0]"
        >
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 border border-[#8d8d8d] bg-white text-[#161616] flex items-center justify-center">
                <Paintbrush size={20} />
              </div>
              <h3 className="text-xl font-semibold text-[#161616] tracking-tight">
                Theme Development (Canvas + SDC)
              </h3>
            </div>
            <p className="text-[#6f6f6f] text-sm md:text-base mb-4 max-w-xl leading-relaxed">
              Modern frontend implementation utilizing Single Directory Components (SDC). We build
              robust, accessible design systems that integrate perfectly with Drupal&apos;s rendering
              engine.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 mt-2">
            <button
              id="services-sdc-methodology-btn"
              onClick={onOpenSdc}
              className="text-[#0f62fe] text-sm font-semibold hover:underline w-max flex items-center gap-1.5 cursor-pointer group"
            >
              <span>Explore our SDC methodology</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* 5. Content Management */}
        <div
          id="bento-content-management"
          className="bg-[#f4f4f4] p-6 hover:bg-[#e0e0e0] transition-colors group flex flex-col justify-between border border-[#e0e0e0]"
        >
          <div>
            <div className="w-10 h-10 bg-[#161616] text-white flex items-center justify-center mb-4">
              <FileText size={20} />
            </div>
            <h3 className="text-lg font-semibold text-[#161616] mb-2 tracking-tight">
              Content Management
            </h3>
            <p className="text-[#6f6f6f] text-sm leading-relaxed mb-4">
              Structured content modeling, workflow configuration, and editorial experience
              optimization for complex publishing ecosystems.
            </p>
          </div>
          <button
            id="services-content-details-btn"
            onClick={() => setSelectedService(DETAILED_SERVICES[4])}
            className="text-[#0f62fe] text-xs font-semibold hover:underline flex items-center gap-1 w-max cursor-pointer"
          >
            <span>Workflow &amp; authoring</span>
            <ArrowRight size={12} />
          </button>
        </div>
      </div>

      {/* Interactive Migration & Scope Planner Section */}
      <section
        id="interactive-migration-planner"
        className="bg-white border border-[#e0e0e0] p-6 md:p-10 shadow-sm mb-16"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-[#d0e2ff] text-[#0f62fe]">
            <Calculator size={22} />
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-[#161616]">
              Interactive Migration Timeline Estimator
            </h2>
            <p className="text-sm text-[#6f6f6f]">
              Calculate expected delivery sprints based on your current Drupal architecture.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 pt-4 border-t border-[#e0e0e0]">
          <div>
            <label className="block text-xs font-semibold text-[#525252] uppercase mb-2">
              Source Version
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['7', '8', '9'] as const).map((v) => (
                <button
                  key={v}
                  onClick={() => setFromVersion(v)}
                  className={`py-2 text-sm font-semibold border ${
                    fromVersion === v
                      ? 'bg-[#0f62fe] text-white border-[#0f62fe]'
                      : 'bg-[#f4f4f4] text-[#161616] border-[#e0e0e0] hover:bg-[#e0e0e0]'
                  }`}
                >
                  D{v}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#525252] uppercase mb-2">
              Target Release
            </label>
            <div className="grid grid-cols-2 gap-2">
              {(['10', '11'] as const).map((v) => (
                <button
                  key={v}
                  onClick={() => setTargetVersion(v)}
                  className={`py-2 text-sm font-semibold border ${
                    targetVersion === v
                      ? 'bg-[#0f62fe] text-white border-[#0f62fe]'
                      : 'bg-[#f4f4f4] text-[#161616] border-[#e0e0e0] hover:bg-[#e0e0e0]'
                  }`}
                >
                  Drupal {v}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#525252] uppercase mb-2">
              Database &amp; Node Count
            </label>
            <select
              value={contentNodes}
              onChange={(e) => setContentNodes(e.target.value as any)}
              className="w-full carbon-select h-10 px-3 text-sm"
            >
              <option value="small">&lt; 10,000 Nodes</option>
              <option value="medium">10,000 - 200,000 Nodes</option>
              <option value="enterprise">&gt; 200,000 Nodes + Multisite</option>
            </select>
          </div>

          <div className="bg-[#f4f4f4] p-4 flex flex-col justify-between border-l-4 border-[#0f62fe]">
            <div className="text-xs text-[#6f6f6f] uppercase font-semibold">Estimated Sprint Cycle</div>
            <div className="text-3xl font-bold text-[#0f62fe] my-1">
              ~{calculateEstimate()} Weeks
            </div>
            <button
              onClick={() => {
                onNavigate('contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-xs font-semibold text-[#161616] hover:text-[#0f62fe] underline text-left"
            >
              Get customized migration plan &rarr;
            </button>
          </div>
        </div>
      </section>

      {/* Service Detail Modal/Drawer */}
      {selectedService && (
        <div
          id="service-detail-modal-overlay"
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 backdrop-blur-xs animate-in fade-in"
          onClick={() => setSelectedService(null)}
        >
          <div
            id="service-detail-modal-content"
            className="bg-white max-w-2xl w-full p-8 border border-[#e0e0e0] shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-start mb-6">
              <div>
                <span className="text-xs uppercase font-semibold text-[#0f62fe] tracking-wider">
                  Service Specification
                </span>
                <h2 className="text-2xl font-bold text-[#161616] mt-1">{selectedService.title}</h2>
              </div>
              <button
                onClick={() => setSelectedService(null)}
                className="text-[#6f6f6f] hover:text-[#161616] text-2xl font-bold p-1 cursor-pointer"
              >
                &times;
              </button>
            </div>

            <p className="text-sm text-[#525252] mb-6 leading-relaxed">
              {selectedService.fullDesc}
            </p>

            <div className="space-y-4 mb-6">
              <div>
                <h4 className="text-xs font-semibold uppercase text-[#161616] tracking-wider mb-2">
                  Key Capabilities
                </h4>
                <ul className="space-y-1.5 text-sm text-[#525252]">
                  {selectedService.capabilities.map((cap, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check size={16} className="text-[#0f62fe] shrink-0 mt-0.5" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase text-[#161616] tracking-wider mb-2">
                  Deliverables
                </h4>
                <ul className="space-y-1.5 text-sm text-[#525252]">
                  {selectedService.deliverables.map((del, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Layers size={16} className="text-[#6f6f6f] shrink-0 mt-0.5" />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-[#e0e0e0] flex items-center justify-between">
              <div className="text-xs text-[#6f6f6f]">
                Typical Timeline: <strong className="text-[#161616]">{selectedService.standardTimeline}</strong>
              </div>
              <button
                onClick={() => {
                  setSelectedService(null);
                  onNavigate('contact');
                }}
                className="bg-[#0f62fe] text-white px-5 py-2 text-sm font-semibold hover:bg-[#0043ce]"
              >
                Inquire About Service
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
