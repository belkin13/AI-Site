import { PageId } from '../types';
import { Compass, ShieldCheck, Handshake, Award, Users, CheckCircle, Clock } from 'lucide-react';

interface AboutScreenProps {
  onNavigate: (page: PageId) => void;
  onOpenCaseStudies: () => void;
}

export function AboutScreen({ onNavigate, onOpenCaseStudies }: AboutScreenProps) {
  return (
    <div id="about-screen-root" className="w-full">
      {/* Hero Section with technical grid pattern */}
      <section
        id="about-hero-section"
        className="relative pt-16 md:pt-24 pb-16 px-4 sm:px-8 bg-[#f4f4f4] border-b border-[#e0e0e0] overflow-hidden"
      >
        <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none"></div>

        <div className="max-w-6xl mx-auto relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="text-left">
            <h1
              id="about-hero-heading"
              className="text-4xl md:text-5xl font-semibold text-[#161616] leading-tight mb-6 tracking-tight"
            >
              Engineering Stability for Enterprise Drupal
            </h1>
            <p className="text-base md:text-lg font-normal text-[#525252] mb-8 max-w-xl leading-relaxed">
              We are an elite collective of senior Drupal architects dedicated to resolving complex
              technical debt, optimizing performance, and ensuring the long-term viability of your
              critical digital infrastructure.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                id="about-partner-btn"
                onClick={() => {
                  onNavigate('contact');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="bg-[#0f62fe] text-white px-6 py-3.5 font-semibold text-sm hover:bg-[#0043ce] transition-colors min-h-[48px] cursor-pointer shadow-sm"
              >
                Partner With Us
              </button>
              <button
                id="about-case-studies-btn"
                onClick={onOpenCaseStudies}
                className="border border-[#0f62fe] text-[#0f62fe] bg-white px-6 py-3.5 font-semibold text-sm hover:bg-[#d0e2ff] transition-colors min-h-[48px] cursor-pointer"
              >
                View Case Studies
              </button>
            </div>
          </div>

          <div className="relative h-[320px] sm:h-[380px] md:h-[400px] w-full bg-[#e0e2eb] border border-[#e0e0e0] overflow-hidden shadow-[0_4px_16px_rgba(0,0,0,0.1)]">
            <img
              id="about-team-img"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBqJ25a0AfYivrB3pBOD09WA_ni-Cxdx3Fc9HIsULc4n58e0G2Rfig-xZC0Z-sHhqAVQhJ_O128Cx4NViC6sbGZ06HcJQyHhSaqEkPsGSUyz9f-VSXkMqSLpyunAXWIVCb59rDKc-irnD9YCdl2AFpxU7B4Rp62pGESB3ZGh3ut-6khDkVDohqDY4DF7FkIka9ZPr7_RZx3XnIJtGwiSl35kqQtBkmQo1Zt34HjaGWMdt3cleRdAm5D"
              alt="DrupalForge engineering team collaborating on complex software codebases"
              className="w-full h-full object-cover grayscale opacity-90 mix-blend-multiply"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-[#0f62fe]/10 pointer-events-none"></div>
          </div>
        </div>
      </section>

      {/* Core Values Bento Grid */}
      <section id="about-philosophy-section" className="py-20 md:py-24 px-4 sm:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12 text-left">
            <h2 id="philosophy-heading" className="text-2xl md:text-3xl font-semibold text-[#161616] mb-3 tracking-tight">
              Our Technical Philosophy
            </h2>
            <p className="text-sm md:text-base text-[#525252] max-w-2xl leading-relaxed">
              We do not build disposable websites. We architect resilient systems designed for scale,
              security, and sustained operational excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Value 1 */}
            <div
              id="philosophy-card-architectural"
              className="bg-[#f4f4f4] p-8 border border-[#e0e0e0] flex flex-col h-full hover:bg-[#e6e8f1] transition-colors"
            >
              <div className="text-[#0f62fe] mb-6">
                <Compass size={36} />
              </div>
              <h3 className="text-xl font-semibold text-[#161616] mb-3 tracking-tight">
                Architectural Integrity
              </h3>
              <p className="text-sm text-[#525252] flex-grow leading-relaxed">
                We prioritize clean, maintainable code structures over quick fixes. Every solution is
                designed with technical longevity and system resilience as the primary metrics of
                success.
              </p>
            </div>

            {/* Value 2 */}
            <div
              id="philosophy-card-reliability"
              className="bg-[#f4f4f4] p-8 border border-[#e0e0e0] flex flex-col h-full hover:bg-[#e6e8f1] transition-colors"
            >
              <div className="text-[#0f62fe] mb-6">
                <ShieldCheck size={36} />
              </div>
              <h3 className="text-xl font-semibold text-[#161616] mb-3 tracking-tight">
                Uncompromising Reliability
              </h3>
              <p className="text-sm text-[#525252] flex-grow leading-relaxed">
                Enterprise systems demand zero downtime. We implement rigorous testing, automated
                deployments, and proactive monitoring to ensure absolute stability.
              </p>
            </div>

            {/* Value 3 */}
            <div
              id="philosophy-card-partnership"
              className="bg-[#f4f4f4] p-8 border border-[#e0e0e0] flex flex-col h-full hover:bg-[#e6e8f1] transition-colors md:col-span-3 lg:col-span-1"
            >
              <div className="text-[#0f62fe] mb-6">
                <Handshake size={36} />
              </div>
              <h3 className="text-xl font-semibold text-[#161616] mb-3 tracking-tight">
                Long-Term Partnership
              </h3>
              <p className="text-sm text-[#525252] flex-grow leading-relaxed">
                We view ourselves as an extension of your internal team. Our goal is to empower your
                organization through transparent communication and deep technical collaboration over
                years, not just months.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise / Team Stats */}
      <section
        id="about-seniority-section"
        className="py-20 md:py-24 px-4 sm:px-8 bg-[#161616] text-[#f4f4f4] border-y border-[#393939]"
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 space-y-6 text-left">
            <h2 id="seniority-heading" className="text-3xl font-semibold text-white tracking-tight">
              Seniority by Design
            </h2>
            <p className="text-sm md:text-base text-[#c6c6c6] leading-relaxed">
              DrupalForge was founded on a simple premise: complex problems require experienced minds.
              We do not employ junior developers to learn on your dime. Our entire roster consists of
              seasoned Drupal veterans who have navigated the most challenging enterprise
              migrations, decoupling projects, and performance optimizations in the industry.
            </p>
            <p className="text-sm md:text-base text-[#c6c6c6] leading-relaxed">
              When you engage with us, you are speaking directly to the engineers who will architect
              and execute your solution. No middle management, no communication breakdowns—just pure
              technical execution.
            </p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-px bg-[#393939] border border-[#393939]">
            {/* Stat 1 */}
            <div className="bg-[#161616] p-6 sm:p-8 flex flex-col justify-center text-left">
              <div className="flex items-center gap-2 mb-2">
                <Clock size={20} className="text-[#78a9ff]" />
                <span className="text-3xl sm:text-4xl font-semibold text-[#78a9ff]">15+</span>
              </div>
              <span className="text-xs text-[#c6c6c6] uppercase tracking-wider font-medium">
                Years Avg Experience
              </span>
            </div>

            {/* Stat 2 */}
            <div className="bg-[#161616] p-6 sm:p-8 flex flex-col justify-center text-left">
              <div className="flex items-center gap-2 mb-2">
                <Users size={20} className="text-[#78a9ff]" />
                <span className="text-3xl sm:text-4xl font-semibold text-[#78a9ff]">100%</span>
              </div>
              <span className="text-xs text-[#c6c6c6] uppercase tracking-wider font-medium">
                Senior Engineers
              </span>
            </div>

            {/* Stat 3 */}
            <div className="bg-[#161616] p-6 sm:p-8 flex flex-col justify-center text-left">
              <div className="flex items-center gap-2 mb-2">
                <Award size={20} className="text-[#78a9ff]" />
                <span className="text-3xl sm:text-4xl font-semibold text-[#78a9ff]">Acquia</span>
              </div>
              <span className="text-xs text-[#c6c6c6] uppercase tracking-wider font-medium">
                Certified Experts
              </span>
            </div>

            {/* Stat 4 */}
            <div className="bg-[#161616] p-6 sm:p-8 flex flex-col justify-center text-left">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle size={20} className="text-[#78a9ff]" />
                <span className="text-3xl sm:text-4xl font-semibold text-[#78a9ff]">24/7</span>
              </div>
              <span className="text-xs text-[#c6c6c6] uppercase tracking-wider font-medium">
                Incident Response
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
