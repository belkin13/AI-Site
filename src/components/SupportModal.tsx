import { useState, FormEvent } from 'react';
import { AlertTriangle, CheckCircle2, X } from 'lucide-react';

interface SupportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SupportModal({ isOpen, onClose }: SupportModalProps) {
  const [severity, setSeverity] = useState<'p1' | 'p2' | 'p3'>('p2');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    domain: '',
    description: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [ticketId, setTicketId] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setTicketId(`INC-${Math.floor(100000 + Math.random() * 900000)}`);
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div
      id="support-modal-backdrop"
      className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4 backdrop-blur-xs animate-in fade-in"
      onClick={handleClose}
    >
      <div
        id="support-modal-card"
        className="bg-white max-w-xl w-full p-6 sm:p-8 border border-[#e0e0e0] shadow-2xl relative text-left"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={handleClose}
          className="absolute top-5 right-5 text-[#6f6f6f] hover:text-[#161616] cursor-pointer p-1"
        >
          <X size={20} />
        </button>

        {!submitted ? (
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-[#da1e28] text-white flex items-center justify-center">
                <AlertTriangle size={22} />
              </div>
              <div>
                <span className="text-xs uppercase font-semibold text-[#da1e28]">
                  24/7 Incident Dispatch
                </span>
                <h2 className="text-xl font-bold text-[#161616]">Get Enterprise Drupal Support</h2>
              </div>
            </div>

            <p className="text-xs text-[#525252] mb-6">
              Connect directly with an on-call Senior Drupal Infrastructure Architect. SLA guaranteed response.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Severity Selector */}
              <div>
                <label className="block text-xs font-semibold uppercase text-[#525252] mb-2">
                  Incident Severity Level
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setSeverity('p1')}
                    className={`p-2.5 text-xs text-left border ${
                      severity === 'p1'
                        ? 'bg-[#da1e28] text-white border-[#da1e28] font-semibold'
                        : 'bg-[#f4f4f4] text-[#161616] border-[#e0e0e0]'
                    }`}
                  >
                    <div className="font-bold">P1 - Outage</div>
                    <div className="text-[10px] opacity-90">&lt; 15 min SLA</div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSeverity('p2')}
                    className={`p-2.5 text-xs text-left border ${
                      severity === 'p2'
                        ? 'bg-[#0f62fe] text-white border-[#0f62fe] font-semibold'
                        : 'bg-[#f4f4f4] text-[#161616] border-[#e0e0e0]'
                    }`}
                  >
                    <div className="font-bold">P2 - Degraded</div>
                    <div className="text-[10px] opacity-90">&lt; 1 hr SLA</div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSeverity('p3')}
                    className={`p-2.5 text-xs text-left border ${
                      severity === 'p3'
                        ? 'bg-[#161616] text-white border-[#161616] font-semibold'
                        : 'bg-[#f4f4f4] text-[#161616] border-[#e0e0e0]'
                    }`}
                  >
                    <div className="font-bold">P3 - Advisory</div>
                    <div className="text-[10px] opacity-90">&lt; 4 hr SLA</div>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase text-[#525252] mb-1">
                    Contact Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your Name"
                    className="w-full carbon-input h-10 px-3 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-[#525252] mb-1">
                    Work Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@company.com"
                    className="w-full carbon-input h-10 px-3 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-[#525252] mb-1">
                  Target Domain / Environment *
                </label>
                <input
                  type="text"
                  required
                  value={formData.domain}
                  onChange={(e) => setFormData({ ...formData, domain: e.target.value })}
                  placeholder="e.g. portal.enterprise.com (Acquia / Pantheon / AWS)"
                  className="w-full carbon-input h-10 px-3 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-[#525252] mb-1">
                  Issue Summary &amp; Error Messages
                </label>
                <textarea
                  rows={3}
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Describe symptoms, recent deployments, or fatal error logs..."
                  className="w-full carbon-textarea p-3 text-sm"
                ></textarea>
              </div>

              <div className="pt-2 flex justify-between items-center">
                <span className="text-xs text-[#6f6f6f]">Immediate on-call paging</span>
                <button
                  type="submit"
                  className="bg-[#da1e28] text-white px-6 py-2.5 text-sm font-semibold hover:bg-[#ba1b23] cursor-pointer"
                >
                  Dispatch Incident Response
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="text-center py-4 space-y-4 animate-in fade-in">
            <div className="w-16 h-16 bg-[#a7f0ba] text-[#198038] mx-auto flex items-center justify-center">
              <CheckCircle2 size={36} />
            </div>
            <h3 className="text-2xl font-bold text-[#161616]">Incident Dispatched</h3>
            <p className="text-sm text-[#525252] max-w-md mx-auto leading-relaxed">
              Ticket <strong className="font-mono text-[#0f62fe]">{ticketId}</strong> has been created and paged to the
              primary on-call architect team. An acknowledgment email has been routed to{' '}
              <strong className="text-[#161616]">{formData.email}</strong>.
            </p>
            <div className="bg-[#f4f4f4] p-4 text-xs text-left space-y-2 border border-[#e0e0e0]">
              <div className="flex justify-between">
                <span className="text-[#6f6f6f]">Target Domain:</span>
                <span className="font-semibold">{formData.domain}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6f6f6f]">SLA Response Window:</span>
                <span className="font-semibold text-[#da1e28]">
                  {severity === 'p1' ? '< 15 Minutes' : severity === 'p2' ? '< 1 Hour' : '< 4 Hours'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6f6f6f]">Emergency Bridge:</span>
                <span className="font-mono text-[#0f62fe]">+1 (800) 555-0199 ext. 9</span>
              </div>
            </div>
            <button
              onClick={handleClose}
              className="bg-[#0f62fe] text-white px-6 py-2.5 text-sm font-semibold hover:bg-[#0043ce]"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
