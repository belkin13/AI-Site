import { PageId } from '../types';
import { Shield, PenTool, Puzzle, ArrowLeftRight, CheckCircle2, ArrowRight, Rocket } from 'lucide-react';

interface HomeScreenProps {
  onNavigate: (page: PageId) => void;
  onOpenAudit: () => void;
  onOpenSupport: () => void;
}

export function HomeScreen({ onNavigate, onOpenAudit, onOpenSupport }: HomeScreenProps) {
  return (
    <div id="home-screen-root" className="w-full">
      {/* Hero Section */}
      <section
        id="home-hero-section"
        className="px-4 sm:px-8 py-16 md:py-24 lg:py-28 bg-[#f4f4f4] border-b border-[#e0e0e0]"
      >
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 space-y-6 text-left">
            <h1
              id="hero-heading"
              className="text-4xl md:text-5xl lg:text-[3.25rem] font-semibold leading-[1.15] text-[#161616] tracking-tight"
            >
              Reliable Partners for Expert Drupal Support
            </h1>
            <p className="text-base md:text-lg text-[#6f6f6f] font-normal max-w-2xl leading-relaxed">
              We specialize in enterprise-grade maintenance, optimization, and scalable development for
              mission-critical Drupal platforms. Ensuring stability so you can focus on growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                id="hero-get-support-btn"
                onClick={onOpenSupport}
                className="bg-[#0f62fe] text-white px-6 py-3.5 min-h-[48px] font-semibold hover:bg-[#0043ce] transition-colors flex items-center justify-center gap-2 cursor-pointer text-sm md:text-base shadow-[0_2px_6px_rgba(15,98,254,0.2)]"
              >
                <span>Get Drupal Support</span>
                <ArrowRight size={18} />
              </button>
              <button
                id="hero-request-audit-btn"
                onClick={onOpenAudit}
                className="border border-[#0f62fe] text-[#0f62fe] bg-transparent px-6 py-3.5 min-h-[48px] font-semibold hover:bg-[#d0e2ff] transition-colors cursor-pointer text-sm md:text-base"
              >
                Request a Free Audit
              </button>
            </div>
          </div>

          <div className="flex-1 w-full relative h-72 sm:h-80 md:h-[400px] bg-[#e0e2eb] overflow-hidden shadow-[0_4px_16px_rgba(0,0,0,0.08)] border border-[#e0e0e0]">
            <img
              id="hero-architecture-img"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDukmGOanZ5yQ9YV8BTlRqfg2EM8INndUY2za3Bwqb7M3NM6Brxfou3y25SW7sVk5Zpb0c26lOxbtfCySElfqqVcFpjDZxYy9dAqwwkw5KoCR4VSgt4FW0WBBds6ZqRxP5QnXI41i70or3pFkxJX8YKp_pDoEJ5MnZpxNd5YmAxOiOKlknHD-dbF5hPesD1542MFgfylHDrUxkjRdTXSlB7u80pR8mJLiTGFpjbHk_ChS4LOfACdjrN"
              alt="DrupalForge Enterprise Architecture: Built for Stability & Scale"
              className="object-cover w-full h-full"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Company Intro */}
      <section id="company-intro-section" className="px-4 sm:px-8 py-16 md:py-20 bg-white">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <h2 id="intro-heading" className="text-2xl md:text-3xl font-semibold text-[#161616] tracking-tight">
            Built for B2B &amp; Marketing Agencies
          </h2>
          <p className="text-[#6f6f6f] font-normal text-base md:text-lg leading-relaxed max-w-3xl mx-auto">
            DrupalForge bridges the gap between high-level marketing strategy and deep technical
            execution. We act as your silent technical partner, providing robust backend support,
            security updates, and performance tuning specifically tailored for B2B enterprises and
            fast-paced agency environments.
          </p>
        </div>
      </section>

      {/* Core Services Grid */}
      <section
        id="core-services-section"
        className="px-4 sm:px-8 py-20 bg-[#f4f4f4] border-y border-[#e0e0e0]"
      >
        <div className="max-w-6xl mx-auto">
          <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2 id="core-services-heading" className="text-3xl font-semibold text-[#161616] tracking-tight">
              Core Services
            </h2>
            <button
              id="view-all-services-link-btn"
              onClick={() => {
                onNavigate('services');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-[#0f62fe] font-semibold hover:underline flex items-center gap-1.5 cursor-pointer text-sm group"
            >
              <span>View all services</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Service Card 1 */}
            <div
              id="home-service-card-security"
              onClick={() => {
                onNavigate('services');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="bg-white p-6 border-l-4 border-[#0f62fe] hover:bg-[#f8f9fa] transition-colors group cursor-pointer shadow-[0_2px_6px_rgba(0,0,0,0.06)] flex flex-col justify-between"
            >
              <div>
                <div className="text-[#0f62fe] mb-4">
                  <Shield size={32} />
                </div>
                <h3 className="font-semibold text-lg mb-2 text-[#161616]">Security &amp; Updates</h3>
                <p className="text-sm text-[#6f6f6f] font-normal leading-relaxed">
                  Proactive monitoring and core/module updates to keep your platform secure.
                </p>
              </div>
              <div className="mt-4 pt-4 border-t border-[#f4f4f4] flex items-center text-xs font-semibold text-[#0f62fe] opacity-0 group-hover:opacity-100 transition-opacity">
                <span>Learn more</span>
                <ArrowRight size={12} className="ml-1" />
              </div>
            </div>

            {/* Service Card 2 */}
            <div
              id="home-service-card-theme"
              onClick={() => {
                onNavigate('services');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="bg-white p-6 border-l-4 border-[#0f62fe] hover:bg-[#f8f9fa] transition-colors group cursor-pointer shadow-[0_2px_6px_rgba(0,0,0,0.06)] flex flex-col justify-between"
            >
              <div>
                <div className="text-[#0f62fe] mb-4">
                  <PenTool size={32} />
                </div>
                <h3 className="font-semibold text-lg mb-2 text-[#161616]">Theme Development</h3>
                <p className="text-sm text-[#6f6f6f] font-normal leading-relaxed">
                  Pixel-perfect, accessible, and performant frontend execution.
                </p>
              </div>
              <div className="mt-4 pt-4 border-t border-[#f4f4f4] flex items-center text-xs font-semibold text-[#0f62fe] opacity-0 group-hover:opacity-100 transition-opacity">
                <span>Learn more</span>
                <ArrowRight size={12} className="ml-1" />
              </div>
            </div>

            {/* Service Card 3 */}
            <div
              id="home-service-card-modules"
              onClick={() => {
                onNavigate('services');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="bg-white p-6 border-l-4 border-[#0f62fe] hover:bg-[#f8f9fa] transition-colors group cursor-pointer shadow-[0_2px_6px_rgba(0,0,0,0.06)] flex flex-col justify-between"
            >
              <div>
                <div className="text-[#0f62fe] mb-4">
                  <Puzzle size={32} />
                </div>
                <h3 className="font-semibold text-lg mb-2 text-[#161616]">Custom Modules</h3>
                <p className="text-sm text-[#6f6f6f] font-normal leading-relaxed">
                  Bespoke backend functionality engineered to your exact business rules.
                </p>
              </div>
              <div className="mt-4 pt-4 border-t border-[#f4f4f4] flex items-center text-xs font-semibold text-[#0f62fe] opacity-0 group-hover:opacity-100 transition-opacity">
                <span>Learn more</span>
                <ArrowRight size={12} className="ml-1" />
              </div>
            </div>

            {/* Service Card 4 */}
            <div
              id="home-service-card-migrations"
              onClick={() => {
                onNavigate('services');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="bg-white p-6 border-l-4 border-[#0f62fe] hover:bg-[#f8f9fa] transition-colors group cursor-pointer shadow-[0_2px_6px_rgba(0,0,0,0.06)] flex flex-col justify-between"
            >
              <div>
                <div className="text-[#0f62fe] mb-4">
                  <ArrowLeftRight size={32} />
                </div>
                <h3 className="font-semibold text-lg mb-2 text-[#161616]">Migrations</h3>
                <p className="text-sm text-[#6f6f6f] font-normal leading-relaxed">
                  Seamless data transfer from legacy systems or older Drupal versions.
                </p>
              </div>
              <div className="mt-4 pt-4 border-t border-[#f4f4f4] flex items-center text-xs font-semibold text-[#0f62fe] opacity-0 group-hover:opacity-100 transition-opacity">
                <span>Learn more</span>
                <ArrowRight size={12} className="ml-1" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-choose-us-section" className="px-4 sm:px-8 py-20 bg-white">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-12 md:gap-16 items-center">
          <div className="flex-1 w-full h-80 sm:h-96 bg-[#e0e2eb] relative shadow-[0_4px_16px_rgba(0,0,0,0.1)] border border-[#e0e0e0] overflow-hidden">
            <img
              id="why-us-office-img"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAzfYTvXsRcNbIoR624-4qDVD4j38KNeUTxA2ZdDHNLKb7JXv36Bm2Rs374mjH5CLT3oxkF5YGO-uOhx6D9ZWvWOfzuqmw4_VxfF8Pkl4ULSXEqk1Si57bCmeFIVm7b2PEmJQw06NTP9EjwtvsWRfTMz3jpjfCP5RgXmAT6dNZWyel_V7B4LSebP-Nx8y-ODg9Kijpnf7niMXIlcJ163w_lbURGfWJxwW-38SBbnrpXo6KAaV-UR6d9"
              alt="DrupalForge office environment with analytics tablet and architectural blueprints"
              className="object-cover w-full h-full"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="flex-1 space-y-8 text-left">
            <h2 id="why-partner-heading" className="text-3xl font-semibold text-[#161616] tracking-tight">
              Why Partner With Us
            </h2>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <CheckCircle2 size={24} className="text-[#198038] fill-[#198038] text-white shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-[#161616] text-base md:text-lg">
                    Deep Drupal Expertise
                  </h4>
                  <p className="text-sm text-[#6f6f6f] font-normal mt-1 leading-relaxed">
                    Our team exclusively focuses on Drupal, bringing years of specialized
                    architectural knowledge.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-4">
                <CheckCircle2 size={24} className="text-[#198038] fill-[#198038] text-white shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-[#161616] text-base md:text-lg">
                    Enterprise Stability
                  </h4>
                  <p className="text-sm text-[#6f6f6f] font-normal mt-1 leading-relaxed">
                    We enforce strict coding standards and CI/CD pipelines to guarantee high
                    availability.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-4">
                <CheckCircle2 size={24} className="text-[#198038] fill-[#198038] text-white shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-[#161616] text-base md:text-lg">
                    Transparent Communication
                  </h4>
                  <p className="text-sm text-[#6f6f6f] font-normal mt-1 leading-relaxed">
                    Direct access to senior developers, clear reporting, and no account management fluff.
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Engagement Process */}
      <section
        id="engagement-process-section"
        className="px-4 sm:px-8 py-20 bg-[#f4f4f4] border-y border-[#e0e0e0]"
      >
        <div className="max-w-6xl mx-auto text-center mb-16">
          <h2 id="process-heading" className="text-3xl font-semibold text-[#161616] tracking-tight">
            Our Engagement Process
          </h2>
        </div>

        <div className="max-w-5xl mx-auto relative">
          {/* Connecting Line on desktop */}
          <div className="hidden md:block absolute top-6 left-6 right-6 h-[1px] bg-[#e0e0e0] z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
            {/* Step 1 */}
            <div className="flex flex-col items-center md:items-start bg-white md:bg-transparent p-6 md:p-0 shadow-sm md:shadow-none border md:border-none border-[#e0e0e0]">
              <div className="w-12 h-12 bg-[#0f62fe] text-white flex items-center justify-center font-bold text-lg mb-4 shadow-[0_2px_6px_rgba(15,98,254,0.3)]">
                1
              </div>
              <h4 className="font-semibold text-[#161616] text-lg mb-2">Consult</h4>
              <p className="text-sm text-[#6f6f6f] font-normal text-center md:text-left leading-relaxed">
                Align on business goals and technical requirements.
              </p>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col items-center md:items-start bg-white md:bg-transparent p-6 md:p-0 shadow-sm md:shadow-none border md:border-none border-[#e0e0e0]">
              <div className="w-12 h-12 bg-white text-[#0f62fe] border border-[#0f62fe] flex items-center justify-center font-bold text-lg mb-4">
                2
              </div>
              <h4 className="font-semibold text-[#161616] text-lg mb-2">Audit</h4>
              <p className="text-sm text-[#6f6f6f] font-normal text-center md:text-left leading-relaxed">
                Comprehensive code and security review of current state.
              </p>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col items-center md:items-start bg-white md:bg-transparent p-6 md:p-0 shadow-sm md:shadow-none border md:border-none border-[#e0e0e0]">
              <div className="w-12 h-12 bg-white text-[#0f62fe] border border-[#0f62fe] flex items-center justify-center font-bold text-lg mb-4">
                3
              </div>
              <h4 className="font-semibold text-[#161616] text-lg mb-2">Execute</h4>
              <p className="text-sm text-[#6f6f6f] font-normal text-center md:text-left leading-relaxed">
                Implement fixes, upgrades, and new features systematically.
              </p>
            </div>

            {/* Step 4 */}
            <div className="flex flex-col items-center md:items-start bg-white md:bg-transparent p-6 md:p-0 shadow-sm md:shadow-none border md:border-none border-[#e0e0e0]">
              <div className="w-12 h-12 bg-white text-[#0f62fe] border border-[#0f62fe] flex items-center justify-center font-bold text-lg mb-4">
                4
              </div>
              <h4 className="font-semibold text-[#161616] text-lg mb-2">Optimize</h4>
              <p className="text-sm text-[#6f6f6f] font-normal text-center md:text-left leading-relaxed">
                Continuous monitoring and performance tuning.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section id="home-final-cta-section" className="px-4 sm:px-8 py-24 bg-white text-center">
        <div className="max-w-2xl mx-auto space-y-6">
          <h2 id="final-cta-heading" className="text-3xl md:text-4xl font-semibold text-[#161616] tracking-tight">
            Ready to Forge a Better Site?
          </h2>
          <p className="text-[#6f6f6f] font-normal text-base md:text-lg leading-relaxed">
            Partner with experts who understand the complexities of enterprise Drupal architecture.
          </p>
          <div className="pt-4">
            <button
              id="home-start-today-btn"
              onClick={() => {
                onNavigate('contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="bg-[#0f62fe] text-white px-8 py-4 min-h-[48px] font-semibold text-base md:text-lg hover:bg-[#0043ce] transition-colors inline-flex items-center gap-2.5 shadow-[0_2px_8px_rgba(15,98,254,0.25)] cursor-pointer"
            >
              <span>Start Today</span>
              <Rocket size={20} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
