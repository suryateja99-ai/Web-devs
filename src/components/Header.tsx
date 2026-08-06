import React, { useState } from 'react';
import { Phone, MessageSquare, Menu, X, Sparkles, MapPin, RefreshCw, FolderKanban, Bot } from 'lucide-react';
import { AGENCY_INFO } from '../data/agencyData';
import { Logo } from './Logo';

interface HeaderProps {
  activeTab: string;
  onSelectTab: (tab: string) => void;
  onOpenConsultation: (initialService?: string) => void;
  onOpenSEOInspector: () => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  activeTab, 
  onSelectTab, 
  onOpenConsultation, 
  onOpenSEOInspector 
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navTabs = [
    { id: 'home', label: 'Home' },
    { id: 'ai-voice', label: 'AI Voice Operator', isFlagship: true },
    { id: 'case-studies', label: 'Case Studies' },
    { id: 'enhancement', label: 'App Enhancement' },
    { id: 'services', label: 'Services & Tech' },
    { id: 'process', label: 'Process & Why Us' },
    { id: 'contact', label: 'Contact & Location' },
  ];

  const handleTabClick = (tabId: string) => {
    onSelectTab(tabId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleWhatsAppClick = () => {
    const text = encodeURIComponent('Hi Web devs! I would like to get a free consultation for an AI Voice Agent or business website.');
    window.open(`https://wa.me/${AGENCY_INFO.whatsappNumber}?text=${text}`, '_blank');
  };

  return (
    <header id="header" className="sticky top-0 z-50 glass-panel border-b border-neutral-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo Component */}
          <div className="flex items-center gap-3 cursor-pointer select-none" onClick={() => handleTabClick('home')}>
            <Logo size="md" showTagline={false} />
            <span className="hidden xl:inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <MapPin className="w-2.5 h-2.5 text-emerald-400" /> Warangal, TS
            </span>
          </div>

          {/* Desktop Navigation Tabs */}
          <nav className="hidden lg:flex items-center space-x-1 text-xs font-semibold text-neutral-300 bg-neutral-950/90 p-1.5 rounded-2xl border border-neutral-800/80 shadow-md">
            {navTabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabClick(tab.id)}
                  className={`px-3 py-2 rounded-xl transition-all flex items-center gap-1.5 whitespace-nowrap ${
                    isActive
                      ? 'bg-emerald-500 text-neutral-950 font-extrabold shadow-sm'
                      : tab.isFlagship
                      ? 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 hover:bg-emerald-500/20 font-bold'
                      : 'text-neutral-300 hover:text-white hover:bg-neutral-900'
                  }`}
                >
                  {tab.id === 'ai-voice' && <Bot className={`w-3.5 h-3.5 ${isActive ? 'text-neutral-950' : 'text-emerald-400'}`} />}
                  {tab.id === 'enhancement' && <RefreshCw className={`w-3.5 h-3.5 ${isActive ? 'text-neutral-950' : 'text-teal-400'}`} />}
                  {tab.id === 'case-studies' && <FolderKanban className={`w-3.5 h-3.5 ${isActive ? 'text-neutral-950' : 'text-emerald-400'}`} />}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center space-x-2.5">
            <button
              onClick={handleWhatsAppClick}
              id="whatsapp-nav-btn"
              className="p-2.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 transition-all flex items-center gap-1.5 text-xs font-semibold"
            >
              <MessageSquare className="w-4 h-4 text-emerald-400" />
              <span>WhatsApp</span>
            </button>

            <button
              onClick={() => onOpenConsultation()}
              id="free-consultation-nav-btn"
              className="px-4.5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-500 hover:from-emerald-300 hover:to-teal-400 text-neutral-950 font-extrabold text-xs shadow-lg shadow-emerald-500/20 transition-all transform active:scale-95"
            >
              Get Consultation
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center lg:hidden space-x-2">
            <button
              onClick={handleWhatsAppClick}
              className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
              title="WhatsApp Chat"
            >
              <MessageSquare className="w-4 h-4" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-neutral-900 text-neutral-300 border border-neutral-800"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-emerald-400" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden glass-panel border-b border-neutral-800 px-4 pt-4 pb-6 space-y-3">
          <div className="flex flex-col space-y-1 font-semibold text-sm">
            {navTabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabClick(tab.id)}
                  className={`text-left px-3 py-2.5 rounded-xl transition-all flex items-center justify-between ${
                    isActive
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-neutral-950 font-bold'
                      : 'text-neutral-300 hover:bg-neutral-900 border-b border-neutral-900'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {tab.id === 'ai-voice' && <Bot className="w-4 h-4 text-emerald-400 animate-pulse" />}
                    {tab.id === 'enhancement' && <RefreshCw className="w-4 h-4 text-teal-400" />}
                    {tab.id === 'case-studies' && <FolderKanban className="w-4 h-4 text-emerald-400" />}
                    {tab.label}
                  </span>
                  {isActive && <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-neutral-950 text-white">Active Page</span>}
                </button>
              );
            })}
          </div>

          <div className="pt-2 flex flex-col gap-2.5">
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenConsultation(); }}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-400 text-neutral-950 font-bold text-sm shadow-lg shadow-emerald-500/20"
            >
              Get Free Consultation
            </button>
            <div className="grid grid-cols-2 gap-2">
              <a
                href={`tel:${AGENCY_INFO.phoneClean}`}
                className="py-2.5 rounded-xl bg-neutral-900 text-neutral-200 text-center font-medium text-xs flex items-center justify-center gap-2 border border-neutral-800"
              >
                <Phone className="w-4 h-4 text-emerald-400" /> Call Direct
              </a>
              <button
                onClick={handleWhatsAppClick}
                className="py-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 text-center font-medium text-xs flex items-center justify-center gap-2 border border-emerald-500/30"
              >
                <MessageSquare className="w-4 h-4" /> WhatsApp
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};


