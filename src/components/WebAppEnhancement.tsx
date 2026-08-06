import React, { useState } from 'react';
import { 
  Gauge, Smartphone, LayoutDashboard, Zap, Search, Sparkles, 
  ArrowRight, ShieldCheck, RefreshCw, Layers, CheckCircle2, 
  AlertTriangle, ArrowUpRight, Code2
} from 'lucide-react';
import { WEB_APP_ENHANCEMENT_PILLARS, BEFORE_AFTER_COMPARISON } from '../data/agencyData';
const appEnhancementImg = '/images/app_enhancement_modernization.jpg';

interface WebAppEnhancementProps {
  onOpenConsultation: (serviceName?: string) => void;
  onNavigateToTab?: (tab: string) => void;
}

export const WebAppEnhancement: React.FC<WebAppEnhancementProps> = ({ 
  onOpenConsultation,
  onNavigateToTab
}) => {
  const [activeTab, setActiveTab] = useState<'after' | 'before'>('after');
  const [selectedPillarId, setSelectedPillarId] = useState<string>('speed-boost');

  const getIcon = (name: string) => {
    switch (name) {
      case 'Gauge': return <Gauge className="w-5 h-5 text-orange-400" />;
      case 'Smartphone': return <Smartphone className="w-5 h-5 text-amber-400" />;
      case 'LayoutDashboard': return <LayoutDashboard className="w-5 h-5 text-orange-400" />;
      case 'Zap': return <Zap className="w-5 h-5 text-amber-300" />;
      case 'Search': return <Search className="w-5 h-5 text-orange-400" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-amber-400" />;
      default: return <RefreshCw className="w-5 h-5 text-orange-400" />;
    }
  };

  return (
    <section id="enhancement" className="py-16 md:py-24 bg-neutral-950 relative border-b border-neutral-800">
      {/* Editorial Aesthetic Ambient Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/10 text-xs font-mono text-orange-400 border border-orange-500/20 mb-3">
            <RefreshCw className="w-3.5 h-3.5 text-orange-400" />
            <span>Legacy Modernization & Web App Re-Platforming</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mt-1">
            Web Application <span className="gradient-text-accent">Enhancement Engine</span>
          </h2>
          <p className="text-sm sm:text-base text-neutral-400 mt-4 leading-relaxed">
            Don't let an old static website drain your advertising budget. WEB-DEVS upgrades legacy sites into high-speed, interactive React & Next.js web applications engineered to win business.
          </p>
        </div>

        {/* Hero Visual Image Card */}
        <div className="mb-12 relative rounded-3xl overflow-hidden border border-neutral-800 shadow-2xl group max-w-5xl mx-auto">
          <img 
            src={appEnhancementImg} 
            alt="Web Application Modernization & Speed Enhancement" 
            className="w-full h-64 sm:h-80 lg:h-96 object-cover transform group-hover:scale-102 transition-transform duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-transparent flex items-end p-6 sm:p-10">
            <div>
              <span className="px-3 py-1 rounded-md text-[11px] font-mono font-bold bg-emerald-500 text-slate-950 uppercase tracking-wider mb-2 inline-block">
                ⚡ 10x Performance Upgrade
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                Transform Slow Static Pages into Modern Single-Page Web Apps
              </h3>
            </div>
          </div>
        </div>

        {/* Interactive Before vs After Upgrade Showcase */}
        <div className="p-6 sm:p-10 rounded-3xl bg-neutral-900/90 border border-neutral-800 glass-card mb-16 shadow-2xl">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-8 border-b border-neutral-800 pb-6">
            <div>
              <span className="text-xs font-mono font-bold text-orange-400 uppercase tracking-wider block mb-1">
                Comparative Performance Benchmark
              </span>
              <h3 className="text-2xl font-bold text-white tracking-tight">
                Legacy Static Website vs. Modern WEB-DEVS Web App
              </h3>
              <p className="text-xs text-neutral-400 mt-1">
                Toggle below to see the measurable transformation when upgrading to a modern web application architecture.
              </p>
            </div>

            {/* Toggle Switch */}
            <div className="flex items-center p-1.5 bg-neutral-950 rounded-2xl border border-neutral-800 shrink-0">
              <button
                onClick={() => setActiveTab('before')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                  activeTab === 'before'
                    ? 'bg-rose-950/80 text-rose-300 border border-rose-800/60 shadow-lg'
                    : 'text-neutral-400 hover:text-neutral-200'
                }`}
              >
                <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
                <span>Old Legacy Site</span>
              </button>
              <button
                onClick={() => setActiveTab('after')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                  activeTab === 'after'
                    ? 'bg-orange-500 text-neutral-950 shadow-lg shadow-orange-500/25 font-extrabold'
                    : 'text-neutral-400 hover:text-neutral-200'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-neutral-950" />
                <span>WEB-DEVS Enhanced App</span>
              </button>
            </div>
          </div>

          {/* Active Comparison Card Display */}
          {activeTab === 'after' ? (
            <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-neutral-900 via-orange-950/20 to-neutral-950 border border-orange-500/30">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-orange-400">
                    <Zap className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white">{BEFORE_AFTER_COMPARISON.after.label}</h4>
                    <span className="text-xs font-mono text-emerald-400">Status: Ultra-Fast & High Conversion</span>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  ⚡ 0.5s Load Time
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
                <div className="p-4 rounded-xl bg-neutral-950/70 border border-neutral-800 space-y-1">
                  <span className="text-neutral-400 font-mono">Page Load Speed:</span>
                  <p className="text-base font-extrabold text-emerald-400">{BEFORE_AFTER_COMPARISON.after.loadTime}</p>
                </div>
                <div className="p-4 rounded-xl bg-neutral-950/70 border border-neutral-800 space-y-1">
                  <span className="text-neutral-400 font-mono">Google Lighthouse Score:</span>
                  <p className="text-base font-extrabold text-emerald-400">{BEFORE_AFTER_COMPARISON.after.lighthouse}</p>
                </div>
                <div className="p-4 rounded-xl bg-neutral-950/70 border border-neutral-800 space-y-1">
                  <span className="text-neutral-400 font-mono">Mobile Touch Experience:</span>
                  <p className="text-base font-extrabold text-white">{BEFORE_AFTER_COMPARISON.after.mobile}</p>
                </div>
                <div className="p-4 rounded-xl bg-neutral-950/70 border border-neutral-800 space-y-1">
                  <span className="text-neutral-400 font-mono">Lead Capture System:</span>
                  <p className="text-base font-extrabold text-amber-300">{BEFORE_AFTER_COMPARISON.after.leadCapture}</p>
                </div>
                <div className="p-4 rounded-xl bg-neutral-950/70 border border-neutral-800 space-y-1">
                  <span className="text-neutral-400 font-mono">Google Search Visibility:</span>
                  <p className="text-base font-extrabold text-orange-400">{BEFORE_AFTER_COMPARISON.after.googleRank}</p>
                </div>
                <div className="p-4 rounded-xl bg-neutral-950/70 border border-neutral-800 space-y-1">
                  <span className="text-neutral-400 font-mono">Client Experience:</span>
                  <p className="text-base font-extrabold text-emerald-300">{BEFORE_AFTER_COMPARISON.after.userReaction}</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-6 sm:p-8 rounded-2xl bg-neutral-950/90 border border-rose-900/40">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400">
                    <AlertTriangle className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white">{BEFORE_AFTER_COMPARISON.before.label}</h4>
                    <span className="text-xs font-mono text-rose-400">Status: Underperforming & Losing Clients</span>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-mono bg-rose-500/10 text-rose-400 border border-rose-500/20">
                  🐌 6.4s Slow Load
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
                <div className="p-4 rounded-xl bg-neutral-900/80 border border-rose-900/30 space-y-1">
                  <span className="text-neutral-400 font-mono">Page Load Speed:</span>
                  <p className="text-base font-extrabold text-rose-400">{BEFORE_AFTER_COMPARISON.before.loadTime}</p>
                </div>
                <div className="p-4 rounded-xl bg-neutral-900/80 border border-rose-900/30 space-y-1">
                  <span className="text-neutral-400 font-mono">Google Lighthouse Score:</span>
                  <p className="text-base font-extrabold text-rose-400">{BEFORE_AFTER_COMPARISON.before.lighthouse}</p>
                </div>
                <div className="p-4 rounded-xl bg-neutral-900/80 border border-rose-900/30 space-y-1">
                  <span className="text-neutral-400 font-mono">Mobile Touch Experience:</span>
                  <p className="text-base font-extrabold text-neutral-300">{BEFORE_AFTER_COMPARISON.before.mobile}</p>
                </div>
                <div className="p-4 rounded-xl bg-neutral-900/80 border border-rose-900/30 space-y-1">
                  <span className="text-neutral-400 font-mono">Lead Capture System:</span>
                  <p className="text-base font-extrabold text-rose-300">{BEFORE_AFTER_COMPARISON.before.leadCapture}</p>
                </div>
                <div className="p-4 rounded-xl bg-neutral-900/80 border border-rose-900/30 space-y-1">
                  <span className="text-neutral-400 font-mono">Google Search Visibility:</span>
                  <p className="text-base font-extrabold text-rose-300">{BEFORE_AFTER_COMPARISON.before.googleRank}</p>
                </div>
                <div className="p-4 rounded-xl bg-neutral-900/80 border border-rose-900/30 space-y-1">
                  <span className="text-neutral-400 font-mono">Client Experience:</span>
                  <p className="text-base font-extrabold text-rose-400">{BEFORE_AFTER_COMPARISON.before.userReaction}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* 6 Core Pillars of Web Application Enhancement */}
        <div className="mb-14">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h3 className="text-2xl font-bold text-white tracking-tight">
              Our 6-Point Web Application Upgrade Blueprint
            </h3>
            <p className="text-xs sm:text-sm text-neutral-400 mt-2">
              Every site enhancement by WEB-DEVS incorporates these core architectural upgrades:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WEB_APP_ENHANCEMENT_PILLARS.map((pillar) => {
              const isSelected = selectedPillarId === pillar.id;
              return (
                <div
                  key={pillar.id}
                  onClick={() => setSelectedPillarId(pillar.id)}
                  className={`p-6 rounded-2xl cursor-pointer transition-all duration-300 border ${
                    isSelected
                      ? 'bg-neutral-900 border-orange-500/50 shadow-xl shadow-orange-500/10'
                      : 'bg-neutral-900/60 border-neutral-800 hover:border-neutral-700 hover:bg-neutral-900/90'
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-xl bg-neutral-950 border border-neutral-800">
                      {getIcon(pillar.iconName)}
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-orange-500/10 text-orange-400 border border-orange-500/20 text-[10px] font-mono font-semibold">
                      {pillar.badge}
                    </span>
                  </div>

                  <h4 className="text-base font-bold text-white mb-2">
                    {pillar.title}
                  </h4>
                  <p className="text-xs text-neutral-300 leading-relaxed mb-4">
                    {pillar.description}
                  </p>

                  <div className="pt-3 border-t border-neutral-800 flex items-center justify-between text-[11px]">
                    <span className="text-neutral-400 font-mono">Measured Impact:</span>
                    <span className="font-bold text-amber-300">{pillar.impact}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Action Callout Section */}
        <div className="p-8 rounded-3xl bg-gradient-to-r from-orange-950/40 via-neutral-900 to-neutral-900 border border-orange-500/30 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/10 text-orange-300 text-xs font-mono border border-orange-500/20">
              <ShieldCheck className="w-3.5 h-3.5 text-orange-400" />
              <span>Free 15-Minute Web App Enhancement Audit</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Ready to Upgrade Your Existing Business Website into a Modern Web App?
            </h3>
            <p className="text-xs sm:text-sm text-neutral-300 max-w-2xl">
              We audit your current site speed, Google search rank, and mobile responsiveness for free, then outline a 5-day enhancement blueprint.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0 w-full md:w-auto">
            <button
              onClick={() => onOpenConsultation('Web App Enhancement')}
              className="px-6 py-3.5 rounded-xl bg-orange-500 hover:bg-orange-400 text-neutral-950 font-bold text-xs shadow-xl shadow-orange-500/20 transition-all flex items-center justify-center gap-2"
            >
              <span>Get Free Enhancement Audit</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            {onNavigateToTab && (
              <button
                onClick={() => onNavigateToTab('case-studies')}
                className="px-6 py-3.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-neutral-200 border border-neutral-700 font-semibold text-xs transition-all flex items-center justify-center gap-2"
              >
                <span>View Case Studies</span>
                <ArrowUpRight className="w-4 h-4 text-orange-400" />
              </button>
            )}
          </div>
        </div>

      </div>
    </section>
  );
};
