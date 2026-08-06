import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { PROCESS_STEPS } from '../data/agencyData';
const processImg = '/images/software_process_workflow.jpg';

interface ProcessTimelineProps {
  onOpenConsultation: () => void;
}

export const ProcessTimeline: React.FC<ProcessTimelineProps> = ({ onOpenConsultation }) => {
  return (
    <section id="process" className="py-16 md:py-24 bg-slate-950/80 relative border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs font-mono font-medium text-emerald-400 uppercase tracking-widest px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
            Transparent Engineering Workflow
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mt-3">
            Our 6-Step Website Building Blueprint
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-3">
            How we take your business from initial consultation to a live, high-converting Google-ranked web application.
          </p>
        </div>

        {/* Process Diagram Image Banner */}
        <div className="mb-12 relative rounded-3xl overflow-hidden border border-slate-800 shadow-2xl group max-w-5xl mx-auto">
          <img 
            src={processImg} 
            alt="6 Step Software Engineering Blueprint and Agile Workflow" 
            className="w-full h-56 sm:h-72 lg:h-80 object-cover transform group-hover:scale-102 transition-transform duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent flex items-end p-6 sm:p-8">
            <div>
              <span className="px-3 py-1 rounded-md text-[10px] font-mono font-bold bg-emerald-500 text-slate-950 uppercase tracking-wider mb-2 inline-block">
                Agile Agile Engineering Cycle
              </span>
              <h3 className="text-lg sm:text-2xl font-bold text-white">
                From Architecture & UI Design to Production Deployment in 7 Days
              </h3>
            </div>
          </div>
        </div>

        {/* Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative">
          {PROCESS_STEPS.map((step, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition-all glass-card relative flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-black font-mono text-indigo-400 opacity-80 group-hover:opacity-100 transition-opacity">
                    {step.step}
                  </span>
                  <span className="text-[10px] font-mono px-2.5 py-1 rounded-md bg-slate-800 text-indigo-300 border border-slate-700">
                    ⏱️ {step.timeframe}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-indigo-300 transition-colors">
                  {step.title}
                </h3>

                <p className="text-xs text-slate-300 leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
                <span>Phase {idx + 1} Milestone</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              </div>
            </div>
          ))}
        </div>

        {/* Action Bar */}
        <div className="mt-12 text-center">
          <button
            onClick={onOpenConsultation}
            className="px-8 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-xl shadow-indigo-600/30 transition-all inline-flex items-center gap-2"
          >
            <span>Start Step 1: Free Requirement Discussion</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
