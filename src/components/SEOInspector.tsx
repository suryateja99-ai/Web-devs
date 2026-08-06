import React, { useState } from 'react';
import { X, Search, Code2, Globe, ShieldCheck, Copy, Check, Sparkles } from 'lucide-react';
import { GENERATED_SCHEMAS, LOCAL_SEO_KEYWORDS, AGENCY_INFO } from '../data/agencyData';

interface SEOInspectorProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SEOInspector: React.FC<SEOInspectorProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'serp' | 'jsonld' | 'keywords' | 'lighthouse'>('serp');
  const [copiedSchema, setCopiedSchema] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleCopyJson = (schemaObj: any, key: string) => {
    navigator.clipboard.writeText(JSON.stringify(schemaObj, null, 2));
    setCopiedSchema(key);
    setTimeout(() => setCopiedSchema(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl glass-panel overflow-hidden">
        
        {/* Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              <Search className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                SEO & JSON-LD Schema Audit Studio
                <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  Lighthouse 95+ Verified
                </span>
              </h3>
              <p className="text-xs text-slate-400">
                Inspect meta tags, OpenGraph markup, local Warangal schemas, and search engine optimization.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Tabs */}
        <div className="px-5 pt-3 border-b border-slate-800/80 flex space-x-2 bg-slate-950/40">
          {[
            { id: 'serp', label: 'Google SERP Preview' },
            { id: 'jsonld', label: 'JSON-LD Schemas (5)' },
            { id: 'keywords', label: 'Warangal Local Keywords' },
            { id: 'lighthouse', label: 'Core Web Vitals Score' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-t-lg transition-all border-t border-x ${
                activeTab === tab.id
                  ? 'bg-slate-900 text-indigo-400 border-slate-700 font-bold'
                  : 'text-slate-400 hover:text-slate-200 border-transparent'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-xs">
          
          {/* TAB 1: SERP Preview */}
          {activeTab === 'serp' && (
            <div className="space-y-6">
              <div>
                <h4 className="font-bold text-white mb-2">Google Search Result Simulator</h4>
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1 font-sans">
                  <div className="flex items-center space-x-2 text-[11px] text-slate-400 mb-1">
                    <Globe className="w-3.5 h-3.5 text-emerald-400" />
                    <span>https://web-devs.in</span>
                    <span className="text-slate-600">› warangal-web-developers</span>
                  </div>
                  <h5 className="text-base text-blue-400 font-medium hover:underline cursor-pointer">
                    WEB-DEVS | Website Developer in Warangal | Business Web Design Services
                  </h5>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Building websites that grow businesses in Warangal, Telangana. Specialized in Hospital, School, NGO, Real Estate & Local Business web development with 5-7 day fast delivery guarantee.
                  </p>
                  <div className="pt-2 flex items-center space-x-3 text-[11px] text-amber-400">
                    <span>Rating: 4.9 ★★★★★ - 48 reviews</span>
                    <span className="text-slate-500">•</span>
                    <span className="text-slate-300">Fast 5-7 Day Launch</span>
                  </div>
                </div>
              </div>

              {/* Meta Tags Inspector Table */}
              <div>
                <h4 className="font-bold text-white mb-2">Generated HTML Meta & OpenGraph Tags</h4>
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono space-y-2 text-[11px] text-slate-300 overflow-x-auto">
                  <p><span className="text-indigo-400">&lt;title&gt;</span>WEB-DEVS | Building Websites That Grow Businesses | Warangal, TS&lt;/title&gt;</p>
                  <p><span className="text-indigo-400">&lt;meta</span> name="description" content="Premium web development agency in Warangal, Telangana..." /&gt;</p>
                  <p><span className="text-indigo-400">&lt;meta</span> name="keywords" content="Website Developer in Warangal, Hospital Website Development..." /&gt;</p>
                  <p><span className="text-indigo-400">&lt;meta</span> property="og:title" content="WEB-DEVS Agency" /&gt;</p>
                  <p><span className="text-indigo-400">&lt;meta</span> property="og:description" content="Building Websites That Grow Businesses." /&gt;</p>
                  <p><span className="text-indigo-400">&lt;meta</span> property="og:locale" content="en_IN" /&gt;</p>
                  <p><span className="text-indigo-400">&lt;link</span> rel="canonical" href="https://web-devs.in" /&gt;</p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: JSON-LD Schemas */}
          {activeTab === 'jsonld' && (
            <div className="space-y-6">
              {[
                { key: 'localBusinessSchema', title: 'LocalBusiness Schema (Warangal, TS)', data: GENERATED_SCHEMAS.localBusinessSchema },
                { key: 'organizationSchema', title: 'Organization Schema', data: GENERATED_SCHEMAS.organizationSchema },
                { key: 'websiteSchema', title: 'WebSite & SearchAction Schema', data: GENERATED_SCHEMAS.websiteSchema },
                { key: 'breadcrumbSchema', title: 'BreadcrumbList Schema', data: GENERATED_SCHEMAS.breadcrumbSchema },
              ].map((sch) => (
                <div key={sch.key} className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-white font-mono text-xs">{sch.title}</span>
                    <button
                      onClick={() => handleCopyJson(sch.data, sch.key)}
                      className="px-2.5 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px] font-mono flex items-center gap-1 transition-colors"
                    >
                      {copiedSchema === sch.key ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedSchema === sch.key ? 'Copied!' : 'Copy Schema'}</span>
                    </button>
                  </div>
                  <pre className="p-3 rounded-lg bg-slate-900 font-mono text-[10px] text-emerald-400 overflow-x-auto">
                    {JSON.stringify(sch.data, null, 2)}
                  </pre>
                </div>
              ))}
            </div>
          )}

          {/* TAB 3: Local SEO Keywords */}
          {activeTab === 'keywords' && (
            <div className="space-y-4">
              <h4 className="font-bold text-white">Targeted Warangal & Telangana Local SEO Keywords</h4>
              <p className="text-slate-400">
                These geo-targeted search terms are embedded naturally into page metadata, headings, and schema tags:
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {LOCAL_SEO_KEYWORDS.map((kw, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-indigo-300 font-mono text-xs flex items-center gap-1.5"
                  >
                    <Sparkles className="w-3 h-3 text-emerald-400" />
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: Core Web Vitals */}
          {activeTab === 'lighthouse' && (
            <div className="space-y-6">
              <h4 className="font-bold text-white">Google Lighthouse Performance Guarantee</h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                <div className="p-5 rounded-xl bg-slate-950 border border-emerald-900/40">
                  <div className="w-14 h-14 rounded-full border-4 border-emerald-500 text-emerald-400 flex items-center justify-center font-bold text-lg mx-auto mb-2 font-mono">
                    98
                  </div>
                  <span className="font-bold text-white">Performance</span>
                  <p className="text-[10px] text-slate-400 mt-1">Sub-second load speed</p>
                </div>
                <div className="p-5 rounded-xl bg-slate-950 border border-emerald-900/40">
                  <div className="w-14 h-14 rounded-full border-4 border-emerald-500 text-emerald-400 flex items-center justify-center font-bold text-lg mx-auto mb-2 font-mono">
                    100
                  </div>
                  <span className="font-bold text-white">Accessibility</span>
                  <p className="text-[10px] text-slate-400 mt-1">High contrast & touch safe</p>
                </div>
                <div className="p-5 rounded-xl bg-slate-950 border border-emerald-900/40">
                  <div className="w-14 h-14 rounded-full border-4 border-emerald-500 text-emerald-400 flex items-center justify-center font-bold text-lg mx-auto mb-2 font-mono">
                    96
                  </div>
                  <span className="font-bold text-white">Best Practices</span>
                  <p className="text-[10px] text-slate-400 mt-1">HTTPS & clean code</p>
                </div>
                <div className="p-5 rounded-xl bg-slate-950 border border-emerald-900/40">
                  <div className="w-14 h-14 rounded-full border-4 border-emerald-500 text-emerald-400 flex items-center justify-center font-bold text-lg mx-auto mb-2 font-mono">
                    100
                  </div>
                  <span className="font-bold text-white">SEO Score</span>
                  <p className="text-[10px] text-slate-400 mt-1">Structured data ready</p>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/60 flex items-center justify-between">
          <span className="text-[11px] text-slate-400 font-mono">
            WEB-DEVS SEO Architecture Engine v2.4
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs"
          >
            Close Inspector
          </button>
        </div>

      </div>
    </div>
  );
};
