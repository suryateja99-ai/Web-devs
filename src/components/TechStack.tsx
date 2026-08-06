import React, { useState } from 'react';
import { Code2, Server, Database, Wrench, CheckCircle2 } from 'lucide-react';
import { TECHNOLOGIES_LIST } from '../data/agencyData';

export const TechStack: React.FC = () => {
  const [filter, setFilter] = useState<string>('All');

  const categories = ['All', 'Frontend', 'Backend', 'Database', 'Tools & SEO'];

  const filteredTech = filter === 'All' 
    ? TECHNOLOGIES_LIST 
    : TECHNOLOGIES_LIST.filter((t) => t.category === filter);

  return (
    <section className="py-16 md:py-24 relative border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-mono font-medium text-indigo-400 uppercase tracking-widest px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20">
            Modern Tech Stack
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mt-3">
            Engineered with World-Class Technologies
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-3">
            We pick the exact right tools to ensure maximum security, sub-second speed, and effortless scalability for your business.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                filter === cat
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Tech Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredTech.map((tech, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-all flex items-start space-x-3.5 glass-card"
            >
              <div className={`p-2.5 rounded-lg border text-xs font-mono font-bold shrink-0 ${tech.badgeColor}`}>
                {tech.name}
              </div>
              <div className="text-xs space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white">{tech.name}</span>
                  <span className="text-[10px] font-mono text-slate-400">{tech.category}</span>
                </div>
                <p className="text-slate-300 leading-normal">{tech.businessValue}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Developer Disclaimer */}
        <div className="mt-10 text-center">
          <p className="text-xs text-slate-400 font-mono">
            💡 "We focus on real business outcomes — more calls, faster loading, and bulletproof security — rather than jargon."
          </p>
        </div>

      </div>
    </section>
  );
};
