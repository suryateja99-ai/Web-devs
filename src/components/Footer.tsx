import React from 'react';
import { Phone, MessageSquare, Star, RefreshCw, FolderKanban } from 'lucide-react';
import { AGENCY_INFO } from '../data/agencyData';
import { Logo } from './Logo';

interface FooterProps {
  onSelectTab?: (tab: string) => void;
  onOpenConsultation: () => void;
  onOpenSEOInspector: () => void;
}

export const Footer: React.FC<FooterProps> = ({ 
  onSelectTab, 
  onOpenConsultation, 
  onOpenSEOInspector 
}) => {
  const handleNav = (tabId: string) => {
    if (onSelectTab) {
      onSelectTab(tabId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent('Hi Web devs! I would like to get a quote for a website.');
    window.open(`https://wa.me/${AGENCY_INFO.whatsappNumber}?text=${text}`, '_blank');
  };

  return (
    <footer className="bg-[#06080b] border-t border-neutral-800/80 text-xs text-neutral-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-neutral-800">
          
          {/* Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <div className="cursor-pointer" onClick={() => handleNav('home')}>
              <Logo size="md" showTagline={true} />
            </div>

            <p className="text-neutral-400 leading-relaxed mt-2">
              Premium digital agency in Warangal, Telangana. Engineering high-converting web applications for Hospitals, Schools, NGOs, Real Estate & Local Businesses.
            </p>

            <div className="p-2.5 rounded-xl bg-neutral-900/80 border border-neutral-800 text-[11px] font-mono text-emerald-400 font-bold">
              ONE SOLUTION. ENDLESS POSSIBILITIES.
            </div>

            <div className="flex items-center space-x-2 text-amber-400 font-bold">
              <Star className="w-4 h-4 fill-amber-400" />
              <span>{AGENCY_INFO.googleRating}.0/5 Google Rating ({AGENCY_INFO.totalReviews} Google Reviews)</span>
            </div>

            <div className="pt-2 flex items-center gap-2">
              <a
                href={`tel:${AGENCY_INFO.phoneClean}`}
                className="px-3.5 py-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-neutral-200 border border-neutral-800 font-semibold flex items-center gap-1.5"
              >
                <Phone className="w-3.5 h-3.5 text-emerald-400" /> Call Direct
              </a>
              <button
                onClick={handleWhatsApp}
                className="px-3.5 py-2 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-semibold flex items-center gap-1.5"
              >
                <MessageSquare className="w-3.5 h-3.5" /> WhatsApp
              </button>
            </div>
          </div>

          {/* Individual Page Navigation Tabs */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-bold text-white font-mono">Navigation</h4>
            <ul className="space-y-2">
              <li><button onClick={() => handleNav('home')} className="hover:text-emerald-400 transition-colors">Home Overview</button></li>
              <li><button onClick={() => handleNav('ai-voice')} className="hover:text-emerald-400 transition-colors font-bold text-emerald-400 flex items-center gap-1">🤖 AI Voice Operator</button></li>
              <li><button onClick={() => handleNav('case-studies')} className="hover:text-emerald-400 transition-colors flex items-center gap-1 text-emerald-300"><FolderKanban className="w-3 h-3 text-emerald-400" /> Case Studies</button></li>
              <li><button onClick={() => handleNav('enhancement')} className="hover:text-teal-400 transition-colors flex items-center gap-1 text-teal-300"><RefreshCw className="w-3 h-3 text-teal-400" /> App Enhancement</button></li>
              <li><button onClick={() => handleNav('services')} className="hover:text-emerald-400 transition-colors">Services & Tech</button></li>
              <li><button onClick={() => handleNav('process')} className="hover:text-emerald-400 transition-colors">6-Step Process</button></li>
              <li><button onClick={() => handleNav('contact')} className="hover:text-emerald-400 transition-colors">Contact & Warangal</button></li>
            </ul>
          </div>

          {/* 6 Core Pillars */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-white font-mono">6 Core Services</h4>
            <ul className="space-y-2">
              <li><button onClick={() => handleNav('ai-voice')} className="hover:text-emerald-400 transition-colors font-bold text-emerald-400 flex items-center gap-2"><span>⚡</span> AI Voice Automation</button></li>
              <li><button onClick={() => handleNav('services')} className="hover:text-emerald-400 transition-colors flex items-center gap-2"><span className="text-emerald-400 font-mono">&lt;/&gt;</span> Web Development</button></li>
              <li><button onClick={() => handleNav('services')} className="hover:text-cyan-400 transition-colors flex items-center gap-2"><span className="text-cyan-400">📱</span> App Development</button></li>
              <li><button onClick={() => handleNav('services')} className="hover:text-amber-400 transition-colors flex items-center gap-2"><span className="text-amber-400">🖨️</span> Printing Services</button></li>
              <li><button onClick={() => handleNav('services')} className="hover:text-purple-400 transition-colors flex items-center gap-2"><span className="text-purple-400">📣</span> Digital Marketing</button></li>
              <li><button onClick={() => handleNav('services')} className="hover:text-orange-400 transition-colors flex items-center gap-2"><span className="text-orange-400">📈</span> Branding & Design</button></li>
            </ul>
          </div>

            {/* Location & Contact Info */}
            <div className="lg:col-span-3 space-y-3">
              <h4 className="text-sm font-bold text-white font-mono">Warangal Office</h4>
              <p className="leading-relaxed">
                {AGENCY_INFO.fullAddress}
              </p>
              <p className="text-neutral-400">
                Operating Hours: <strong className="text-white">{AGENCY_INFO.hours}</strong>
              </p>
              <a
                href={AGENCY_INFO.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-emerald-400 hover:text-emerald-300 underline font-medium"
              >
                Directions on Google Maps →
              </a>
            </div>

          </div>

          {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-neutral-400">
          <p>© 2026 Web devs Agency. All rights reserved. BUILD • GROW • SUCCEED.</p>
          <div className="flex items-center space-x-4">
            <span className="text-emerald-400 font-mono text-[11px]">Lighthouse 95+ Performance Guaranteed</span>
            <span className="text-neutral-700">|</span>
            <span className="text-neutral-400">Warangal, Telangana</span>
          </div>
        </div>

      </div>
    </footer>
  );
};


