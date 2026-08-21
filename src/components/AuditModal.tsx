import { useState, FormEvent } from 'react';
import { ShieldCheck, CheckCircle2, FileSearch, ArrowRight, X } from 'lucide-react';

interface AuditModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AuditModal({ isOpen, onClose }: AuditModalProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    url: '',
    drupalVersion: 'drupal-10',
    hosting: 'Acquia Cloud',
    primaryGoal: 'Security & Vulnerability Audit',
    email: '',
    name: '',
  });

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    setStep(1);
    onClose();
  };

  return (
    <div
      id="audit-modal-backdrop"
      className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4 backdrop-blur-xs animate-in fade-in"
      onClick={handleClose}
    >
      <div
        id="audit-modal-card"
        className="bg-white max-w-xl w-full p-6 sm:p-8 border border-[#e0e0e0] shadow-2xl relative text-left"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          id="close-audit-modal-btn"
          onClick={handleClose}
          className="absolute top-5 right-5 text-[#6f6f6f] hover:text-[#161616] cursor-pointer p-1"
        >
          <X size={20} />
        </button>

        {!submitted ? (
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-[#0f62fe] text-white flex items-center justify-center">
                <FileSearch size={20} />
              </div>
              <div>
                <span className="text-xs uppercase font-semibold text-[#0f62fe]">Free Engineering Assessment</span>
                <h2 className="text-xl font-bold text-[#161616]">Request Enterprise Drupal Audit</h2>
              </div>
            </div>

            {/* Step Indicators */}
            <div className="flex items-center gap-2 mb-6 border-b border-[#e0e0e0] pb-3">
              {[1, 2, 3].map((s) => (
                <div key={s} className="flex items-center gap-2">
                  <div
                    className={`w-6 h-6 text-xs flex items-center justify-center font-bold ${
                      step === s
                        ? 'bg-[#0f62fe] text-white'
                        : step > s
                        ? 'bg-[#198038] text-white'
                        : 'bg-[#e0e0e0] text-[#525252]'
                    }`}
                  >
                    {s}
                  </div>
                  <span className="text-xs text-[#525252]">
                    {s === 1 ? 'Environment' : s === 2 ? 'Focus Area' : 'Contact'}
                  </span>
                  {s < 3 && <span className="text-[#8d8d8d] text-xs">&rarr;</span>}
                </div>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {step === 1 && (
                <div className="space-y-4 animate-in fade-in">
                  <div>
                    <label className="block text-xs font-semibold uppercase text-[#525252] mb-1">
                      Drupal Site URL *
                    </label>
                    <input
                      type="url"
                      required
                      value={formData.url}
                      onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                      placeholder="https://your-drupal-site.com"
                      className="w-full carbon-input h-10 px-3 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase text-[#525252] mb-1">
                      Current Drupal Version
                    </label>
                    <select
                      value={formData.drupalVersion}
                      onChange={(e) => setFormData({ ...formData, drupalVersion: e.target.value })}
                      className="w-full carbon-select h-10 px-3 text-sm"
                    >
                      <option value="drupal-7">Drupal 7 (Legacy)</option>
                      <option value="drupal-8">Drupal 8</option>
                      <option value="drupal-9">Drupal 9</option>
                      <option value="drupal-10">Drupal 10</option>
                      <option value="drupal-11">Drupal 11</option>
                      <option value="unknown">Not sure / Custom build</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase text-[#525252] mb-1">
                      Hosting Infrastructure
                    </label>
                    <select
                      value={formData.hosting}
                      onChange={(e) => setFormData({ ...formData, hosting: e.target.value })}
                      className="w-full carbon-select h-10 px-3 text-sm"
                    >
                      <option value="Acquia Cloud">Acquia Cloud</option>
                      <option value="Pantheon">Pantheon</option>
                      <option value="Platform.sh">Platform.sh / Upsun</option>
                      <option value="AWS / Self-Hosted">AWS / GCP / Self-Hosted</option>
                      <option value="Other">Other / On-Premise</option>
                    </select>
                  </div>

                  <div className="pt-3 flex justify-end">
                    <button
                      type="button"
                      onClick={() => formData.url && setStep(2)}
                      className="bg-[#0f62fe] text-white px-5 py-2.5 text-sm font-semibold hover:bg-[#0043ce] flex items-center gap-2"
                    >
                      <span>Next: Scope &amp; Focus</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4 animate-in fade-in">
                  <div>
                    <label className="block text-xs font-semibold uppercase text-[#525252] mb-2">
                      Primary Audit Focus
                    </label>
                    <div className="space-y-2">
                      {[
                        'Security & Vulnerability SA Analysis',
                        'Page Speed & TTFB Performance Bottlenecks',
                        'Migration Readiness & Module Deprecation',
                        'Database Query Load & Cache Tag Health',
                      ].map((item) => (
                        <label
                          key={item}
                          className={`flex items-center gap-3 p-3 border cursor-pointer text-sm ${
                            formData.primaryGoal === item
                              ? 'bg-[#d0e2ff] border-[#0f62fe] font-medium'
                              : 'bg-[#f4f4f4] border-[#e0e0e0] hover:bg-[#e6e8f1]'
                          }`}
                        >
                          <input
                            type="radio"
                            name="primaryGoal"
                            checked={formData.primaryGoal === item}
                            onChange={() => setFormData({ ...formData, primaryGoal: item })}
                            className="text-[#0f62fe]"
                          />
                          <span>{item}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 flex justify-between">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="border border-[#8d8d8d] text-[#161616] px-4 py-2 text-sm"
                    >
                      Back
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="bg-[#0f62fe] text-white px-5 py-2.5 text-sm font-semibold hover:bg-[#0043ce] flex items-center gap-2"
                    >
                      <span>Next: Contact Details</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-4 animate-in fade-in">
                  <div>
                    <label className="block text-xs font-semibold uppercase text-[#525252] mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Alex Miller"
                      className="w-full carbon-input h-10 px-3 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase text-[#525252] mb-1">
                      Work Email (for Report Delivery) *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="alex@company.com"
                      className="w-full carbon-input h-10 px-3 text-sm"
                    />
                  </div>

                  <div className="bg-[#f4f4f4] p-3 text-xs text-[#525252] border-l-2 border-[#0f62fe]">
                    Includes static analysis, Drupal Core SA check, PHP 8 compatibility score, and 30-minute
                    architectural readout call.
                  </div>

                  <div className="pt-3 flex justify-between">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="border border-[#8d8d8d] text-[#161616] px-4 py-2 text-sm"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      className="bg-[#0f62fe] text-white px-6 py-2.5 text-sm font-semibold hover:bg-[#0043ce]"
                    >
                      Generate Free Audit Report
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        ) : (
          <div className="text-center py-4 space-y-4 animate-in fade-in">
            <div className="w-16 h-16 bg-[#a7f0ba] text-[#198038] mx-auto flex items-center justify-center">
              <ShieldCheck size={36} />
            </div>
            <h3 className="text-2xl font-bold text-[#161616]">Audit Request Initialized</h3>
            <p className="text-sm text-[#525252] max-w-md mx-auto leading-relaxed">
              We have queued automated diagnostic probes for <strong className="text-[#161616]">{formData.url}</strong>.
              Your customized 12-point audit report is being generated and will be sent to{' '}
              <strong className="text-[#161616]">{formData.email}</strong> within 24 hours.
            </p>
            <div className="bg-[#f4f4f4] p-4 text-xs text-left text-[#525252] space-y-1.5 border border-[#e0e0e0]">
              <div className="font-semibold text-[#161616] mb-1">Queued Diagnostic Checks:</div>
              <div className="flex items-center gap-2"><CheckCircle2 size={14} className="text-[#198038]" /> Core &amp; Contrib Security Advisories (SA-CORE / SA-CONTRIB)</div>
              <div className="flex items-center gap-2"><CheckCircle2 size={14} className="text-[#198038]" /> Database slow-query log &amp; index fragmentation check</div>
              <div className="flex items-center gap-2"><CheckCircle2 size={14} className="text-[#198038]" /> Varnish &amp; Cache-Tags invalidation efficiency check</div>
              <div className="flex items-center gap-2"><CheckCircle2 size={14} className="text-[#198038]" /> PHP 8.2 / 8.3 deprecation detector scan</div>
            </div>
            <button
              onClick={handleClose}
              className="bg-[#0f62fe] text-white px-6 py-2.5 text-sm font-semibold hover:bg-[#0043ce]"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
