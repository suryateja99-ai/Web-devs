import React from 'react';
import { Zap, IndianRupee, Sparkles, Smartphone, Search, Lock, Layers, Headphones, Check } from 'lucide-react';
import { WHY_CHOOSE_US_POINTS } from '../data/agencyData';

export const WhyChooseUs: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Zap': return Zap;
      case 'IndianRupee': return IndianRupee;
      case 'Sparkles': return Sparkles;
      case 'Smartphone': return Smartphone;
      case 'Search': return Search;
      case 'Lock': return Lock;
      case 'Layers': return Layers;
      case 'Headphones': return Headphones;
      default: return Check;
    }
  };

  return (
    <section id="why-us" className="py-16 md:py-24 relative border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-mono font-medium text-indigo-400 uppercase tracking-widest px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20">
            Unmatched Quality & Speed
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mt-3">
            Why Business Owners Trust WEB-DEVS
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-3">
            We bridge the gap between enterprise-grade web engineering and accessible local business growth in Telangana.
          </p>
        </div>

        {/* 8 Pillar Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_US_POINTS.map((pt, idx) => {
            const Icon = getIcon(pt.iconName);
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-slate-700 transition-all glass-card flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-slate-800 text-indigo-300 border border-slate-700">
                      {pt.highlight}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-white mb-2 group-hover:text-indigo-300 transition-colors">
                    {pt.title}
                  </h3>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {pt.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center text-[11px] text-emerald-400 font-medium">
                  <Check className="w-3.5 h-3.5 mr-1" /> Guaranteed Standard
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
