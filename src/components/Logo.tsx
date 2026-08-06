import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showTagline?: boolean;
  showServicePillars?: boolean;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ 
  size = 'md', 
  showTagline = false,
  showServicePillars = false,
  className = ''
}) => {
  // Size mappings for logo icon & text
  const dimensions = {
    sm: { icon: 'w-7 h-7', text: 'text-base', tagline: 'text-[9px]', spacing: 'gap-2' },
    md: { icon: 'w-8 h-8', text: 'text-lg', tagline: 'text-[9px]', spacing: 'gap-2.5' },
    lg: { icon: 'w-10 h-10', text: 'text-xl', tagline: 'text-[10px]', spacing: 'gap-3' },
    xl: { icon: 'w-14 h-14', text: 'text-3xl', tagline: 'text-xs', spacing: 'gap-3.5' },
  }[size];

  return (
    <div className={`inline-flex items-center ${className}`}>
      <div className={`flex items-center ${dimensions.spacing}`}>
        {/* Crisp vector logo icon */}
        <div className={`relative ${dimensions.icon} shrink-0 flex items-center justify-center`}>
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <defs>
              <linearGradient id="emeraldTeal" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#2dd4bf" />
                <stop offset="100%" stopColor="#10b981" />
              </linearGradient>

              <linearGradient id="silverWhite" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#e2e8f0" />
              </linearGradient>
            </defs>

            {/* Top Arc */}
            <path
              d="M 45,18 C 65,14 85,25 85,45"
              fill="none"
              stroke="url(#emeraldTeal)"
              strokeWidth="6"
              strokeLinecap="round"
            />

            {/* Bottom Arc */}
            <path
              d="M 55,82 C 35,86 15,75 15,55"
              fill="none"
              stroke="url(#emeraldTeal)"
              strokeWidth="6"
              strokeLinecap="round"
            />

            {/* 'W' Emblem */}
            <path
              d="M 16,28 L 32,74 L 46,40 L 58,74 L 72,28 L 62,28 L 52,58 L 42,34 L 32,58 L 24,28 Z"
              fill="url(#silverWhite)"
            />

            {/* 'D' Emblem Curve */}
            <path
              d="M 46,38 L 62,38 C 76,38 84,48 84,60 C 84,72 76,80 62,80 L 46,80 Z"
              fill="url(#emeraldTeal)"
            />

            {/* Crisp Code Symbol '</>' */}
            <text
              x="63"
              y="63"
              fontSize="16"
              fontWeight="900"
              fontFamily="monospace"
              fill="#ffffff"
              textAnchor="middle"
            >
              &lt;/&gt;
            </text>
          </svg>
        </div>

        {/* Brand Text */}
        <div className="flex flex-col justify-center text-left">
          <div className={`font-black tracking-tight leading-none ${dimensions.text}`}>
            <span className="text-white">WEB</span>
            <span className="text-emerald-400 font-extrabold ml-1">DEVS</span>
          </div>

          {showTagline && (
            <div className={`font-mono font-semibold tracking-wider text-slate-400 mt-0.5 ${dimensions.tagline}`}>
              Digital Agency
            </div>
          )}
        </div>
      </div>

      {showServicePillars && (
        <div className="mt-4 pt-3 border-t border-neutral-800/80 w-full">
          <div className="grid grid-cols-5 gap-1.5 text-center">
            <div className="p-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-semibold">
              <div className="font-mono">&lt;/&gt;</div>
              <div className="text-[9px] truncate mt-0.5">WEB DEV</div>
            </div>
            <div className="p-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[10px] font-semibold">
              <div className="font-mono">📱</div>
              <div className="text-[9px] truncate mt-0.5">APP DEV</div>
            </div>
            <div className="p-1.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400 text-[10px] font-semibold">
              <div className="font-mono">🖨️</div>
              <div className="text-[9px] truncate mt-0.5">PRINTING</div>
            </div>
            <div className="p-1.5 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-400 text-[10px] font-semibold">
              <div className="font-mono">📣</div>
              <div className="text-[9px] truncate mt-0.5">MARKETING</div>
            </div>
            <div className="p-1.5 rounded-lg bg-orange-500/10 border border-orange-500/20 text-orange-400 text-[10px] font-semibold">
              <div className="font-mono">📈</div>
              <div className="text-[9px] truncate mt-0.5">BRANDING</div>
            </div>
          </div>
          <div className="text-[10px] text-center font-mono text-emerald-400 tracking-widest mt-2 font-bold uppercase">
            ONE SOLUTION. ENDLESS POSSIBILITIES.
          </div>
        </div>
      )}
    </div>
  );
};
