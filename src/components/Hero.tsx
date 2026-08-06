import React from 'react';
import { ArrowRight, MessageSquare, Star, CheckCircle2, ShieldCheck, Zap, PhoneCall, Sparkles, Code2, Smartphone, Printer, Megaphone, TrendingUp } from 'lucide-react';
import { AGENCY_INFO, INDUSTRIES_DATA } from '../data/agencyData';
import { IndustryCategory } from '../types';

interface HeroProps {
  onOpenConsultation: (initialService?: string) => void;
  selectedIndustry: IndustryCategory;
  onSelectIndustry: (ind: IndustryCategory) => void;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenConsultation,
  selectedIndustry,
  onSelectIndustry,
}) => {
  const currentIndObj = INDUSTRIES_DATA.find((i) => i.id === selectedIndustry) || INDUSTRIES_DATA[0];

  const handleWhatsApp = () => {
    const text = encodeURIComponent(`Hi Web devs! I am interested in a website for my business (${currentIndObj.name}). Let's discuss!`);
    window.open(`https://wa.me/${AGENCY_INFO.whatsappNumber}?text=${text}`, '_blank');
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative pt-8 pb-16 md:pt-14 md:pb-24 overflow-hidden border-b border-neutral-800/80 bg-[#080b0e]">
      {/* Background Glow Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-emerald-500/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[300px] h-[300px] bg-teal-500/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Tagline & Rating Badge */}
        <div className="flex flex-col items-center justify-center mb-6 space-y-2">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-neutral-900/90 border border-emerald-500/30 text-xs text-slate-300 shadow-xl">
            <span className="flex items-center text-amber-400 font-bold">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400 mr-1" />
              {AGENCY_INFO.googleRating} Google Rating
            </span>
            <span className="text-neutral-700">•</span>
            <span className="text-emerald-400 font-bold font-mono tracking-wider">
              BUILD • GROW • SUCCEED
            </span>
            <span className="text-neutral-700">•</span>
            <span className="text-teal-300 font-medium flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-teal-400" /> 100% Mobile Ready
            </span>
          </div>
        </div>

        {/* Hero Headline & Intro */}
        <div className="text-center max-w-4xl mx-auto mb-8">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15] mb-5">
            Build Your Business Website That <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-500 bg-clip-text text-transparent">
              Actually Gets Customers.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl mx-auto font-normal">
            WEB-DEVS is the premier <strong className="text-white font-semibold">Web Developer</strong> & <strong className="text-white font-semibold">Mobile App Development</strong> agency in Warangal, Telangana. We offer top-tier <strong className="text-white font-semibold">Website Designing Services</strong>, iOS & Android mobile apps, and high-performance React web applications designed to grow your business.
          </p>
        </div>

        {/* 5 Service Pillars Banner (Directly inspired by bottom of uploaded logo) */}
        <div className="max-w-4xl mx-auto mb-10 p-4 rounded-2xl bg-neutral-900/90 border border-neutral-800/90 glass-card">
          <div className="text-center mb-3">
            <span className="text-[11px] font-mono font-extrabold uppercase tracking-widest text-emerald-400">
              ONE SOLUTION. ENDLESS POSSIBILITIES.
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-center">
            {/* 1. Web Development */}
            <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex flex-col items-center justify-center transition-all hover:scale-105">
              <Code2 className="w-5 h-5 text-emerald-400 mb-1" />
              <span className="text-xs font-bold text-white">Web Development</span>
            </div>

            {/* 2. App Development */}
            <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 flex flex-col items-center justify-center transition-all hover:scale-105">
              <Smartphone className="w-5 h-5 text-cyan-400 mb-1" />
              <span className="text-xs font-bold text-white">App Development</span>
            </div>

            {/* 3. Printing Services */}
            <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex flex-col items-center justify-center transition-all hover:scale-105">
              <Printer className="w-5 h-5 text-amber-400 mb-1" />
              <span className="text-xs font-bold text-white">Printing Services</span>
            </div>

            {/* 4. Digital Marketing */}
            <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-400 flex flex-col items-center justify-center transition-all hover:scale-105">
              <Megaphone className="w-5 h-5 text-purple-400 mb-1" />
              <span className="text-xs font-bold text-white">Digital Marketing</span>
            </div>

            {/* 5. Branding & Design */}
            <div className="col-span-2 sm:col-span-1 p-2.5 rounded-xl bg-orange-500/10 border border-orange-500/30 text-orange-400 flex flex-col items-center justify-center transition-all hover:scale-105">
              <TrendingUp className="w-5 h-5 text-orange-400 mb-1" />
              <span className="text-xs font-bold text-white">Branding & Design</span>
            </div>
          </div>
        </div>

        {/* Hero CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-14 max-w-md mx-auto">
          <button
            onClick={() => onOpenConsultation()}
            id="hero-get-consultation-btn"
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-500 hover:from-emerald-300 hover:to-teal-400 text-neutral-950 font-extrabold text-sm shadow-xl shadow-emerald-500/25 transition-all transform hover:-translate-y-0.5 active:scale-95 flex items-center justify-center gap-2"
          >
            <span>Get Free Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => scrollToSection('services')}
            id="hero-view-services-btn"
            className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-slate-200 font-semibold text-sm border border-neutral-700 transition-all flex items-center justify-center gap-2"
          >
            <span>View Services</span>
          </button>

          <button
            onClick={handleWhatsApp}
            id="hero-whatsapp-btn"
            className="w-full sm:w-auto px-5 py-3.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 font-semibold text-sm border border-emerald-500/30 transition-all flex items-center justify-center gap-2"
          >
            <MessageSquare className="w-4 h-4" />
            <span>WhatsApp</span>
          </button>
        </div>

        {/* Interactive Industry Bar */}
        <div className="mb-10">
          <div className="text-center mb-3">
            <span className="text-xs uppercase tracking-wider font-semibold text-slate-400 flex items-center justify-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" /> Select Your Industry To See Tailored Solutions:
            </span>
          </div>
          
          <div className="flex flex-wrap items-center justify-center gap-2 max-w-4xl mx-auto">
            {INDUSTRIES_DATA.map((ind) => {
              const isActive = ind.id === selectedIndustry;
              return (
                <button
                  key={ind.id}
                  onClick={() => onSelectIndustry(ind.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-neutral-950 font-bold shadow-md shadow-emerald-500/30 scale-105'
                      : 'bg-neutral-900/80 hover:bg-neutral-800 text-slate-300 border border-neutral-800'
                  }`}
                >
                  {ind.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Industry Preview & Generated Hero Image Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-neutral-900/90 p-6 sm:p-8 rounded-3xl border border-neutral-800 glass-card">
          
          {/* Left Column: Industry Highlights */}
          <div className="lg:col-span-6 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 text-xs font-mono font-medium">
              Tailored Solution for {currentIndObj.name}
            </div>

            <h2 className="text-xl sm:text-2xl font-bold text-white leading-snug">
              {currentIndObj.tagline}
            </h2>

            <div className="p-3.5 rounded-xl bg-neutral-950/80 border border-neutral-800 text-xs space-y-1.5">
              <p className="text-rose-400 font-semibold flex items-center gap-1">
                ⚠️ The Problem Most {currentIndObj.name} Face:
              </p>
              <p className="text-slate-300 leading-relaxed">{currentIndObj.problem}</p>
            </div>

            <div className="p-3.5 rounded-xl bg-emerald-950/20 border border-emerald-900/40 text-xs space-y-1.5">
              <p className="text-emerald-400 font-semibold flex items-center gap-1">
                ✅ How Web devs Solves It:
              </p>
              <p className="text-slate-300 leading-relaxed">{currentIndObj.solution}</p>
            </div>

            <div className="pt-2">
              <p className="text-xs font-semibold text-slate-400 mb-2">Key High-Conversion Features Included:</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-200">
                {currentIndObj.keyFeatures.slice(0, 4).map((ft, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>{ft}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-3 flex items-center justify-between border-t border-neutral-800">
              <span className="text-xs text-emerald-300 font-mono font-medium">
                ⏱️ Delivery: {currentIndObj.deliveryDays}
              </span>
              <button
                onClick={() => onOpenConsultation(currentIndObj.name)}
                className="text-xs px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-neutral-950 font-bold transition-all flex items-center gap-1.5 shadow-md shadow-emerald-500/20"
              >
                Inquire for {currentIndObj.name} <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Right Column: Hero Graphic */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl overflow-hidden border border-neutral-800 shadow-2xl group">
              <img
                src="/images/hero_business_growth.jpg"
                alt="WEB-DEVS Business Website Dashboard & Mobile App Growth"
                className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/90 via-transparent to-transparent opacity-80" />
              
              {/* Overlay Badges */}
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                <div className="px-3 py-1.5 rounded-lg glass-panel text-[11px] font-semibold text-slate-200 flex items-center gap-2 border border-neutral-700">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Live Local SEO Rank: #1 Warangal
                </div>
                <div className="px-3 py-1.5 rounded-lg bg-emerald-500 text-neutral-950 font-bold text-[11px] flex items-center gap-1.5 shadow-md">
                  <PhoneCall className="w-3.5 h-3.5" /> Direct WhatsApp Leads Enabled
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

