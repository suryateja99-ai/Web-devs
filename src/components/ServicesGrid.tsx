import React, { useState } from 'react';
import { 
  Globe, Activity, GraduationCap, HeartHandshake, Zap, 
  LayoutDashboard, Code2, ShieldCheck, RefreshCw, MapPin, 
  TrendingUp, Gauge, CheckCircle2, Clock, ArrowRight, Filter, Smartphone
} from 'lucide-react';
import { SERVICES_DATA } from '../data/agencyData';

interface ServicesGridProps {
  onOpenConsultation: (serviceTitle?: string) => void;
}

export const ServicesGrid: React.FC<ServicesGridProps> = ({ onOpenConsultation }) => {
  const [activeTab, setActiveTab] = useState<'all' | 'core' | 'specialized' | 'marketing' | 'maintenance'>('all');

  const filteredServices = SERVICES_DATA.filter((svc) => {
    if (activeTab === 'all') return true;
    return svc.category === activeTab;
  });

  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case 'Globe': return Globe;
      case 'Activity': return Activity;
      case 'GraduationCap': return GraduationCap;
      case 'HeartHandshake': return HeartHandshake;
      case 'Zap': return Zap;
      case 'LayoutDashboard': return LayoutDashboard;
      case 'Code2': return Code2;
      case 'Smartphone': return Smartphone;
      case 'ShieldCheck': return ShieldCheck;
      case 'RefreshCw': return RefreshCw;
      case 'MapPin': return MapPin;
      case 'TrendingUp': return TrendingUp;
      case 'Gauge': return Gauge;
      default: return Globe;
    }
  };

  return (
    <section id="services" className="py-16 md:py-24 relative border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-mono font-medium text-indigo-400 uppercase tracking-widest px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20">
            Top Web Developer & App Engineering Services
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mt-3">
            Web Development, Website Designing & Mobile App Development
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-3">
            Custom web design, Android/iOS mobile app development, React web applications, and local Google search optimization built for high conversion.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {[
            { id: 'all', label: 'All Services (12)' },
            { id: 'core', label: 'Core Business Sites' },
            { id: 'specialized', label: 'Healthcare, Education & NGO' },
            { id: 'marketing', label: 'Google SEO & Ads Landing' },
            { id: 'maintenance', label: 'Speed & Maintenance Care' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
                activeTab === tab.id
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                  : 'bg-slate-900/80 hover:bg-slate-800 text-slate-300 border border-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((svc) => {
            const Icon = getIconComponent(svc.iconName);
            return (
              <div
                key={svc.id}
                className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-slate-700 transition-all flex flex-col justify-between glass-card group"
              >
                <div>
                  {/* Top Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-mono font-semibold px-2.5 py-1 rounded-full bg-slate-800 text-indigo-300 border border-slate-700">
                      ⏱️ {svc.estimatedDays}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-indigo-300 transition-colors">
                    {svc.title}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed mb-4">
                    {svc.description}
                  </p>

                  {/* Business Benefit Callout */}
                  <div className="p-3 rounded-xl bg-slate-950/60 border border-indigo-900/30 text-[11px] mb-4">
                    <span className="font-semibold text-emerald-400">💡 Business Impact: </span>
                    <span className="text-slate-300">{svc.businessBenefit}</span>
                  </div>

                  {/* Key Features list */}
                  <div className="space-y-1.5 mb-6">
                    <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Features Included:</p>
                    {svc.features.map((ft, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                        <span>{ft}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Action */}
                <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                  <span className="text-xs text-slate-400 font-medium">
                    {svc.startingPrice}
                  </span>
                  <button
                    onClick={() => onOpenConsultation(svc.title)}
                    className="px-3.5 py-2 rounded-lg bg-indigo-600/90 hover:bg-indigo-500 text-white font-semibold text-xs transition-colors flex items-center gap-1.5 shadow-md shadow-indigo-600/20"
                  >
                    <span>Inquire Now</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
