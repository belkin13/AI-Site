import { useState } from 'react';
import { CASE_STUDIES } from '../data/caseStudies';
import { CheckCircle2, Building, TrendingUp, X } from 'lucide-react';

interface CaseStudiesModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectContact: () => void;
}

export function CaseStudiesModal({ isOpen, onClose, onSelectContact }: CaseStudiesModalProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);

  if (!isOpen) return null;

  const currentStudy = CASE_STUDIES[selectedIdx];

  return (
    <div
      id="case-studies-modal-backdrop"
      className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4 backdrop-blur-xs animate-in fade-in"
      onClick={onClose}
    >
      <div
        id="case-studies-modal-card"
        className="bg-white max-w-4xl w-full p-6 sm:p-8 border border-[#e0e0e0] shadow-2xl relative text-left max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-[#6f6f6f] hover:text-[#161616] cursor-pointer p-1"
        >
          <X size={20} />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-[#0f62fe] text-white flex items-center justify-center">
            <Building size={22} />
          </div>
          <div>
            <span className="text-xs uppercase font-semibold text-[#0f62fe]">Proven Architecture</span>
            <h2 className="text-2xl font-bold text-[#161616]">Enterprise Case Studies</h2>
          </div>
        </div>

        {/* Case Study Selection Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-6 border-b border-[#e0e0e0] pb-4">
          {CASE_STUDIES.map((study, idx) => (
            <button
              key={study.id}
              onClick={() => setSelectedIdx(idx)}
              className={`p-3 text-left border transition-colors cursor-pointer ${
                selectedIdx === idx
                  ? 'bg-[#d0e2ff] border-[#0f62fe] font-semibold text-[#0043ce]'
                  : 'bg-[#f4f4f4] border-[#e0e0e0] text-[#525252] hover:bg-[#e6e8f1]'
              }`}
            >
              <div className="text-[11px] uppercase tracking-wider text-[#6f6f6f]">{study.industry}</div>
              <div className="text-xs font-bold text-[#161616] mt-0.5 line-clamp-1">{study.clientType}</div>
            </button>
          ))}
        </div>

        {/* Active Case Study Detail */}
        <div className="space-y-6 animate-in fade-in">
          <div>
            <div className="inline-block bg-[#f4f4f4] text-[#0f62fe] text-xs font-mono px-2.5 py-1 mb-2 font-semibold">
              {currentStudy.drupalVersion}
            </div>
            <h3 className="text-xl font-bold text-[#161616]">{currentStudy.title}</h3>
            <p className="text-sm text-[#525252] mt-2 leading-relaxed">{currentStudy.summary}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-[#f4f4f4] p-6 border border-[#e0e0e0]">
            <div>
              <h4 className="text-xs uppercase font-semibold text-[#da1e28] tracking-wider mb-2">
                The Engineering Challenge
              </h4>
              <p className="text-xs text-[#525252] leading-relaxed">{currentStudy.challenge}</p>
            </div>
            <div>
              <h4 className="text-xs uppercase font-semibold text-[#0f62fe] tracking-wider mb-2">
                The DrupalForge Solution
              </h4>
              <p className="text-xs text-[#525252] leading-relaxed">{currentStudy.solution}</p>
            </div>
          </div>

          <div>
            <h4 className="text-xs uppercase font-semibold text-[#161616] tracking-wider mb-3 flex items-center gap-1.5">
              <TrendingUp size={16} className="text-[#198038]" />
              <span>Measurable Business &amp; Architectural Impact</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {currentStudy.impact.map((point, i) => (
                <div key={i} className="bg-white p-4 border border-[#e0e0e0] flex items-start gap-2 shadow-xs">
                  <CheckCircle2 size={16} className="text-[#198038] shrink-0 mt-0.5" />
                  <span className="text-xs font-medium text-[#161616]">{point}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 pt-4 border-t border-[#e0e0e0] flex items-center justify-between">
          <button
            onClick={onClose}
            className="border border-[#8d8d8d] text-[#161616] px-4 py-2 text-sm"
          >
            Close Case Studies
          </button>
          <button
            onClick={() => {
              onClose();
              onSelectContact();
            }}
            className="bg-[#0f62fe] text-white px-6 py-2 text-sm font-semibold hover:bg-[#0043ce]"
          >
            Discuss Similar Project
          </button>
        </div>
      </div>
    </div>
  );
}
