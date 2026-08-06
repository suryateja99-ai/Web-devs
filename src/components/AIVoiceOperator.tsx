import React, { useState, useEffect, useRef } from 'react';
import { 
  Bot, Mic, MicOff, PhoneCall, Play, Pause, RotateCcw, Sparkles, Zap, 
  CheckCircle2, MessageSquare, Building2, Activity, GraduationCap, Store, 
  Send, X, ChevronRight, ShieldCheck, FileText, BarChart3, 
  Flame, Clock, AlertTriangle, Volume2, ArrowRight, PhoneForwarded, Check
} from 'lucide-react';
import { AGENCY_INFO } from '../data/agencyData';

const aiVoiceImg = '/images/ai_voice_client_dealing.jpg';

interface AIVoiceOperatorProps {
  onOpenConsultation: (initialService?: string) => void;
  onNavigateToTab?: (tabId: string) => void;
}

interface CallScenario {
  id: string;
  name: string;
  niche: string;
  icon: React.ReactNode;
  persona: string;
  phoneSample: string;
  transcript: {
    speaker: 'agent' | 'user';
    text: string;
    filler?: string;
    audioTime: number;
    bucket?: string;
  }[];
}

const DEMO_SCENARIOS: CallScenario[] = [
  {
    id: 'hospital',
    name: 'Hospital Patient Triage',
    niche: 'Hospital / Clinic',
    icon: <Activity className="w-4 h-4 text-emerald-400" />,
    persona: 'Medical Receptionist',
    phoneSample: '+91 98480 *****',
    transcript: [
      { speaker: 'agent', text: 'Namaste! Am I speaking with Rahul ji? Calling from Sunrise Multi-Specialty Hospital Warangal.', filler: 'Haa', audioTime: 0 },
      { speaker: 'user', text: 'Yes, Rahul here. I was looking for Cardiologist appointment timings.', audioTime: 3 },
      { speaker: 'agent', text: 'Hmm, perfect! Dr. Srinivas Rao, senior cardiologist, is available today evening at 5:30 PM. Shall I reserve a zero-wait token for you?', filler: 'Hmm', audioTime: 6 },
      { speaker: 'user', text: 'What is the consultation fee?', audioTime: 9 },
      { speaker: 'agent', text: 'Achaa, consultation fee is ₹500 which includes free follow-up for 7 days. I can also send doctor profile on WhatsApp right now!', filler: 'Achaa', audioTime: 12, bucket: '🔥 YES / Hot Lead' },
    ]
  },
  {
    id: 'realestate',
    name: 'Real Estate Plot Site Visit',
    niche: 'Real Estate / Builders',
    icon: <Building2 className="w-4 h-4 text-cyan-400" />,
    persona: 'Senior Sales Consultant',
    phoneSample: '+91 94401 *****',
    transcript: [
      { speaker: 'agent', text: 'Hello Vijay ji! Calling from Kakatiya Gated Villa Communities near Kazipet Highway.', filler: 'Haa', audioTime: 0 },
      { speaker: 'user', text: 'Hi, what is the per square yard price for east-facing plots?', audioTime: 3 },
      { speaker: 'agent', text: 'Hmm, launch price is ₹18,500/sq yard with 100% HMDA & RERA approval. Oho, we also provide free cab pickup for site visits this Sunday!', filler: 'Hmm & Oho', audioTime: 6 },
      { speaker: 'user', text: 'Is bank loan facility available?', audioTime: 9 },
      { speaker: 'agent', text: 'Haa, absolutely! Pre-approved 80% loans with SBI & HDFC. I am immediately sending the master layout layout PDF to your WhatsApp number.', filler: 'Haa', audioTime: 12, bucket: '🔥 YES / Hot Lead' }
    ]
  },
  {
    id: 'school',
    name: 'School Admission Follow-Up',
    niche: 'School / College',
    icon: <GraduationCap className="w-4 h-4 text-amber-400" />,
    persona: 'Admissions Counselor',
    phoneSample: '+91 99890 *****',
    transcript: [
      { speaker: 'agent', text: 'Good morning Anita ji! Calling from St. Marys International School regarding your inquiry for Class 6 admissions.', filler: 'Haa', audioTime: 0 },
      { speaker: 'user', text: 'Yes, we want to know about CBSE curriculum and transport facilities.', audioTime: 3 },
      { speaker: 'agent', text: 'Achaa! We feature robotics labs, AC digital classrooms, and GPS-tracked buses covering all Warangal & Hanamkonda routes.', filler: 'Achaa', audioTime: 6 },
      { speaker: 'user', text: 'Can we visit the campus tomorrow morning?', audioTime: 9 },
      { speaker: 'agent', text: 'Hmm, wonderful! I have scheduled your VIP principal interaction for 10:30 AM tomorrow. Confirmation sent on WhatsApp!', filler: 'Hmm', audioTime: 12, bucket: '🔥 YES / Hot Lead' }
    ]
  },
  {
    id: 'retail',
    name: 'Retail VIP Festival Offer',
    niche: 'Retail / Business',
    icon: <Store className="w-4 h-4 text-purple-400" />,
    persona: 'Retail Experience Specialist',
    phoneSample: '+91 81068 *****',
    transcript: [
      { speaker: 'agent', text: 'Namaste Ramesh ji! Calling from Silk Palace Warangal with an exclusive VIP festival gift for you.', filler: 'Haa', audioTime: 0 },
      { speaker: 'user', text: 'Oh, what offer?', audioTime: 3 },
      { speaker: 'agent', text: 'Hmm, flat 30% off on festive pattu sarees plus a complimentary gold coin voucher on purchases above ₹10,000!', filler: 'Hmm', audioTime: 6 },
      { speaker: 'user', text: 'Till when is this valid?', audioTime: 9 },
      { speaker: 'agent', text: 'Oho! Offer valid till this Sunday only. I am sending your VIP entry barcode on WhatsApp right away.', filler: 'Oho', audioTime: 12, bucket: '🔥 YES / Hot Lead' }
    ]
  }
];

