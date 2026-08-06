import React, { useState } from 'react';
import { 
  CheckCircle2, Gauge, Smartphone, Monitor, ExternalLink, 
  Sparkles, Layers, ShieldCheck, ArrowUpRight, Clock 
} from 'lucide-react';
import { FEATURED_PROJECT, UPCOMING_PROJECTS } from '../data/agencyData';

interface FeaturedWorkProps {
  onOpenConsultation: (initialService?: string) => void;
}

export const FeaturedWork: React.FC<FeaturedWorkProps> = ({ onOpenConsultation }) => {
  const [viewMode, setViewMode] = useState<'desktop' | 'mobile'>('desktop');

  return (
    <section id="work" className="py-16 md:py-24 bg-slate-950/80 relative border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-mono font-medium text-indigo-400 uppercase tracking-widest px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20">
            Proven Client Case Study
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mt-3">
            Featured Enterprise Web Architecture
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-3">
            Real problem breakdown, custom engineering solution, and measured business impact.
          </p>
        </div>

        {/* Featured Case Study Main Card */}
        <div className="p-6 sm:p-10 rounded-3xl bg-slate-900/90 border border-slate-800 glass-card shadow-2xl mb-16">
          
          <div className="flex flex-col lg:flex-row items-start justify-between gap-8 mb-8">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="px-3 py-1 rounded-md bg-indigo-500/10 text-indigo-300 text-xs font-semibold border border-indigo-500/20">
                  {FEATURED_PROJECT.clientType}
                </span>
                <span className="px-3 py-1 rounded-md bg-emerald-500/10 text-emerald-400 text-xs font-semibold border border-emerald-500/20 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> Verified Implementation
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                {FEATURED_PROJECT.title}
              </h3>
              <p className="text-sm text-indigo-300 font-medium mt-1">
                {FEATURED_PROJECT.tagline}
              </p>
            </div>

            {/* View Mode Toggle */}
            <div className="flex items-center gap-1.5 p-1 bg-slate-950 rounded-xl border border-slate-800 shrink-0">
              <button
                onClick={() => setViewMode('desktop')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
                  viewMode === 'desktop' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Monitor className="w-4 h-4" /> Desktop Preview
              </button>
              <button
                onClick={() => setViewMode('mobile')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
                  viewMode === 'mobile' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Smartphone className="w-4 h-4" /> Mobile Preview
              </button>
            </div>
          </div>

          {/* Screenshot & Dual Preview Stage */}
          <div className="relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 p-4 sm:p-6 mb-10 shadow-inner">
            <div className={`transition-all duration-500 mx-auto ${viewMode === 'mobile' ? 'max-w-sm' : 'max-w-5xl'}`}>
              <img
                src="/images/featured_project_preview.jpg"
                alt="WEB-DEVS Business Agency Platform Case Study Screenshots"
                className="w-full h-auto rounded-xl object-cover shadow-2xl border border-slate-800"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Live Performance Audit Overlay */}
            <div className="mt-6 pt-4 border-t border-slate-800 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
              <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                <span className="text-xs text-slate-400 font-mono">Performance</span>
                <p className="text-xl font-bold text-emerald-400">{FEATURED_PROJECT.lighthouseScore.performance}/100</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                <span className="text-xs text-slate-400 font-mono">Accessibility</span>
                <p className="text-xl font-bold text-emerald-400">{FEATURED_PROJECT.lighthouseScore.accessibility}/100</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                <span className="text-xs text-slate-400 font-mono">Best Practices</span>
                <p className="text-xl font-bold text-emerald-400">{FEATURED_PROJECT.lighthouseScore.bestPractices}/100</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                <span className="text-xs text-slate-400 font-mono">SEO Score</span>
                <p className="text-xl font-bold text-emerald-400">{FEATURED_PROJECT.lighthouseScore.seo}/100</p>
              </div>
            </div>
          </div>

          {/* 3 Pillar Breakdown: Problem, Solution, Result */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            
            <div className="p-5 rounded-2xl bg-rose-950/20 border border-rose-900/40 text-xs space-y-2">
              <h4 className="text-sm font-bold text-rose-400 flex items-center gap-1.5">
                ⚠️ The Business Problem
              </h4>
              <p className="text-slate-300 leading-relaxed">
                {FEATURED_PROJECT.problem}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-indigo-950/20 border border-indigo-900/40 text-xs space-y-2">
              <h4 className="text-sm font-bold text-indigo-300 flex items-center gap-1.5">
                ⚡ Our Web-Devs Solution
              </h4>
              <p className="text-slate-300 leading-relaxed">
                {FEATURED_PROJECT.solution}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-emerald-950/20 border border-emerald-900/40 text-xs space-y-2">
              <h4 className="text-sm font-bold text-emerald-400 flex items-center gap-1.5">
                📈 Measured Business Results
              </h4>
              <div className="space-y-1.5 pt-1">
                {FEATURED_PROJECT.results.map((res, idx) => (
                  <div key={idx} className="flex items-center justify-between border-b border-emerald-900/30 pb-1">
                    <span className="text-slate-300 font-medium">{res.label}</span>
                    <span className="font-extrabold text-emerald-400">{res.metric}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Technology Used Badges */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-slate-800">
            <div>
              <span className="text-xs font-mono font-medium text-slate-400 block mb-2">Technology Used:</span>
              <div className="flex flex-wrap gap-2">
                {FEATURED_PROJECT.techStack.map((tech, idx) => (
                  <span key={idx} className="px-2.5 py-1 rounded-md bg-slate-800 text-slate-300 text-xs font-mono border border-slate-700">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <button
              onClick={() => onOpenConsultation('Hospital Web Portal')}
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-md transition-all flex items-center gap-2"
            >
              <span>Build A Similar Web Portal</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Live Under Development Notice */}
        <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 glass-card">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h4 className="text-base font-bold text-white flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-400 animate-spin" />
                More Enterprise Projects Currently Under Development
              </h4>
              <p className="text-xs text-slate-400 mt-1">
                We maintain active client NDA confidentiality while completing live build stages.
              </p>
            </div>
            <span className="text-xs font-mono text-indigo-300 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 shrink-0">
              Live Work-in-Progress Tracker
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {UPCOMING_PROJECTS.map((proj, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 text-xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white">{proj.name}</span>
                  <span className="font-mono text-[10px] text-indigo-400">{proj.completion}</span>
                </div>
                <p className="text-slate-400">{proj.type}</p>
                <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div
                    className="bg-indigo-500 h-full rounded-full transition-all duration-1000"
                    style={{ width: proj.completion }}
                  />
                </div>
                <p className="text-[10px] text-emerald-400 font-mono">Status: {proj.status}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
