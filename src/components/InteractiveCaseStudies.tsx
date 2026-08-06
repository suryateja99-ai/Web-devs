import React, { useState } from 'react';
import { 
  CheckCircle2, Smartphone, Monitor, ExternalLink, 
  ShieldCheck, ArrowUpRight, Code2, Layers,
  AlertTriangle, Filter, X, Sparkles, Layout, Globe, Github, Info, Cpu, Check
} from 'lucide-react';
import { PORTFOLIO_ITEMS, AGENCY_INFO } from '../data/agencyData';
import { PortfolioItem, PortfolioCategory } from '../types';
const caseStudiesImg = '/images/case_studies_showcase.jpg';

interface InteractiveCaseStudiesProps {
  onOpenConsultation: (serviceName?: string) => void;
  onNavigateToTab?: (tab: string) => void;
}

export const InteractiveCaseStudies: React.FC<InteractiveCaseStudiesProps> = ({ 
  onOpenConsultation,
}) => {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory | 'all'>('all');
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const [viewMode, setViewMode] = useState<'desktop' | 'mobile'>('desktop');

  const filteredItems = activeCategory === 'all'
    ? PORTFOLIO_ITEMS
    : PORTFOLIO_ITEMS.filter(item => item.category === activeCategory);

  const liveProjectsCount = PORTFOLIO_ITEMS.filter(i => i.category === 'live_projects').length;
  const uiConceptsCount = PORTFOLIO_ITEMS.filter(i => i.category === 'ui_concepts').length;
  const experimentsCount = PORTFOLIO_ITEMS.filter(i => i.category === 'experiments_components').length;

  return (
    <section id="case-studies" className="py-16 md:py-24 bg-neutral-950 relative border-b border-neutral-800">
      {/* Background Accent glow */}
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs font-mono font-semibold text-orange-400 uppercase tracking-widest px-3.5 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 inline-flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            100% Transparent Portfolio & Case Studies
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mt-3">
            Projects, Concepts & <span className="gradient-text-accent">UI Architecture</span>
          </h2>
          <p className="text-sm sm:text-base text-neutral-400 mt-3 leading-relaxed">
            A complete showcase of live web builds, professional concept prototypes, and reusable development components created to demonstrate engineering capability and problem-solving.
          </p>
        </div>

        {/* Honesty & Transparency Assurance Callout */}
        <div className="p-4 rounded-2xl bg-neutral-900/80 border border-neutral-800 text-xs mb-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 glass-card">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-orange-500/20 border border-orange-500/30 text-orange-400 flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-4 h-4" />
            </div>
            <div>
              <h4 className="font-bold text-white text-xs sm:text-sm">
                Transparent Classification
              </h4>
              <p className="text-neutral-400 text-[11px] sm:text-xs leading-relaxed mt-0.5">
                Every project below is clearly labeled. Live projects represent verified real applications. UI Concepts and Development Modules showcase design capabilities and architectural patterns without misleading visitors.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0 self-start md:self-center font-mono text-[11px]">
            <span className="px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-semibold">
              {liveProjectsCount} Live Project
            </span>
            <span className="px-2.5 py-1 rounded-md bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 font-semibold">
              {uiConceptsCount} UI Concepts
            </span>
            <span className="px-2.5 py-1 rounded-md bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-semibold">
              {experimentsCount} Components
            </span>
          </div>
        </div>

        {/* Case Studies Banner Image */}
        <div className="mb-10 relative rounded-3xl overflow-hidden border border-neutral-800 shadow-2xl group max-w-5xl mx-auto">
          <img 
            src={caseStudiesImg} 
            alt="Digital Agency Case Studies & Web App Showcase" 
            className="w-full h-56 sm:h-72 lg:h-80 object-cover transform group-hover:scale-102 transition-transform duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-transparent flex items-end p-6 sm:p-8">
            <div>
              <span className="px-3 py-1 rounded-md text-[10px] font-mono font-bold bg-amber-500 text-slate-950 uppercase tracking-wider mb-2 inline-block">
                Modern Digital Product Suite
              </span>
              <h3 className="text-lg sm:text-2xl font-bold text-white">
                Engineered for High Conversion, Mobile Speed, & Superior UI Performance
              </h3>
            </div>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
              activeCategory === 'all'
                ? 'bg-orange-500 text-neutral-950 font-bold shadow-lg shadow-orange-500/20 scale-105'
                : 'bg-neutral-900 text-neutral-400 border border-neutral-800 hover:text-white hover:border-neutral-700'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>All Portfolio Items</span>
            <span className="px-2 py-0.5 rounded-full bg-neutral-950/60 text-[10px] font-mono">
              {PORTFOLIO_ITEMS.length}
            </span>
          </button>

          <button
            onClick={() => setActiveCategory('live_projects')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
              activeCategory === 'live_projects'
                ? 'bg-emerald-500 text-neutral-950 font-bold shadow-lg shadow-emerald-500/20 scale-105'
                : 'bg-neutral-900 text-neutral-400 border border-neutral-800 hover:text-white hover:border-neutral-700'
            }`}
          >
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>1. Live Projects</span>
            <span className="px-2 py-0.5 rounded-full bg-emerald-950/80 text-emerald-400 text-[10px] font-mono font-bold">
              {liveProjectsCount}
            </span>
          </button>

          <button
            onClick={() => setActiveCategory('ui_concepts')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
              activeCategory === 'ui_concepts'
                ? 'bg-indigo-500 text-white font-bold shadow-lg shadow-indigo-500/20 scale-105'
                : 'bg-neutral-900 text-neutral-400 border border-neutral-800 hover:text-white hover:border-neutral-700'
            }`}
          >
            <Layout className="w-4 h-4 text-indigo-400" />
            <span>2. UI Concepts</span>
            <span className="px-2 py-0.5 rounded-full bg-indigo-950/80 text-indigo-300 text-[10px] font-mono font-bold">
              {uiConceptsCount}
            </span>
          </button>

          <button
            onClick={() => setActiveCategory('experiments_components')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
              activeCategory === 'experiments_components'
                ? 'bg-cyan-500 text-neutral-950 font-bold shadow-lg shadow-cyan-500/20 scale-105'
                : 'bg-neutral-900 text-neutral-400 border border-neutral-800 hover:text-white hover:border-neutral-700'
            }`}
          >
            <Cpu className="w-4 h-4 text-cyan-400" />
            <span>3. Experiments & Components</span>
            <span className="px-2 py-0.5 rounded-full bg-cyan-950/80 text-cyan-300 text-[10px] font-mono font-bold">
              {experimentsCount}
            </span>
          </button>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {filteredItems.map((item) => {
            const isLive = item.category === 'live_projects';
            const isConcept = item.category === 'ui_concepts';

            return (
              <div
                key={item.id}
                onClick={() => {
                  setSelectedItem(item);
                  setViewMode('desktop');
                }}
                className={`group rounded-2xl bg-neutral-900/90 border transition-all duration-300 hover:-translate-y-1.5 cursor-pointer flex flex-col overflow-hidden glass-card ${
                  isLive
                    ? 'border-emerald-500/40 hover:border-emerald-500 shadow-lg hover:shadow-emerald-500/10 ring-1 ring-emerald-500/20'
                    : isConcept
                    ? 'border-neutral-800 hover:border-indigo-500/60 shadow-lg hover:shadow-indigo-500/10'
                    : 'border-neutral-800 hover:border-cyan-500/60 shadow-lg hover:shadow-cyan-500/10'
                }`}
              >
                {/* Image Thumbnail with Overlay Badges */}
                <div className="relative h-48 overflow-hidden bg-neutral-950 border-b border-neutral-800">
                  <img
                    src={item.heroImage}
                    alt={item.title}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/30 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 z-10">
                    <span className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold border shadow-md flex items-center gap-1.5 ${
                      isLive
                        ? 'bg-emerald-950/90 border-emerald-500/50 text-emerald-300'
                        : isConcept
                        ? 'bg-indigo-950/90 border-indigo-500/50 text-indigo-300'
                        : 'bg-cyan-950/90 border-cyan-500/50 text-cyan-300'
                    }`}>
                      {isLive && <ShieldCheck className="w-3 h-3 text-emerald-400" />}
                      {isConcept && <Sparkles className="w-3 h-3 text-indigo-400" />}
                      {!isLive && !isConcept && <Code2 className="w-3 h-3 text-cyan-400" />}
                      {item.categoryBadge}
                    </span>

                    <span className="px-2 py-0.5 rounded-md bg-neutral-950/80 border border-neutral-700 text-neutral-300 text-[10px] font-mono">
                      {item.projectType}
                    </span>
                  </div>

                  {/* Hover Quick Action Indicator */}
                  <div className="absolute bottom-3 right-3 z-10">
                    <span className="px-3 py-1 rounded-lg bg-neutral-900/90 border border-neutral-700 text-neutral-200 text-xs font-semibold flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                      <span>Inspect Details</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-orange-400" />
                    </span>
                  </div>
                </div>

                {/* Card Content Body */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="text-base font-bold text-white group-hover:text-orange-300 transition-colors line-clamp-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-neutral-400 mt-2 line-clamp-2 leading-relaxed">
                      {item.overview}
                    </p>
                  </div>

                  {/* Tech Stack Pills */}
                  <div className="pt-2 border-t border-neutral-800">
                    <div className="flex flex-wrap gap-1.5">
                      {item.techStack.slice(0, 4).map((tech, idx) => (
                        <span key={idx} className="px-2 py-0.5 rounded bg-neutral-950 text-neutral-300 text-[10px] font-mono border border-neutral-800">
                          {tech}
                        </span>
                      ))}
                      {item.techStack.length > 4 && (
                        <span className="px-1.5 py-0.5 rounded bg-neutral-950 text-neutral-400 text-[10px] font-mono">
                          +{item.techStack.length - 4}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Footer status text */}
                  <div className="flex items-center justify-between text-[11px] font-medium text-neutral-400 pt-1">
                    <span className="text-orange-400 font-semibold group-hover:underline flex items-center gap-1">
                      View Full Details <ArrowUpRight className="w-3 h-3" />
                    </span>
                    <span className="font-mono text-[10px] text-neutral-500">
                      {item.status}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Ending Professional Statement Section */}
        <div className="p-8 sm:p-12 rounded-3xl bg-neutral-900/90 border border-neutral-800 text-center max-w-4xl mx-auto glass-card relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 transform translate-x-8 -translate-y-8 w-40 h-40 bg-orange-500/10 rounded-full blur-2xl pointer-events-none" />
          
          <div className="w-12 h-12 rounded-2xl bg-orange-500/10 border border-orange-500/30 text-orange-400 flex items-center justify-center mx-auto mb-4">
            <Sparkles className="w-6 h-6" />
          </div>

          <p className="text-base sm:text-xl font-medium text-slate-200 leading-relaxed max-w-3xl mx-auto italic">
            "Every project begins with understanding the client's business goals. I focus on creating scalable, modern, and user-friendly digital solutions tailored to each requirement."
          </p>

          <div className="mt-6 pt-6 border-t border-neutral-800/80 flex flex-col sm:flex-row items-center justify-center gap-4">
            <span className="text-xs text-neutral-400 font-mono">
              Ready to start your custom website or web portal project?
            </span>
            <button
              onClick={() => onOpenConsultation('Custom Business Website')}
              className="px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-400 text-neutral-950 font-bold text-xs shadow-lg shadow-orange-500/20 transition-all flex items-center gap-2"
            >
              <span>Get Free Consultation</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>

      {/* Full Detail Inspector Modal */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto animate-fadeIn">
          <div className="relative w-full max-w-4xl rounded-3xl bg-neutral-900 border border-neutral-800 text-white p-6 sm:p-8 shadow-2xl my-8 max-h-[90vh] overflow-y-auto">
            
            {/* Close Button */}
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-neutral-800 hover:bg-neutral-700 text-neutral-400 hover:text-white transition-colors z-20"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="mb-6">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className={`px-3 py-1 rounded-md text-xs font-mono font-bold border ${
                  selectedItem.category === 'live_projects'
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                    : selectedItem.category === 'ui_concepts'
                    ? 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40'
                    : 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'
                }`}>
                  {selectedItem.categoryBadge}
                </span>

                <span className="px-3 py-1 rounded-md bg-neutral-800 text-neutral-300 text-xs font-mono border border-neutral-700">
                  {selectedItem.projectType}
                </span>

                <span className="px-3 py-1 rounded-md bg-orange-500/10 text-orange-400 text-xs font-mono border border-orange-500/20">
                  Status: {selectedItem.status}
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {selectedItem.title}
              </h2>
            </div>

            {/* Device Viewport Preview Stage */}
            <div className="relative rounded-2xl overflow-hidden border border-neutral-800 bg-neutral-950 p-4 mb-6">
              
              {/* Chrome Header Controls */}
              <div className="flex items-center justify-between mb-3 text-xs border-b border-neutral-800 pb-2">
                <div className="flex items-center space-x-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                </div>

                <span className="font-mono text-[11px] text-neutral-400 truncate max-w-xs">
                  {selectedItem.isRealProject ? selectedItem.liveUrl : `https://${selectedItem.id}.web-devs.in`}
                </span>

                {/* Desktop / Mobile Switcher */}
                <div className="flex items-center gap-1 p-0.5 bg-neutral-900 rounded-lg border border-neutral-800">
                  <button
                    onClick={() => setViewMode('desktop')}
                    className={`p-1 rounded text-xs ${viewMode === 'desktop' ? 'bg-orange-500 text-neutral-950' : 'text-neutral-400'}`}
                    title="Desktop Preview"
                  >
                    <Monitor className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setViewMode('mobile')}
                    className={`p-1 rounded text-xs ${viewMode === 'mobile' ? 'bg-orange-500 text-neutral-950' : 'text-neutral-400'}`}
                    title="Mobile Touch Preview"
                  >
                    <Smartphone className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className={`transition-all duration-300 mx-auto ${viewMode === 'mobile' ? 'max-w-xs' : 'max-w-full'}`}>
                <img
                  src={selectedItem.heroImage}
                  alt={selectedItem.title}
                  className="w-full h-64 sm:h-80 object-cover object-top rounded-xl border border-neutral-800 shadow-2xl"
                  referrerPolicy="no-referrer"
                />
              </div>

              {selectedItem.lighthouseScore && (
                <div className="mt-4 pt-3 border-t border-neutral-800 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-xs">
                  <div className="p-2 rounded-lg bg-neutral-900 border border-neutral-800">
                    <span className="text-neutral-400 font-mono text-[10px]">Performance</span>
                    <p className="font-bold text-emerald-400 text-base">{selectedItem.lighthouseScore.performance}/100</p>
                  </div>
                  <div className="p-2 rounded-lg bg-neutral-900 border border-neutral-800">
                    <span className="text-neutral-400 font-mono text-[10px]">Accessibility</span>
                    <p className="font-bold text-emerald-400 text-base">{selectedItem.lighthouseScore.accessibility}/100</p>
                  </div>
                  <div className="p-2 rounded-lg bg-neutral-900 border border-neutral-800">
                    <span className="text-neutral-400 font-mono text-[10px]">Best Practices</span>
                    <p className="font-bold text-emerald-400 text-base">{selectedItem.lighthouseScore.bestPractices}/100</p>
                  </div>
                  <div className="p-2 rounded-lg bg-neutral-900 border border-neutral-800">
                    <span className="text-neutral-400 font-mono text-[10px]">SEO Score</span>
                    <p className="font-bold text-emerald-400 text-base">{selectedItem.lighthouseScore.seo}/100</p>
                  </div>
                </div>
              )}
            </div>

            {/* Overview & Problem / Solution Grid */}
            <div className="space-y-6 text-xs sm:text-sm">
              
              <div>
                <h4 className="font-bold text-white text-sm mb-1">Short Overview</h4>
                <p className="text-neutral-300 leading-relaxed">{selectedItem.overview}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-900/40 space-y-2">
                  <h4 className="font-bold text-rose-400 flex items-center gap-1.5 text-xs sm:text-sm">
                    <AlertTriangle className="w-4 h-4" />
                    <span>Business & User Problem</span>
                  </h4>
                  <p className="text-neutral-300 text-xs leading-relaxed">{selectedItem.problem}</p>
                </div>

                <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-900/40 space-y-2">
                  <h4 className="font-bold text-emerald-400 flex items-center gap-1.5 text-xs sm:text-sm">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Solution & Architecture Approach</span>
                  </h4>
                  <p className="text-neutral-300 text-xs leading-relaxed">{selectedItem.solution}</p>
                </div>
              </div>

              {/* Key Features & UI Highlights */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-bold text-white text-xs sm:text-sm mb-2">Key Features</h4>
                  <ul className="space-y-1.5">
                    {selectedItem.keyFeatures.map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-neutral-300 text-xs">
                        <Check className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-bold text-white text-xs sm:text-sm mb-2">UI & Design Highlights</h4>
                  <ul className="space-y-1.5">
                    {selectedItem.uiHighlights.map((hl, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-neutral-300 text-xs">
                        <Sparkles className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Technology Used */}
              <div>
                <h4 className="font-bold text-white text-xs sm:text-sm mb-2">Technologies Used</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedItem.techStack.map((tech, idx) => (
                    <span key={idx} className="px-2.5 py-1 rounded-md bg-neutral-800 text-neutral-200 text-xs font-mono border border-neutral-700">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-neutral-800 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  {selectedItem.isRealProject && selectedItem.liveUrl && (
                    <a
                      href={selectedItem.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition-all flex items-center gap-1.5 shadow-lg"
                    >
                      <Globe className="w-4 h-4" />
                      <span>Visit Live Application</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}

                  {!selectedItem.isRealProject && (
                    <span className="text-xs text-neutral-400 font-mono italic">
                      Note: This is a {selectedItem.categoryBadge.toLowerCase()} created to demonstrate capabilities.
                    </span>
                  )}
                </div>

                <button
                  onClick={() => {
                    const title = selectedItem.title;
                    setSelectedItem(null);
                    onOpenConsultation(`Inquiry based on ${title}`);
                  }}
                  className="px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-400 text-neutral-950 font-bold text-xs shadow-lg shadow-orange-500/20 transition-all flex items-center gap-2"
                >
                  <span>Request Custom Build for Your Business</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>

            </div>

          </div>
        </div>
      )}
    </section>
  );
};
