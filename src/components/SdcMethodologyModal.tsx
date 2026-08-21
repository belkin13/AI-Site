import { useState } from 'react';
import { Layers, CheckCircle2, Code2, FolderGit2, X } from 'lucide-react';

interface SdcMethodologyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SdcMethodologyModal({ isOpen, onClose }: SdcMethodologyModalProps) {
  const [activeTab, setActiveTab] = useState<'architecture' | 'schema' | 'twig'>('architecture');

  if (!isOpen) return null;

  return (
    <div
      id="sdc-modal-backdrop"
      className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4 backdrop-blur-xs animate-in fade-in"
      onClick={onClose}
    >
      <div
        id="sdc-modal-card"
        className="bg-white max-w-3xl w-full p-6 sm:p-8 border border-[#e0e0e0] shadow-2xl relative text-left max-h-[90vh] overflow-y-auto"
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
            <Layers size={22} />
          </div>
          <div>
            <span className="text-xs uppercase font-semibold text-[#0f62fe]">Frontend Engineering</span>
            <h2 className="text-2xl font-bold text-[#161616]">Single Directory Components (SDC) in Drupal</h2>
          </div>
        </div>

        <p className="text-sm text-[#525252] mb-6 leading-relaxed">
          Drupal 10 &amp; 11 SDC eliminates fragmented templates by co-locating Twig, CSS, JS, and JSON
          schema validation in a single self-contained directory.
        </p>

        {/* Tab Switcher */}
        <div className="flex border-b border-[#e0e0e0] mb-6 gap-6">
          <button
            onClick={() => setActiveTab('architecture')}
            className={`pb-2 text-sm font-semibold cursor-pointer ${
              activeTab === 'architecture'
                ? 'text-[#0f62fe] border-b-2 border-[#0f62fe]'
                : 'text-[#6f6f6f] hover:text-[#161616]'
            }`}
          >
            Directory Blueprint
          </button>
          <button
            onClick={() => setActiveTab('schema')}
            className={`pb-2 text-sm font-semibold cursor-pointer ${
              activeTab === 'schema'
                ? 'text-[#0f62fe] border-b-2 border-[#0f62fe]'
                : 'text-[#6f6f6f] hover:text-[#161616]'
            }`}
          >
            component.yml Schema
          </button>
          <button
            onClick={() => setActiveTab('twig')}
            className={`pb-2 text-sm font-semibold cursor-pointer ${
              activeTab === 'twig'
                ? 'text-[#0f62fe] border-b-2 border-[#0f62fe]'
                : 'text-[#6f6f6f] hover:text-[#161616]'
            }`}
          >
            Twig Render Tag
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === 'architecture' && (
          <div className="space-y-4 animate-in fade-in">
            <div className="bg-[#161616] text-[#f4f4f4] p-4 font-mono text-xs overflow-x-auto">
              <div className="text-[#78a9ff] mb-2 flex items-center gap-1.5 font-bold">
                <FolderGit2 size={16} />
                <span>themes/custom/forge_enterprise/components/card/</span>
              </div>
              <div className="pl-4 space-y-1 text-[#c6c6c6]">
                <div>├── card.component.yml <span className="text-[#8d8d8d]"># Strict JSON schema props &amp; slots</span></div>
                <div>├── card.twig          <span className="text-[#8d8d8d]"># Pure semantic HTML markup</span></div>
                <div>├── card.css           <span className="text-[#8d8d8d]"># Scoped PostCSS / Tailwind layer</span></div>
                <div>├── card.js            <span className="text-[#8d8d8d]"># Drupal.behaviors micro-interaction</span></div>
                <div>└── README.md          <span className="text-[#8d8d8d]"># Storybook &amp; Canvas documentation</span></div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              <div className="bg-[#f4f4f4] p-4 border border-[#e0e0e0]">
                <h4 className="font-semibold text-sm text-[#161616] mb-1">Auto-Enqueued Assets</h4>
                <p className="text-xs text-[#525252]">
                  CSS and JS only load when the component is actively rendered on the page, preventing asset bloat.
                </p>
              </div>
              <div className="bg-[#f4f4f4] p-4 border border-[#e0e0e0]">
                <h4 className="font-semibold text-sm text-[#161616] mb-1">Canvas &amp; Layout Builder</h4>
                <p className="text-xs text-[#525252]">
                  Directly surfaces component props in Drupal Experience Builder for no-code content authoring.
                </p>
              </div>
              <div className="bg-[#f4f4f4] p-4 border border-[#e0e0e0]">
                <h4 className="font-semibold text-sm text-[#161616] mb-1">WCAG 2.1 AA Compliant</h4>
                <p className="text-xs text-[#525252]">
                  Strict ARIA roles, focus management, and keyboard navigation baked into foundational component primitives.
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'schema' && (
          <div className="space-y-3 animate-in fade-in">
            <div className="bg-[#161616] text-[#78a9ff] p-4 font-mono text-xs overflow-x-auto">
              <pre>{`$schema: https://git.drupalcode.org/project/drupal/-/raw/HEAD/core/assets/schemas/v1/metadata.json
name: Enterprise Hero Card
status: experimental
props:
  type: object
  required:
    - title
    - cta_url
  properties:
    title:
      type: string
      title: Card Heading
    badge:
      type: string
      title: Status Badge Label
    cta_url:
      type: string
      title: Action URL
slots:
  body:
    title: Card Body Content`}</pre>
            </div>
            <p className="text-xs text-[#525252]">
              Provides compile-time and runtime validation to prevent broken templates and corrupt editorial inputs.
            </p>
          </div>
        )}

        {activeTab === 'twig' && (
          <div className="space-y-3 animate-in fade-in">
            <div className="bg-[#161616] text-[#a7f0ba] p-4 font-mono text-xs overflow-x-auto">
              <pre>{`{# Clean, readable Twig component embedding anywhere #}
{{ include('forge_enterprise:card', {
  title: node.label,
  badge: 'Enterprise Security',
  cta_url: path('entity.node.canonical', {'node': node.id}),
}, with_context = false) }}`}</pre>
            </div>
            <p className="text-xs text-[#525252]">
              Components can be reused in Twig templates, Views style plugins, Layout Builder sections, or decoupled endpoints.
            </p>
          </div>
        )}

        <div className="mt-6 pt-4 border-t border-[#e0e0e0] flex items-center justify-between">
          <div className="text-xs text-[#6f6f6f] flex items-center gap-1.5">
            <CheckCircle2 size={16} className="text-[#198038]" />
            <span>Used across all DrupalForge client production platforms</span>
          </div>
          <button
            onClick={onClose}
            className="bg-[#0f62fe] text-white px-5 py-2 text-sm font-semibold hover:bg-[#0043ce]"
          >
            Close Methodology
          </button>
        </div>
      </div>
    </div>
  );
}
