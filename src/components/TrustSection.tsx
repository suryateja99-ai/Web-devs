import React from 'react';
import { Star, Clock, Zap, Headphones, Code2, Smartphone } from 'lucide-react';
import { AGENCY_INFO } from '../data/agencyData';

export const TrustSection: React.FC = () => {
  const trustCards = [
    {
      icon: Star,
      iconColor: 'text-amber-400',
      bgColor: 'bg-amber-500/10',
      title: `${AGENCY_INFO.googleRating}.0 Google Rating`,
      subtitle: `${AGENCY_INFO.totalReviews} Verified Google Reviews`,
      description: 'Trusted by local Warangal business owners for quality and reliability.',
    },
    {
      icon: Clock,
      iconColor: 'text-blue-400',
      bgColor: 'bg-blue-500/10',
      title: '6+ Years Experience',
      subtitle: 'Continuous Tech Mastery',
      description: 'Enterprise architecture standards applied to every client website.',
    },
    {
      icon: Zap,
      iconColor: 'text-indigo-400',
      bgColor: 'bg-indigo-500/10',
      title: 'Fast 5-7 Day Delivery',
      subtitle: 'Guaranteed On-Time Launch',
      description: 'Your business site goes live fast so you start getting leads immediately.',
    },
    {
      icon: Headphones,
      iconColor: 'text-emerald-400',
      bgColor: 'bg-emerald-500/10',
      title: '24/7 Dedicated Support',
      subtitle: 'Direct Phone & WhatsApp',
      description: 'No middle-men or tickets. Speak directly with your Lead Engineer.',
    },
    {
      icon: Code2,
      iconColor: 'text-cyan-400',
      bgColor: 'bg-cyan-500/10',
      title: 'Modern Technology',
      subtitle: 'React & TypeScript Engine',
      description: 'Zero bloat. Sub-second load speeds and top Google search rankings.',
    },
    {
      icon: Smartphone,
      iconColor: 'text-purple-400',
      bgColor: 'bg-purple-500/10',
      title: '100% Mobile Precision',
      subtitle: 'Touch-First Design',
      description: 'Flawless performance on iPhones, Androids, tablets, and laptops.',
    },
  ];

  return (
    <section className="py-12 bg-slate-950/60 border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <p className="text-xs font-mono font-medium text-indigo-400 uppercase tracking-widest">
            Built for Immediate Business Trust
          </p>
          <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">
            Why Business Owners Choose WEB-DEVS
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {trustCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <div
                key={idx}
                className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-all glass-card flex items-start space-x-4"
              >
                <div className={`p-3 rounded-xl ${card.bgColor} shrink-0`}>
                  <Icon className={`w-6 h-6 ${card.iconColor}`} />
                </div>
                <div>
                  <h4 className="text-base font-bold text-white leading-tight">{card.title}</h4>
                  <p className="text-xs font-semibold text-indigo-300 mb-1">{card.subtitle}</p>
                  <p className="text-xs text-slate-400 leading-relaxed">{card.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
