import { X, Shield } from 'lucide-react';

interface LegalModalProps {
  type: 'privacy' | 'terms' | 'cookies' | null;
  onClose: () => void;
}

export function LegalModal({ type, onClose }: LegalModalProps) {
  if (!type) return null;

  return (
    <div
      id="legal-modal-backdrop"
      className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4 backdrop-blur-xs animate-in fade-in"
      onClick={onClose}
    >
      <div
        id="legal-modal-card"
        className="bg-white max-w-2xl w-full p-6 sm:p-8 border border-[#e0e0e0] shadow-2xl relative text-left max-h-[85vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-[#6f6f6f] hover:text-[#161616] cursor-pointer p-1"
        >
          <X size={20} />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-[#0f62fe] text-white flex items-center justify-center">
            <Shield size={22} />
          </div>
          <div>
            <span className="text-xs uppercase font-semibold text-[#0f62fe]">Legal &amp; Compliance</span>
            <h2 className="text-xl font-bold text-[#161616]">
              {type === 'privacy'
                ? 'Privacy Policy'
                : type === 'terms'
                ? 'Terms of Service'
                : 'Cookie & Tracking Preferences'}
            </h2>
          </div>
        </div>

        {type === 'privacy' && (
          <div className="space-y-4 text-xs text-[#525252] leading-relaxed">
            <p>
              <strong>Effective Date:</strong> January 1, 2024
            </p>
            <p>
              DrupalForge (&quot;we&quot;, &quot;our&quot;, &quot;us&quot;) respects the confidentiality of enterprise source code,
              infrastructure credentials, and diagnostic metadata provided during audits, migrations, and support
              agreements.
            </p>
            <h4 className="font-semibold text-sm text-[#161616]">1. Data Collection &amp; Audit Logs</h4>
            <p>
              Information collected through our audit intake forms, SLA dispatch tickets, or contact forms is
              strictly utilized to evaluate codebase architecture, perform vulnerability checks, and deliver technical
              proposals. We never sell or distribute client infrastructure topology to third parties.
            </p>
            <h4 className="font-semibold text-sm text-[#161616]">2. Non-Disclosure &amp; Enterprise Security</h4>
            <p>
              All custom Drupal module reviews and database health queries are executed under strict mutual
              Non-Disclosure Agreements (NDAs). SSH keys and read-only database credentials shared for diagnostics
              are stored in encrypted hardware security modules and purged upon engagement completion.
            </p>
          </div>
        )}

        {type === 'terms' && (
          <div className="space-y-4 text-xs text-[#525252] leading-relaxed">
            <p>
              <strong>Last Updated:</strong> January 1, 2024
            </p>
            <h4 className="font-semibold text-sm text-[#161616]">1. Enterprise SLA Guarantees</h4>
            <p>
              Support service response windows (P1 &lt; 15 mins, P2 &lt; 1 hr, P3 &lt; 4 hrs) apply to clients under
              active Managed Support Contracts. Incident response begins immediately upon automated ticket paging to
              the on-call engineering cluster.
            </p>
            <h4 className="font-semibold text-sm text-[#161616]">2. Migration &amp; Code Quality Standards</h4>
            <p>
              All custom Drupal modules and Single Directory Component implementations conform to PSR-12, Drupal Core
              Coding Standards, and pass PHP_CodeSniffer validation with zero automated regressions before production
              cutover.
            </p>
          </div>
        )}

        {type === 'cookies' && (
          <div className="space-y-4 text-xs text-[#525252] leading-relaxed">
            <p>
              We use strictly necessary technical cookies to maintain user session state and audit form
              progress. No third-party behavioral advertising cookies are placed on your browser.
            </p>
            <div className="space-y-2 pt-2">
              <label className="flex items-center gap-3 p-3 bg-[#f4f4f4] border border-[#e0e0e0]">
                <input type="checkbox" checked disabled className="text-[#0f62fe]" />
                <div>
                  <span className="font-bold text-[#161616]">Essential Platform Cookies (Required)</span>
                  <p className="text-[11px] text-[#6f6f6f]">Maintains active quote state and incident ticket dispatch tokens.</p>
                </div>
              </label>
            </div>
          </div>
        )}

        <div className="mt-6 pt-4 border-t border-[#e0e0e0] flex justify-end">
          <button
            onClick={onClose}
            className="bg-[#0f62fe] text-white px-5 py-2 text-sm font-semibold hover:bg-[#0043ce]"
          >
            I Understand
          </button>
        </div>
      </div>
    </div>
  );
}
