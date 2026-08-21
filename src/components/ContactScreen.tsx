import { useState, FormEvent } from 'react';
import { Mail, MapPin, ArrowRight, CheckCircle2, Copy, Check } from 'lucide-react';
import { QuoteRequest } from '../types';

export function ContactScreen() {
  const [formData, setFormData] = useState({
    fullName: '',
    workEmail: '',
    companyWebsite: '',
    serviceNeeded: '',
    projectDetails: '',
  });

  const [submittedQuote, setSubmittedQuote] = useState<QuoteRequest | null>(null);
  const [copiedRef, setCopiedRef] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.workEmail || !formData.serviceNeeded) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setSubmittedQuote({
        fullName: formData.fullName,
        workEmail: formData.workEmail,
        companyWebsite: formData.companyWebsite || 'Not specified',
        serviceNeeded: formData.serviceNeeded,
        projectDetails: formData.projectDetails,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      });
      setIsSubmitting(false);
    }, 600);
  };

  const handleReset = () => {
    setSubmittedQuote(null);
    setFormData({
      fullName: '',
      workEmail: '',
      companyWebsite: '',
      serviceNeeded: '',
      projectDetails: '',
    });
  };

  const handleCopyRef = () => {
    navigator.clipboard?.writeText?.('DF-REQ-' + Math.floor(100000 + Math.random() * 900000));
    setCopiedRef(true);
    setTimeout(() => setCopiedRef(false), 2000);
  };

  return (
    <main
      id="contact-screen-root"
      className="max-w-7xl mx-auto px-4 sm:px-8 py-12 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-16 w-full"
    >
      {/* Left Column: Context & Information (lg:col-span-5) */}
      <div className="lg:col-span-5 space-y-8 text-left">
        <div>
          <h1
            id="contact-main-heading"
            className="text-4xl md:text-5xl font-light mb-6 text-[#161616] tracking-tight leading-tight"
          >
            Let&apos;s build something exceptional together.
          </h1>
          <p className="text-[#525252] font-normal text-base leading-relaxed">
            Our enterprise architecture team is ready to assist with your next major deployment. Reach
            out to discuss infrastructure, support contracts, or custom development.
          </p>
        </div>

        <div className="space-y-4">
          {/* Contact Card 1 */}
          <div
            id="direct-inquiries-card"
            className="bg-[#f4f4f4] p-6 flex flex-col justify-between min-h-[140px] border-l-4 border-[#0f62fe] border border-[#e0e0e0]"
          >
            <div>
              <h3 className="text-lg font-semibold text-[#161616] mb-2">Direct Inquiries</h3>
              <p className="text-[#525252] text-sm mb-1 font-mono">hello@drupalforge.com</p>
              <p className="text-[#525252] text-sm font-mono">+1 (800) 555-0199</p>
            </div>
            <div className="flex justify-end mt-4">
              <Mail className="text-[#0f62fe]" size={22} />
            </div>
          </div>

          {/* Contact Card 2 */}
          <div
            id="global-headquarters-card"
            className="bg-[#f4f4f4] p-6 flex flex-col justify-between min-h-[140px] border border-[#e0e0e0]"
          >
            <div>
              <h3 className="text-lg font-semibold text-[#161616] mb-2">Global Headquarters</h3>
              <p className="text-[#525252] text-sm mb-1">100 Innovation Drive</p>
              <p className="text-[#525252] text-sm mb-1">Suite 400</p>
              <p className="text-[#525252] text-sm">Tech District, NY 10001</p>
            </div>
            <div className="flex justify-end mt-4">
              <MapPin className="text-[#6f6f6f]" size={22} />
            </div>
          </div>
        </div>

        {/* Modern Corporate Lobby Photo */}
        <div className="w-full h-48 bg-[#c6c6c6] relative overflow-hidden border border-[#e0e0e0] shadow-sm">
          <img
            id="contact-lobby-img"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBV3kW8Wk_Zu2nR4Pa--_19txdCBrISMjtHRz0OE3Ca7-JuPn1dFAw6pOQnLuHEf4sYbtkHZRh6RZuCkHsTS5AIO1uaCItWm2iRwhNF8QPz1aeshpquBjj6mGgr9dJU4AWyNSv9WiGxeuiWLBJD5GuZ-dt2iPDvAAe0bMHggifdRHdnq-5vUvZF0rfQD2BEYQk5NeLuikMCWfy5p6qBlXe2gwVI6PPk9dIUWxA4YPmJgPF0nOnxEaWe"
            alt="DrupalForge Stark Modern Enterprise Office Building Lobby"
            className="absolute inset-0 w-full h-full object-cover opacity-85 mix-blend-multiply"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      {/* Right Column: Form (lg:col-span-7) */}
      <div className="lg:col-span-7">
        <div
          id="contact-form-container"
          className="bg-white border border-[#e0e0e0] p-8 md:p-10 shadow-sm relative text-left"
        >
          {/* Decorative top bar for Carbon structural feel */}
          <div className="absolute top-0 left-0 w-full h-1 bg-[#c6c6c6]"></div>

          {!submittedQuote ? (
            <>
              <h2 id="contact-sales-heading" className="text-2xl font-semibold mb-8 text-[#161616]">
                Contact Sales
              </h2>

              <form id="quote-request-form" onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name Field */}
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold uppercase text-[#525252]" htmlFor="name">
                      Full Name *
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="e.g. Jane Doe"
                      className="block w-full carbon-input text-sm h-10 px-4 transition-colors"
                    />
                  </div>

                  {/* Email Field */}
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold uppercase text-[#525252]" htmlFor="email">
                      Work Email *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.workEmail}
                      onChange={(e) => setFormData({ ...formData, workEmail: e.target.value })}
                      placeholder="jane@company.com"
                      className="block w-full carbon-input text-sm h-10 px-4 transition-colors"
                    />
                  </div>
                </div>

                {/* Website URL Field */}
                <div className="space-y-2">
                  <label className="block text-xs font-semibold uppercase text-[#525252]" htmlFor="website">
                    Company Website URL
                  </label>
                  <input
                    id="website"
                    name="website"
                    type="url"
                    value={formData.companyWebsite}
                    onChange={(e) => setFormData({ ...formData, companyWebsite: e.target.value })}
                    placeholder="https://"
                    className="block w-full carbon-input text-sm h-10 px-4 transition-colors"
                  />
                </div>

                {/* Service Needed Dropdown */}
                <div className="space-y-2">
                  <label className="block text-xs font-semibold uppercase text-[#525252]" htmlFor="service">
                    Primary Service Needed *
                  </label>
                  <select
                    id="service"
                    name="service"
                    required
                    value={formData.serviceNeeded}
                    onChange={(e) => setFormData({ ...formData, serviceNeeded: e.target.value })}
                    className="block w-full carbon-select text-sm h-10 px-4 transition-colors cursor-pointer"
                  >
                    <option value="" disabled>
                      Select a service
                    </option>
                    <option value="Enterprise Architecture & Audit">Enterprise Architecture &amp; Audit</option>
                    <option value="System Migration (D7/8/9 to D10/11)">System Migration (D7/8/9 to D10/11)</option>
                    <option value="Managed 24/7 Support Contract">Managed 24/7 Support Contract</option>
                    <option value="Custom Module Development">Custom Module Development</option>
                    <option value="Theme Development (Canvas + SDC)">Theme Development (Canvas + SDC)</option>
                    <option value="Other Inquiry">Other Inquiry</option>
                  </select>
                </div>

                {/* Project Details */}
                <div className="space-y-2">
                  <label className="block text-xs font-semibold uppercase text-[#525252]" htmlFor="details">
                    Project Details &amp; Timeline
                  </label>
                  <textarea
                    id="details"
                    name="details"
                    rows={5}
                    required
                    value={formData.projectDetails}
                    onChange={(e) => setFormData({ ...formData, projectDetails: e.target.value })}
                    placeholder="Briefly describe your requirements..."
                    className="block w-full carbon-textarea text-sm p-4 transition-colors resize-y"
                  ></textarea>
                </div>

                {/* Submit Button */}
                <div className="pt-4">
                  <button
                    id="request-quote-submit-btn"
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full md:w-auto bg-[#0f62fe] text-white text-base h-12 min-w-[200px] px-6 flex justify-between items-center hover:bg-[#0043ce] transition-colors group cursor-pointer disabled:opacity-50"
                  >
                    <span>{isSubmitting ? 'Submitting...' : 'Request a Quote'}</span>
                    <ArrowRight
                      size={20}
                      className="transform group-hover:translate-x-1 transition-transform ml-4"
                    />
                  </button>
                </div>
              </form>
            </>
          ) : (
            /* Submission Confirmation State */
            <div id="quote-submission-confirmation" className="space-y-6 py-4 animate-in fade-in">
              <div className="flex items-center gap-3 text-[#198038]">
                <CheckCircle2 size={32} />
                <div>
                  <h3 className="text-xl font-bold text-[#161616]">Quote Request Received</h3>
                  <p className="text-xs text-[#525252]">
                    Confirmed at {submittedQuote.timestamp} &bull; Guaranteed &lt; 2-hour response SLA
                  </p>
                </div>
              </div>

              <div className="bg-[#f4f4f4] p-5 border border-[#e0e0e0] space-y-3 text-sm">
                <div className="flex justify-between items-center border-b border-[#e0e0e0] pb-2">
                  <span className="text-xs text-[#6f6f6f] uppercase font-semibold">Inquiry Ref</span>
                  <div className="flex items-center gap-2 font-mono font-bold text-[#0f62fe]">
                    <span>DF-REQ-849201</span>
                    <button
                      onClick={handleCopyRef}
                      title="Copy Reference Number"
                      className="p-1 hover:bg-[#e0e0e0] cursor-pointer"
                    >
                      {copiedRef ? <Check size={14} className="text-[#198038]" /> : <Copy size={14} />}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-[#6f6f6f] block">Client:</span>
                    <span className="font-semibold text-[#161616]">{submittedQuote.fullName}</span>
                  </div>
                  <div>
                    <span className="text-[#6f6f6f] block">Work Email:</span>
                    <span className="font-semibold text-[#161616]">{submittedQuote.workEmail}</span>
                  </div>
                  <div>
                    <span className="text-[#6f6f6f] block">Service:</span>
                    <span className="font-semibold text-[#161616]">{submittedQuote.serviceNeeded}</span>
                  </div>
                  <div>
                    <span className="text-[#6f6f6f] block">Website:</span>
                    <span className="font-semibold text-[#161616] truncate">
                      {submittedQuote.companyWebsite}
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-sm text-[#525252] leading-relaxed">
                Thank you. A Senior Drupal Architect has been assigned to review your technical
                specifications and will reach out shortly with our preliminary feasibility assessment
                and NDA if required.
              </p>

              <div className="flex gap-3 pt-2">
                <button
                  id="submit-another-quote-btn"
                  onClick={handleReset}
                  className="border border-[#0f62fe] text-[#0f62fe] px-5 py-2.5 text-sm font-semibold hover:bg-[#d0e2ff] cursor-pointer"
                >
                  Submit Another Inquiry
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
