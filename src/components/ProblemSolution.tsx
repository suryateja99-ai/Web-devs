import React from 'react';
import { XCircle, CheckCircle2, ArrowRight, AlertTriangle, ShieldCheck } from 'lucide-react';

interface ProblemSolutionProps {
  onOpenConsultation: () => void;
}

export const ProblemSolution: React.FC<ProblemSolutionProps> = ({ onOpenConsultation }) => {
  const problems = [
    {
      title: 'No Website Presence',
      description: '84% of local customers search online before visiting a hospital, school, or store. Without a website, your business does not exist to them.',
    },
    {
      title: 'Poor & Outdated Visual Design',
      description: 'First impressions form in 0.05 seconds. Cluttered or old 2010-era designs make prospective clients assume your services are unorganized.',
    },
    {
      title: 'Slow Website Loading Speed',
      description: '53% of mobile users abandon websites that take longer than 3 seconds to load. Slow sites burn your advertising budget and lose customers.',
    },
    {
      title: 'No Google Maps / Local SEO Rank',
      description: 'If your business does not show up on Google Maps, nearby local clients go straight to your competitors down the road.',
    },
    {
      title: 'Lack of Online Trust & Clear Action',
      description: 'Websites without simple WhatsApp buttons, online appointment forms, or clear pricing force clients to give up and leave.',
    },
  ];

  const solutions = [
    {
      title: 'Modern Digital Flagship',
      description: 'We build sleek, professional websites that establish immediate corporate authority and trust on desktop and mobile.',
    },
    {
      title: 'Sub-Second 0.5s Loading Speed',
      description: 'Built with React and modern compilation tools. Our websites load instantly, keeping every single visitor engaged.',
    },
    {
      title: 'Google Maps & Local SEO Domination',
      description: 'We embed localized JSON-LD schema markup and optimize your Google Business Profile so local Warangal searchers find you first.',
    },
    {
      title: '1-Click Direct WhatsApp & Call Conversions',
      description: 'We strategically position floating WhatsApp chat triggers and quick call actions so prospective clients contact you immediately.',
    },
    {
      title: 'Industry-Tailored Booking & Inquiry Workflows',
      description: 'Whether it is online doctor scheduling, admission forms, or property site visits, we make lead capture effortless.',
    },
  ];

  return (
    <section id="about" className="py-16 md:py-24 bg-slate-900/40 relative border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800 text-xs text-slate-300 font-mono mb-3 border border-slate-700">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
            <span>The Reality of Modern Digital Business</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Why Businesses Lose Customers Daily — <br className="hidden sm:inline" />
            <span className="gradient-text-accent">And How WEB-DEVS Fixes It.</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-4 leading-relaxed">
            We don't just write code for developers. We build strategic, high-converting digital assets designed to grow your revenue and earn immediate customer trust.
          </p>
        </div>

        {/* Side-by-side Problem vs Solution Comparison */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          
          {/* Problem Card */}
          <div className="p-6 sm:p-8 rounded-2xl bg-rose-950/20 border border-rose-900/40 glass-card">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2.5 rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/20">
                <XCircle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Why Businesses Lose Clients</h3>
                <p className="text-xs text-rose-300 font-medium">Common costly pitfalls in web presence</p>
              </div>
            </div>

            <div className="space-y-4">
              {problems.map((prob, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-slate-950/50 border border-rose-900/20 text-xs">
                  <h4 className="font-bold text-rose-300 flex items-center gap-1.5 mb-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                    {prob.title}
                  </h4>
                  <p className="text-slate-300 leading-relaxed">{prob.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Solution Card */}
          <div className="p-6 sm:p-8 rounded-2xl bg-indigo-950/20 border border-indigo-900/40 glass-card">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">How WEB-DEVS Solves It</h3>
                <p className="text-xs text-emerald-300 font-medium">Engineered for maximum trust & leads</p>
              </div>
            </div>

            <div className="space-y-4">
              {solutions.map((sol, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-slate-950/50 border border-emerald-900/30 text-xs">
                  <h4 className="font-bold text-emerald-300 flex items-center gap-1.5 mb-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    {sol.title}
                  </h4>
                  <p className="text-slate-300 leading-relaxed">{sol.description}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Action Callout */}
        <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-indigo-900/40 via-slate-900 to-slate-900 border border-indigo-800/50 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-white">Ready to stop losing local customers to competitors?</h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Let us build your professional business website in 5-7 days.
            </p>
          </div>
          <button
            onClick={onOpenConsultation}
            className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-lg shadow-indigo-600/30 transition-all shrink-0 flex items-center gap-2"
          >
            Get Free Business Consultation <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