export const AIVoiceOperator: React.FC<AIVoiceOperatorProps> = ({
  onOpenConsultation,
  onNavigateToTab
}) => {
  // Demo State
  const [activeScenarioId, setActiveScenarioId] = useState<string>('hospital');
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [voiceVolume, setVoiceVolume] = useState<number>(80);
  const [callDuration, setCallDuration] = useState<number>(0);
  const [speechSynthAvailable, setSpeechSynthAvailable] = useState<boolean>(false);

  // Modal State
  const [isTestModalOpen, setIsTestModalOpen] = useState<boolean>(false);
  const [clientName, setClientName] = useState<string>('');
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [selectedNiche, setSelectedNiche] = useState<string>('Hospital / Clinic');
  const [isConnecting, setIsConnecting] = useState<boolean>(false);
  const [testCallSuccess, setTestCallSuccess] = useState<boolean>(false);
  const [countdownSeconds, setCountdownSeconds] = useState<number>(10);

  // Active Scenario object
  const activeScenario = DEMO_SCENARIOS.find(s => s.id === activeScenarioId) || DEMO_SCENARIOS[0];

  // Ref for auto-scroll in transcript
  const transcriptRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Check speech synthesis browser capability
  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      setSpeechSynthAvailable(true);
    }
  }, []);

  // Handle Scenario Switch
  const handleSelectScenario = (id: string) => {
    stopDemoCall();
    setActiveScenarioId(id);
    setCurrentStepIndex(0);
    setCallDuration(0);
  };

  // Play browser audio simulation with speech synthesis / fallback
  const startDemoCall = () => {
    setIsPlaying(true);
    setCurrentStepIndex(0);
    setCallDuration(0);

    // Speak first agent line if SpeechSynthesis is available
    speakCurrentLine(0);
  };

  const stopDemoCall = () => {
    setIsPlaying(false);
    if (timerRef.current) clearInterval(timerRef.current);
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
  };

  const speakCurrentLine = (index: number) => {
    if (index >= activeScenario.transcript.length) {
      setIsPlaying(false);
      return;
    }

    const currentLine = activeScenario.transcript[index];

    if (speechSynthAvailable && currentLine.speaker === 'agent') {
      try {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(currentLine.text);
        utterance.rate = 1.0;
        utterance.pitch = 1.1; // Friendly female voice frequency
        utterance.volume = voiceVolume / 100;
        
        // Find English voice
        const voices = window.speechSynthesis.getVoices();
        const indianOrEnVoice = voices.find(v => v.lang.includes('en-IN') || v.lang.includes('en-US') || v.name.includes('India') || v.name.includes('Female'));
        if (indianOrEnVoice) {
          utterance.voice = indianOrEnVoice;
        }

        utterance.onend = () => {
          // Move to next step after brief pause
          setTimeout(() => {
            if (index + 1 < activeScenario.transcript.length) {
              setCurrentStepIndex(index + 1);
              speakCurrentLine(index + 1);
            } else {
              setIsPlaying(false);
            }
          }, 1200);
        };

        window.speechSynthesis.speak(utterance);
      } catch (e) {
        console.log('Speech synthesis fallback', e);
      }
    } else {
      // Fallback timer step
      timerRef.current = setTimeout(() => {
        if (index + 1 < activeScenario.transcript.length) {
          setCurrentStepIndex(index + 1);
          speakCurrentLine(index + 1);
        } else {
          setIsPlaying(false);
        }
      }, 3200);
    }
  };

  // Duration timer when playing
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setCallDuration(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  // Scroll transcript to bottom
  useEffect(() => {
    if (transcriptRef.current) {
      transcriptRef.current.scrollTop = transcriptRef.current.scrollHeight;
    }
  }, [currentStepIndex, isPlaying]);

  // Handle Mobile Test Call Modal Submit
  const handleTestCallSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneNumber || phoneNumber.length < 10) return;

    setIsConnecting(true);

    // Simulate connecting to cloud bridge
    setTimeout(() => {
      setIsConnecting(false);
      setTestCallSuccess(true);
      
      // Start 10-second countdown
      let count = 10;
      const cdInterval = setInterval(() => {
        count--;
        setCountdownSeconds(count);
        if (count <= 0) {
          clearInterval(cdInterval);
        }
      }, 1000);

    }, 2000);
  };

  const handleWhatsAppConfirm = () => {
    const text = encodeURIComponent(
      `Hi Web devs! I just requested an AI Voice Test Call on my mobile. Name: ${clientName || 'Business Owner'}, Phone: +91 ${phoneNumber}, Niche: ${selectedNiche}. Please confirm!`
    );
    window.open(`https://wa.me/${AGENCY_INFO.whatsappNumber}?text=${text}`, '_blank');
  };

  return (
    <div className="bg-[#080b0e] min-h-screen text-slate-100 pb-20 overflow-x-hidden">
      
      {/* =========================================================================
          SECTION 1: HERO FEATURE BANNER ("Web Devs AI Tele-Sales Agent")
         ========================================================================= */}
      <section className="relative pt-12 pb-20 lg:pt-16 lg:pb-28 border-b border-neutral-800/80 overflow-hidden">
        
        {/* Ambient Glows */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[650px] h-[380px] bg-emerald-500/10 blur-[140px] rounded-full pointer-events-none" />
        <div className="absolute top-1/3 right-12 w-[350px] h-[350px] bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Headlines & Product Pitch */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              
              {/* Badge Tag: "⚡ NEXT-GEN B2B AUTOMATION" (Glowing Emerald Green outline badge) */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 text-xs font-mono font-bold tracking-wider uppercase shadow-lg shadow-emerald-500/10 brand-glow">
                <Zap className="w-3.5 h-3.5 text-emerald-400 fill-emerald-400" />
                <span>⚡ NEXT-GEN B2B AUTOMATION</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.12]">
                Transform Your Business Calls with <br className="hidden sm:inline" />
                <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
                  Autonomous AI Voice Agents
                </span>
              </h1>

              {/* Sub-headline */}
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal max-w-2xl mx-auto lg:mx-0">
                Human-like conversational AI that dials, pitches, handles objections, and qualifies hot leads 24/7 in natural Indian English & regional accents.
              </p>

              {/* Key Quick Value Bullets */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 max-w-xl mx-auto lg:mx-0 text-xs text-slate-300 font-medium">
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-neutral-900/80 border border-neutral-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>0% Hold Times & Instant Outbound Dialing</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-neutral-900/80 border border-neutral-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Indian English & Telugish Conversational Fillers</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-neutral-900/80 border border-neutral-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Live Objections & Pricing Negotiation</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-neutral-900/80 border border-neutral-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Instant WhatsApp Brochure Dispatch</span>
                </div>
              </div>

              {/* CTAs */}
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <button
                  onClick={() => onOpenConsultation('AI Voice Operator')}
                  id="get-ai-agent-quote-hero-btn"
                  className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 hover:from-emerald-300 hover:to-teal-300 text-neutral-950 font-extrabold text-sm shadow-xl shadow-emerald-500/25 transition-all transform hover:-translate-y-0.5 active:scale-95 flex items-center justify-center gap-2.5"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Get AI Voice Setup Quote</span>
                </button>
              </div>

            </div>

            {/* Right Column: AI Voice Agent Dealing with Clients Visual Hero Card */}
            <div className="lg:col-span-5">
              <div className="relative group rounded-3xl bg-neutral-900/90 border border-emerald-500/30 p-3 sm:p-4 shadow-2xl glass-panel emerald-glow overflow-hidden">
                
                {/* Main Hero Image */}
                <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-neutral-950 border border-neutral-800">
                  <img
                    src={aiVoiceImg}
                    alt="AI Voice Agent Dealing with Clients"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/25 to-transparent" />

                  {/* Floating Top Badges over Image */}
                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between pointer-events-none">
                    <span className="px-3 py-1.5 rounded-xl bg-neutral-950/85 backdrop-blur-md border border-emerald-500/40 text-emerald-400 text-xs font-mono font-bold flex items-center gap-1.5 shadow-xl">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                      AI Voice Engine Active
                    </span>
                    <span className="px-3 py-1.5 rounded-xl bg-neutral-950/85 backdrop-blur-md border border-cyan-500/40 text-cyan-300 text-xs font-mono font-bold flex items-center gap-1.5 shadow-xl">
                      <Zap className="w-3.5 h-3.5 text-cyan-400 fill-cyan-400" />
                      Concurrent Client Calls
                    </span>
                  </div>

                  {/* Floating Bottom Info Card over Image */}
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 p-3.5 rounded-2xl bg-neutral-950/90 backdrop-blur-md border border-neutral-800 text-left space-y-1.5 shadow-2xl">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-mono text-emerald-400 font-bold flex items-center gap-1.5">
                        <PhoneCall className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                        Live AI Client Tele-Sales
                      </span>
                      <span className="text-[10px] font-mono text-slate-300 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">Indian Accents ('Haa', 'Hmm')</span>
                    </div>
                    <p className="text-xs text-slate-200 font-medium leading-relaxed">
                      "Namaste! Handling inbound & outbound customer calls, pitching offers, resolving objections, and auto-dispatching WhatsApp brochures."
                    </p>
                  </div>
                </div>

                {/* Quick Action bar underneath image */}
                <div className="mt-3 p-3 rounded-2xl bg-neutral-950/90 border border-neutral-800 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 text-left">
                    <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center flex-shrink-0">
                      <Bot className="w-5 h-5 text-emerald-400" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white font-mono">Autonomous Sales Operator</p>
                      <p className="text-[10px] text-slate-400">24/7 Zero Wait Time for Clients</p>
                    </div>
                  </div>

                  <span className="px-3 py-1.5 rounded-xl bg-emerald-500/10 text-emerald-400 font-mono font-bold text-[11px] border border-emerald-500/20 whitespace-nowrap">
                    ⚡ Live Automation
                  </span>
                </div>

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 2: KEY CAPABILITIES (4-Card Grid Layout)
         ========================================================================= */}
      <section className="py-20 border-b border-neutral-800/80 bg-[#06080b]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-mono font-bold border border-emerald-500/20">
              UNMATCHED AI TELEPHONY ENGINEERING
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              4 Core Pillars of Web Devs AI Voice Tele-Sales
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Designed specifically for local Indian enterprises to solve lost call leads, slow staff follow-ups, and language nuances.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Card 1: 🗣️ Human Core & Contextual Speech */}
            <div className="p-6 rounded-3xl bg-neutral-900/90 border border-neutral-800 glass-card space-y-4 hover:border-emerald-500/40 transition-all group">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                🗣️
              </div>

              <div className="space-y-2">
                <span className="text-[10px] font-mono text-emerald-400 font-extrabold uppercase tracking-wider">Pillar 01</span>
                <h3 className="text-lg font-bold text-white tracking-tight">
                  Human Core & Contextual Speech
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Speaks with natural conversational fillers ('Haa', 'Hmm', 'Achaa'), intelligent pauses, and warm Indian English/Regional tones.
                </p>
              </div>

              <div className="pt-2 text-[11px] font-mono text-slate-400 space-y-1.5 border-t border-neutral-800">
                <p className="text-emerald-400 font-bold flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" /> Sub-800ms Low Latency
                </p>
                <p className="flex items-center gap-1">
                  <Check className="w-3.5 h-3.5 text-emerald-400" /> Interruption Handling (Barge-in)
                </p>
              </div>
            </div>

            {/* Card 2: 🏥 Niche Persona Customization */}
            <div className="p-6 rounded-3xl bg-neutral-900/90 border border-neutral-800 glass-card space-y-4 hover:border-cyan-500/40 transition-all group">
              <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                🏥
              </div>

              <div className="space-y-2">
                <span className="text-[10px] font-mono text-cyan-400 font-extrabold uppercase tracking-wider">Pillar 02</span>
                <h3 className="text-lg font-bold text-white tracking-tight">
                  Niche Persona Customization
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Pre-tuned AI personas for Hospitals/Clinics, Real Estate Developers, Private Schools/Colleges, and Retail Businesses.
                </p>
              </div>

              <div className="pt-2 text-[11px] font-mono text-slate-400 space-y-1.5 border-t border-neutral-800">
                <p className="text-cyan-400 font-bold flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" /> Trained on Local Industry FAQs
                </p>
                <p className="flex items-center gap-1">
                  <Check className="w-3.5 h-3.5 text-cyan-400" /> Custom Knowledge Base Prompts
                </p>
              </div>
            </div>

            {/* Card 3: 📊 Real-Time Post-Call Auto Bucketing */}
            <div className="p-6 rounded-3xl bg-neutral-900/90 border border-neutral-800 glass-card space-y-4 hover:border-amber-500/40 transition-all group">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                📊
              </div>

              <div className="space-y-2">
                <span className="text-[10px] font-mono text-amber-400 font-extrabold uppercase tracking-wider">Pillar 03</span>
                <h3 className="text-lg font-bold text-white tracking-tight">
                  Real-Time Post-Call Auto Bucketing
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Automatically categorizes ended calls into 4 actionable buckets: 🔥 YES / Hot Leads, ⏳ Thinking / Follow-Up, ❌ Declined, and ⚠️ Unreachable.
                </p>
              </div>

              <div className="pt-2 text-[11px] font-mono text-slate-400 space-y-1.5 border-t border-neutral-800">
                <p className="text-amber-400 font-bold flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" /> Sentiment Analysis Rating
                </p>
                <p className="flex items-center gap-1">
                  <Check className="w-3.5 h-3.5 text-amber-400" /> Instant CSV & Sheet Export
                </p>
              </div>
            </div>

            {/* Card 4: 📲 Automated WhatsApp & CRM Sync */}
            <div className="p-6 rounded-3xl bg-neutral-900/90 border border-neutral-800 glass-card space-y-4 hover:border-emerald-500/40 transition-all group">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                📲
              </div>

              <div className="space-y-2">
                <span className="text-[10px] font-mono text-emerald-400 font-extrabold uppercase tracking-wider">Pillar 04</span>
                <h3 className="text-lg font-bold text-white tracking-tight">
                  Automated WhatsApp & CRM Sync
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Instantly dispatches WhatsApp brochures, appointment links, or demo PDFs right after a successful hot-lead call.
                </p>
              </div>

              <div className="pt-2 text-[11px] font-mono text-slate-400 space-y-1.5 border-t border-neutral-800">
                <p className="text-emerald-400 font-bold flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" /> Auto WhatsApp Cloud API Integration
                </p>
                <p className="flex items-center gap-1">
                  <Check className="w-3.5 h-3.5 text-emerald-400" /> Zoho / Salesforce / Custom Webhooks
                </p>
              </div>
            </div>

          </div>

          {/* Interactive Post-Call Auto-Bucketing Visualizer Preview */}
          <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-neutral-900/80 border border-neutral-800 glass-card">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div>
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-emerald-400" />
                  <span>Interactive Post-Call Lead Bucketing Engine</span>
                </h3>
                <p className="text-xs text-slate-300">
                  See how the AI Voice Operator automatically parses call transcripts into clean CRM pipelines within 2 seconds after call completion.
                </p>
              </div>

              <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-mono border border-emerald-500/30 self-start md:self-auto">
                Live Pipeline View
              </span>
            </div>

            {/* 4 Buckets Display */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              
              {/* Bucket 1: YES / Hot Lead */}
              <div className="p-4 rounded-2xl bg-neutral-950/90 border border-emerald-500/40 space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-neutral-800">
                  <span className="text-xs font-extrabold text-emerald-400 font-mono flex items-center gap-1">
                    <Flame className="w-4 h-4 fill-emerald-400 text-emerald-400" /> 🔥 YES / Hot Leads
                  </span>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-mono font-bold">142 Calls</span>
                </div>
                <div className="space-y-2 text-[11px]">
                  <div className="p-2.5 rounded-xl bg-neutral-900 border border-neutral-800 space-y-1">
                    <div className="flex justify-between font-bold text-white">
                      <span>Dr. Rajesh Kumar</span>
                      <span className="text-emerald-400">Site Visit Sun</span>
                    </div>
                    <p className="text-slate-400 text-[10px]">Requested Villa Floorplan via WhatsApp</p>
                    <span className="inline-block px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[9px] font-mono">📲 WhatsApp PDF Dispatched</span>
                  </div>
                </div>
              </div>

              {/* Bucket 2: Thinking / Follow-Up */}
              <div className="p-4 rounded-2xl bg-neutral-950/90 border border-amber-500/40 space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-neutral-800">
                  <span className="text-xs font-extrabold text-amber-400 font-mono flex items-center gap-1">
                    <Clock className="w-4 h-4 text-amber-400" /> ⏳ Thinking / Follow-Up
                  </span>
                  <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px] font-mono font-bold">58 Calls</span>
                </div>
                <div className="space-y-2 text-[11px]">
                  <div className="p-2.5 rounded-xl bg-neutral-900 border border-neutral-800 space-y-1">
                    <div className="flex justify-between font-bold text-white">
                      <span>Srinivas Rao</span>
                      <span className="text-amber-400">Call Back Fri</span>
                    </div>
                    <p className="text-slate-400 text-[10px]">Discussing loan terms with spouse</p>
                    <span className="inline-block px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-400 text-[9px] font-mono">📅 Calendar Reminder Set</span>
                  </div>
                </div>
              </div>

              {/* Bucket 3: Declined */}
              <div className="p-4 rounded-2xl bg-neutral-950/90 border border-rose-500/40 space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-neutral-800">
                  <span className="text-xs font-extrabold text-rose-400 font-mono flex items-center gap-1">
                    <X className="w-4 h-4 text-rose-400" /> ❌ Declined
                  </span>
                  <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 text-[10px] font-mono font-bold">19 Calls</span>
                </div>
                <div className="space-y-2 text-[11px]">
                  <div className="p-2.5 rounded-xl bg-neutral-900 border border-neutral-800 space-y-1">
                    <div className="flex justify-between font-bold text-white">
                      <span>Kavitha M.</span>
                      <span className="text-rose-400">Not Interested</span>
                    </div>
                    <p className="text-slate-400 text-[10px]">Budget out of range (&gt; ₹50L)</p>
                    <span className="inline-block px-1.5 py-0.5 rounded bg-rose-500/10 text-rose-400 text-[9px] font-mono">🚫 DNC Tagged</span>
                  </div>
                </div>
              </div>

              {/* Bucket 4: Unreachable */}
              <div className="p-4 rounded-2xl bg-neutral-950/90 border border-neutral-700 space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-neutral-800">
                  <span className="text-xs font-extrabold text-slate-400 font-mono flex items-center gap-1">
                    <AlertTriangle className="w-4 h-4 text-slate-400" /> ⚠️ Unreachable
                  </span>
                  <span className="px-2 py-0.5 rounded bg-neutral-800 text-slate-300 text-[10px] font-mono font-bold">12 Calls</span>
                </div>
                <div className="space-y-2 text-[11px]">
                  <div className="p-2.5 rounded-xl bg-neutral-900 border border-neutral-800 space-y-1">
                    <div className="flex justify-between font-bold text-white">
                      <span>Anand V.</span>
                      <span className="text-slate-400">Switched Off</span>
                    </div>
                    <p className="text-slate-400 text-[10px]">No answer on 2 attempts</p>
                    <span className="inline-block px-1.5 py-0.5 rounded bg-neutral-800 text-slate-400 text-[9px] font-mono">🔄 Retry Auto Scheduled</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 3: INTERACTIVE DEMO TRIGGER MODAL & BANNER (For Prospective Clients)
         ========================================================================= */}
      <section className="py-20 relative bg-gradient-to-b from-[#06080b] to-[#080b0e]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-emerald-950/90 via-neutral-900 to-cyan-950/90 border border-emerald-500/40 text-center space-y-6 shadow-2xl relative overflow-hidden emerald-glow">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-mono font-bold">
              <Bot className="w-4 h-4 text-emerald-400" />
              <span>ENTERPRISE AI VOICE DEPLOYMENT</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Ready to Automate Your Business Calls with AI?
            </h2>

            <p className="text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Transform customer inquiries, appointment bookings, and sales calls with custom AI voice agents tailored for your business.
            </p>

            <div className="pt-2 flex justify-center">
              <button
                onClick={() => onOpenConsultation('AI Voice Operator')}
                id="book-ai-voice-consultation-btn"
                className="px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 hover:from-emerald-300 hover:to-teal-300 text-neutral-950 font-extrabold text-base shadow-2xl shadow-emerald-500/30 transition-all transform hover:scale-105 active:scale-95 flex items-center gap-3"
              >
                <Sparkles className="w-5 h-5" />
                <span>Book Free AI Voice Consultation</span>
              </button>
            </div>

            <p className="text-[11px] text-emerald-400/80 font-mono">
              ● Custom Voice Knowledge Base • Seamless CRM & WhatsApp Integration • 100% Turnkey Setup
            </p>

          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 3 MODAL: TEST AI VOICE CALL ON YOUR MOBILE
         ========================================================================= */}
      {isTestModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md">
          <div className="bg-neutral-900 border border-emerald-500/40 rounded-3xl w-full max-w-lg p-6 sm:p-8 shadow-2xl glass-panel relative">
            
            <button
              onClick={() => { setIsTestModalOpen(false); setTestCallSuccess(false); }}
              className="absolute top-5 right-5 p-2 rounded-xl bg-neutral-800 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {!testCallSuccess ? (
              <form onSubmit={handleTestCallSubmit} className="space-y-5">
                
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-emerald-400">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>● Connected to Web Devs Cloud Calling Bridge</span>
                  </div>
                  <h3 className="text-xl font-bold text-white tracking-tight">
                    Request Free AI Test Call
                  </h3>
                  <p className="text-xs text-slate-300">
                    Our AI Agent will place a simulated business call to your mobile number.
                  </p>
                </div>

                {/* Name Input */}
                <div className="space-y-1 text-left">
                  <label className="text-xs font-mono font-bold text-slate-300">
                    Client Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul Sharma"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-neutral-950 border border-neutral-800 text-white text-xs focus:outline-none focus:border-emerald-500 transition-colors"
                  />
                </div>

                {/* Phone Number Input (+91 format) */}
                <div className="space-y-1 text-left">
                  <label className="text-xs font-mono font-bold text-slate-300">
                    Phone Number (+91 Format) *
                  </label>
                  <div className="flex">
                    <span className="inline-flex items-center px-3 rounded-l-xl bg-neutral-950 border border-r-0 border-neutral-800 text-slate-400 text-xs font-mono">
                      +91
                    </span>
                    <input
                      type="tel"
                      required
                      placeholder="98480 12345"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
                      maxLength={10}
                      className="w-full px-4 py-3 rounded-r-xl bg-neutral-950 border border-neutral-800 text-white text-xs focus:outline-none focus:border-emerald-500 transition-colors"
                    />
                  </div>
                </div>

                {/* Select Niche Dropdown */}
                <div className="space-y-1 text-left">
                  <label className="text-xs font-mono font-bold text-slate-300">
                    Select Business Niche *
                  </label>
                  <select
                    value={selectedNiche}
                    onChange={(e) => setSelectedNiche(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-neutral-950 border border-neutral-800 text-white text-xs focus:outline-none focus:border-emerald-500 transition-colors"
                  >
                    <option value="Hospital / Clinic">Hospital / Clinic Persona</option>
                    <option value="Real Estate / Builders">Real Estate / Builders Persona</option>
                    <option value="School / College">School / College Persona</option>
                    <option value="Retail">Retail / Local Business Persona</option>
                  </select>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isConnecting}
                  id="request-free-ai-test-call-submit-btn"
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 hover:from-emerald-300 hover:to-teal-300 text-neutral-950 font-extrabold text-xs shadow-xl shadow-emerald-500/25 transition-all flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50"
                >
                  {isConnecting ? (
                    <>
                      <div className="w-4 h-4 rounded-full border-2 border-neutral-950 border-t-transparent animate-spin" />
                      <span>Connecting to Cloud Calling Bridge...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Request Free AI Test Call</span>
                    </>
                  )}
                </button>

                <p className="text-[10px] text-slate-400 text-center font-mono">
                  🔒 We respect your privacy. No spam or marketing sales list.
                </p>

              </form>
            ) : (
              /* Success State */
              <div className="py-6 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/40">
                  <PhoneCall className="w-8 h-8 animate-bounce" />
                </div>

                <div className="space-y-1">
                  <span className="text-xs font-mono text-emerald-400 font-bold uppercase tracking-wider">
                    SUCCESS! AI CALL QUEUED
                  </span>
                  <h3 className="text-xl font-bold text-white">
                    Outbound AI Test Call Scheduled!
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    AI Agent will dial <span className="text-emerald-400 font-bold">+91 {phoneNumber}</span> for the <span className="text-cyan-400 font-bold">{selectedNiche}</span> scenario.
                  </p>
                </div>

                {/* Countdown Timer */}
                <div className="p-4 rounded-2xl bg-neutral-950 border border-neutral-800 max-w-xs mx-auto">
                  <span className="text-[10px] font-mono text-slate-400 block mb-1">Estimated Dialing Time:</span>
                  <span className="text-3xl font-extrabold text-emerald-400 font-mono">
                    {countdownSeconds}s
                  </span>
                </div>

                <div className="pt-2 flex flex-col gap-2">
                  <button
                    onClick={handleWhatsAppConfirm}
                    className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-neutral-950 font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4 fill-neutral-950" />
                    <span>Confirm Directly on WhatsApp</span>
                  </button>

                  <button
                    onClick={() => { setTestCallSuccess(false); setIsTestModalOpen(false); }}
                    className="text-xs text-slate-400 hover:text-white font-mono underline pt-1"
                  >
                    Close Dialog
                  </button>
                </div>

              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
};
