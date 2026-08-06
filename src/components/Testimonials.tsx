import React from 'react';
import { Star, Quote, ShieldCheck, MapPin } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../data/agencyData';

export const Testimonials: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-slate-950/60 relative border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-mono font-medium text-emerald-400 uppercase tracking-widest px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 inline-flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5" /> Client Reviews
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mt-3">
            What Local Business Owners Say
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-3">
            Verified feedback from hospitals, schools, real estate builders, and printing businesses across Telangana.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TESTIMONIALS_DATA.map((item) => (
            <div
              key={item.id}
              className="p-6 sm:p-8 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition-all glass-card flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                {/* Rating & Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-indigo-400" /> {item.location}
                  </span>
                </div>

                {/* Quote */}
                <p className="text-sm text-slate-200 leading-relaxed italic">
                  "{item.quote}"
                </p>
              </div>

              {/* Client Info Footer */}
              <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-white">{item.clientCategory}</h4>
                  <p className="text-xs text-indigo-300 font-medium">{item.industry}</p>
                </div>
                <div className="px-3 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono text-xs font-bold">
                  {item.impactMetric}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Note on Authenticity */}
        <div className="mt-10 text-center">
          <p className="text-xs text-slate-400 font-mono">
            📌 "We strictly display verified client feedback. Client names are kept as industry designations to protect client data privacy."
          </p>
        </div>

      </div>
    </section>
  );
};
