import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TrustSection } from './components/TrustSection';
import { WebAppEnhancement } from './components/WebAppEnhancement';
import { InteractiveCaseStudies } from './components/InteractiveCaseStudies';
import { AIVoiceOperator } from './components/AIVoiceOperator';
import { ServicesGrid } from './components/ServicesGrid';
import { WhyChooseUs } from './components/WhyChooseUs';
import { ProcessTimeline } from './components/ProcessTimeline';
import { TechStack } from './components/TechStack';
import { Testimonials } from './components/Testimonials';
import { FAQSection } from './components/FAQSection';
import { ContactSection } from './components/ContactSection';
import { SEOInspector } from './components/SEOInspector';
import { ConsultationModal } from './components/ConsultationModal';
import { Footer } from './components/Footer';
import { SEOMetaHead } from './components/SEOMetaHead';
import { IndustryCategory } from './types';
import { MessageSquare, PhoneCall, RefreshCw, FolderKanban, Sparkles, ArrowRight, Home, ChevronRight, Bot, Zap, PhoneForwarded } from 'lucide-react';
import { AGENCY_INFO } from './data/agencyData';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>(() => {
    const hash = window.location.hash.replace('#', '');
    return ['home', 'ai-voice', 'case-studies', 'enhancement', 'services', 'process', 'contact'].includes(hash)
      ? hash
      : 'home';
  });

  const [selectedIndustry, setSelectedIndustry] = useState<IndustryCategory>('hospitals');
  const [consultationModalOpen, setConsultationModalOpen] = useState(false);
  const [initialServiceForModal, setInitialServiceForModal] = useState<string | undefined>(undefined);
  const [seoInspectorOpen, setSeoInspectorOpen] = useState(false);

  // Sync hash with activeTab
  const handleSelectTab = (tabId: string) => {
    setActiveTab(tabId);
    window.location.hash = tabId;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (['home', 'ai-voice', 'case-studies', 'enhancement', 'services', 'process', 'contact'].includes(hash)) {
        setActiveTab(hash);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleOpenConsultation = (serviceTitle?: string) => {
    setInitialServiceForModal(serviceTitle);
    setConsultationModalOpen(true);
  };

  const handleWhatsAppFloating = () => {
    const text = encodeURIComponent('Hi WEB-DEVS! I am looking for a website/web app for my business in Telangana. Can we talk?');
    window.open(`https://wa.me/${AGENCY_INFO.whatsappNumber}?text=${text}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-neutral-100 flex flex-col font-sans selection:bg-orange-500 selection:text-neutral-950">
      
      {/* Dynamic SEO Meta & Schema Head Injection */}
      <SEOMetaHead activeTab={activeTab} />

      {/* Shared Header with activeTab state */}
      <Header
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onOpenConsultation={handleOpenConsultation}
        onOpenSEOInspector={() => setSeoInspectorOpen(true)}
      />

      {/* Page Breadcrumb / Bar for Individual Tab Pages */}
      {activeTab !== 'home' && (
        <div className="bg-neutral-900/90 border-b border-neutral-800 py-3.5 px-4 sm:px-8 text-xs text-neutral-400">
          <div className="max-w-7xl mx-auto flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center space-x-2">
              <button 
                onClick={() => handleSelectTab('home')}
                className="hover:text-orange-400 transition-colors flex items-center gap-1 font-mono"
              >
                <Home className="w-3.5 h-3.5" /> Home
              </button>
              <ChevronRight className="w-3.5 h-3.5 text-neutral-600" />
              <span className="text-white font-bold capitalize font-mono text-orange-400">
                {activeTab.replace('-', ' ')} Page
              </span>
            </div>

            <div className="flex items-center space-x-2 text-[11px] font-mono text-neutral-400">
              <span>Navigating:</span>
              <button 
                onClick={() => handleSelectTab('case-studies')}
                className={`px-2 py-0.5 rounded border ${activeTab === 'case-studies' ? 'bg-orange-500/20 text-orange-300 border-orange-500/30 font-bold' : 'bg-neutral-950 border-neutral-800 hover:text-white'}`}
              >
                Case Studies
              </button>
              <button 
                onClick={() => handleSelectTab('enhancement')}
                className={`px-2 py-0.5 rounded border ${activeTab === 'enhancement' ? 'bg-orange-500/20 text-orange-300 border-orange-500/30 font-bold' : 'bg-neutral-950 border-neutral-800 hover:text-white'}`}
              >
                App Enhancement
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Container - Individual Page Tab Content */}
      <main className="flex-1">

        {/* PAGE 1: HOME */}
        {activeTab === 'home' && (
          <div>
            <Hero
              onOpenConsultation={handleOpenConsultation}
              selectedIndustry={selectedIndustry}
              onSelectIndustry={setSelectedIndustry}
            />

            <TrustSection />

            {/* Quick Teaser Cards for Flagship AI Voice Operator, App Enhancement & Case Studies */}
            <section className="py-12 bg-neutral-950 border-b border-neutral-800">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* FLAGSHIP BANNER: AI Voice Operator */}
                <div className="mb-6 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-emerald-950/90 via-neutral-900 to-cyan-950/90 border border-emerald-500/40 glass-card flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden brand-glow">
                  <div className="space-y-3 text-left max-w-2xl">
                    <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-mono font-bold border border-emerald-500/30 inline-flex items-center gap-1.5">
                      <Zap className="w-3.5 h-3.5 text-emerald-400 fill-emerald-400" /> FLAGSHIP PRODUCT: B2B AUTOMATION
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                      Web Devs AI Voice Operator
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      Transform your business calls with autonomous AI voice agents that dial, pitch, handle objections in natural Indian English ('Haa', 'Hmm'), and auto-bucket hot leads to WhatsApp!
                    </p>
                    <div className="flex flex-wrap gap-2 text-[11px] font-mono text-emerald-400 font-bold pt-1">
                      <span>• Human-like Fillers ("Haa", "Achaa")</span>
                      <span>• Real-Time Lead Bucketing</span>
                      <span>• Auto WhatsApp Dispatch</span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row md:flex-col gap-3 w-full md:w-auto flex-shrink-0">
                    <button
                      onClick={() => handleSelectTab('ai-voice')}
                      id="explore-ai-voice-operator-tab-btn"
                      className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 hover:from-emerald-300 hover:to-teal-300 text-neutral-950 font-extrabold text-xs shadow-xl shadow-emerald-500/20 transition-all flex items-center justify-center gap-2 active:scale-95 whitespace-nowrap"
                    >
                      <Bot className="w-4 h-4" />
                      <span>Explore AI Voice Operator Tab</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Enhancement Teaser Card */}
                  <div className="p-6 rounded-2xl bg-neutral-900/80 border border-neutral-800 glass-card flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <span className="px-3 py-1 rounded-full bg-teal-500/10 text-teal-400 text-xs font-mono border border-teal-500/20 inline-flex items-center gap-1.5">
                        <RefreshCw className="w-3.5 h-3.5 text-teal-400 animate-spin" /> Modernization Service
                      </span>
                      <h3 className="text-xl font-bold text-white tracking-tight">
                        Web Application Enhancement
                      </h3>
                      <p className="text-xs text-neutral-300 leading-relaxed">
                        Upgrade outdated, slow 2010s static websites into instant sub-second React & Next.js web applications with PWA mobile support and WhatsApp lead automation.
                      </p>
                    </div>
                    <button
                      onClick={() => handleSelectTab('enhancement')}
                      className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 text-neutral-950 font-bold text-xs shadow-md transition-all flex items-center justify-between"
                    >
                      <span>Explore App Enhancement Page</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Case Studies Teaser Card */}
                  <div className="p-6 rounded-2xl bg-neutral-900/80 border border-neutral-800 glass-card flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <span className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-300 text-xs font-mono border border-amber-500/20 inline-flex items-center gap-1.5">
                        <FolderKanban className="w-3.5 h-3.5 text-amber-400" /> Interactive Showcase
                      </span>
                      <h3 className="text-xl font-bold text-white tracking-tight">
                        Interactive Case Studies
                      </h3>
                      <p className="text-xs text-neutral-300 leading-relaxed">
                        Examine detailed breakdowns of problem, solution, measurable results (+310% bookings), technologies used, and mockups for Hospitals, Schools, Real Estate & Printing.
                      </p>
                    </div>
                    <button
                      onClick={() => handleSelectTab('case-studies')}
                      className="px-4 py-2.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-200 border border-neutral-700 font-bold text-xs transition-all flex items-center justify-between"
                    >
                      <span>Explore Case Studies Page</span>
                      <ArrowRight className="w-4 h-4 text-amber-400" />
                    </button>
                  </div>

                </div>
              </div>
            </section>

            <ServicesGrid onOpenConsultation={handleOpenConsultation} />
            
            <Testimonials />

            <ContactSection initialService={initialServiceForModal} />
          </div>
        )}

        {/* FLAGSHIP TAB PAGE: WEB DEVS AI VOICE OPERATOR */}
        {activeTab === 'ai-voice' && (
          <div>
            <AIVoiceOperator 
              onOpenConsultation={handleOpenConsultation}
              onNavigateToTab={handleSelectTab}
            />
          </div>
        )}

        {/* PAGE 2: CASE STUDIES */}
        {activeTab === 'case-studies' && (
          <div>
            <InteractiveCaseStudies
              onOpenConsultation={handleOpenConsultation}
              onNavigateToTab={handleSelectTab}
            />
          </div>
        )}

        {/* PAGE 3: APP ENHANCEMENT */}
        {activeTab === 'enhancement' && (
          <div>
            <WebAppEnhancement
              onOpenConsultation={handleOpenConsultation}
              onNavigateToTab={handleSelectTab}
            />
          </div>
        )}

        {/* PAGE 4: SERVICES & TECH */}
        {activeTab === 'services' && (
          <div>
            <ServicesGrid onOpenConsultation={handleOpenConsultation} />
            <TechStack />
          </div>
        )}

        {/* PAGE 5: PROCESS & WHY US */}
        {activeTab === 'process' && (
          <div>
            <ProcessTimeline onOpenConsultation={() => handleOpenConsultation()} />
            <WhyChooseUs />
          </div>
        )}

        {/* PAGE 7: CONTACT & FAQ */}
        {activeTab === 'contact' && (
          <div>
            <ContactSection initialService={initialServiceForModal} />
            <FAQSection onOpenConsultation={() => handleOpenConsultation()} />
          </div>
        )}

      </main>

      {/* Shared Footer */}
      <Footer
        onSelectTab={handleSelectTab}
        onOpenConsultation={() => handleOpenConsultation()}
        onOpenSEOInspector={() => setSeoInspectorOpen(true)}
      />

      {/* Floating Action Buttons / WhatsApp CTA */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end space-y-3">
        <a
          href={`tel:${AGENCY_INFO.phoneClean}`}
          className="p-3 rounded-full bg-neutral-900 border border-neutral-700 text-neutral-200 shadow-xl hover:scale-110 transition-transform hidden sm:flex items-center justify-center"
          title="Call Direct"
        >
          <PhoneCall className="w-5 h-5 text-emerald-400" />
        </a>

        <button
          onClick={handleWhatsAppFloating}
          id="floating-whatsapp-btn"
          className="p-3.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-neutral-950 font-bold shadow-2xl shadow-emerald-500/40 hover:scale-105 active:scale-95 transition-all flex items-center space-x-2 group"
          title="Chat on WhatsApp"
        >
          <MessageSquare className="w-6 h-6 fill-neutral-950 text-neutral-950" />
          <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 text-xs font-mono tracking-tight font-extrabold pr-1">
            WhatsApp Direct Chat
          </span>
        </button>
      </div>

      {/* Modals */}
      <ConsultationModal
        isOpen={consultationModalOpen}
        onClose={() => setConsultationModalOpen(false)}
        initialService={initialServiceForModal}
      />

      <SEOInspector
        isOpen={seoInspectorOpen}
        onClose={() => setSeoInspectorOpen(false)}
      />

    </div>
  );
}

