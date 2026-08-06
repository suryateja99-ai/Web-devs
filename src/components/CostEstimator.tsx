import React, { useState } from 'react';
import { 
  Calculator, Sparkles, Check, MessageSquare, ArrowRight, IndianRupee, 
  Clock, ShieldCheck, AlertCircle, Phone, Info, CheckCircle2, Layers,
  Building, GraduationCap, Stethoscope, HeartHandshake, Home, User,
  LayoutDashboard, ShoppingCart, Code2, Sliders
} from 'lucide-react';
import { AGENCY_INFO } from '../data/agencyData';

interface CostEstimatorProps {
  onOpenConsultation: (initialDetails?: string) => void;
}

type ProjectCategory = 
  | 'landing' 
  | 'business' 
  | 'school' 
  | 'hospital' 
  | 'ngo' 
  | 'real_estate' 
  | 'portfolio' 
  | 'admin_dashboard' 
  | 'ecommerce' 
  | 'custom_app';

interface ProjectTypeOption {
  id: ProjectCategory;
  name: string;
  icon: React.ReactNode;
  description: string;
  subTiers?: {
    id: string;
    label: string;
    basePrice: number;
    priceRangeStr: string;
    estimatedDays: string;
  }[];
  basePrice?: number;
  priceRangeStr?: string;
  estimatedDays?: string;
}

export const CostEstimator: React.FC<CostEstimatorProps> = ({ onOpenConsultation }) => {
  // Category selection
  const [projectCategory, setProjectCategory] = useState<ProjectCategory>('business');
  
  // Selected sub tier (e.g., for landing, business, hospital)
  const [subTierId, setSubTierId] = useState<string>('biz_3_5');

  // Option state
  const [adminPanelOption, setAdminPanelOption] = useState<'none' | 'basic' | 'advanced'>('none');
  const [seoOption, setSeoOption] = useState<'none' | 'basic' | 'advanced'>('basic');
  const [maintenanceOption, setMaintenanceOption] = useState<'none' | 'basic' | 'premium'>('none');

  // Checkbox features
  const [needLogin, setNeedLogin] = useState<boolean>(false);
  const [needPaymentGateway, setNeedPaymentGateway] = useState<boolean>(false);
  const [needBlog, setNeedBlog] = useState<boolean>(false);
  const [needGallery, setNeedGallery] = useState<boolean>(false);
  const [needWhatsApp, setNeedWhatsApp] = useState<boolean>(true);
  const [needHostingSetup, setNeedHostingSetup] = useState<boolean>(true);
  const [needCustomAnimations, setNeedCustomAnimations] = useState<boolean>(false);
  const [needContentWriting, setNeedContentWriting] = useState<boolean>(false);

  // Included by default (Always free)
  const includedDefaults = [
    'Mobile Responsive Design',
    'Contact Form & Inquiry Triage',
    'Google Maps Location Integration',
    'Domain Purchase Assistance',
  ];

  const projectTypes: ProjectTypeOption[] = [
    {
      id: 'landing',
      name: 'Landing Page',
      icon: <Code2 className="w-4 h-4 text-orange-400" />,
      description: 'Focused single page to convert visitors into phone calls & WhatsApp leads.',
      subTiers: [
        { id: 'land_simple', label: 'Simple One Page', basePrice: 3200, priceRangeStr: '₹2,500 – ₹4,000', estimatedDays: '2–3 Days' },
        { id: 'land_premium', label: 'Premium One Page', basePrice: 6000, priceRangeStr: '₹4,000 – ₹8,000', estimatedDays: '3–5 Days' },
        { id: 'land_high_conv', label: 'High Conversion Landing Page', basePrice: 11000, priceRangeStr: '₹8,000 – ₹15,000', estimatedDays: '4–6 Days' },
      ],
    },
    {
      id: 'business',
      name: 'Business Website',
      icon: <Building className="w-4 h-4 text-amber-400" />,
      description: 'Multi-page website for local Telangana enterprises, shops, & agencies.',
      subTiers: [
        { id: 'biz_3_5', label: '3 to 5 Pages', basePrice: 9000, priceRangeStr: '₹6,000 – ₹12,000', estimatedDays: '5–7 Days' },
        { id: 'biz_6_10', label: '6 to 10 Pages', basePrice: 16000, priceRangeStr: '₹12,000 – ₹20,000', estimatedDays: '7–10 Days' },
      ],
    },
    {
      id: 'school',
      name: 'School Website',
      icon: <GraduationCap className="w-4 h-4 text-orange-400" />,
      description: 'Educational portal with digital prospectus, entrance form, & notice board.',
      basePrice: 25000,
      priceRangeStr: '₹15,000 – ₹35,000',
      estimatedDays: '7–12 Days',
    },
    {
      id: 'hospital',
      name: 'Hospital / Clinic',
      icon: <Stethoscope className="w-4 h-4 text-emerald-400" />,
      description: 'Healthcare web portal with doctor timings & appointment booking.',
      subTiers: [
        { id: 'hosp_basic', label: 'Basic Clinic Site', basePrice: 28000, priceRangeStr: '₹20,000 – ₹40,000', estimatedDays: '8–12 Days' },
        { id: 'hosp_adv', label: 'Advanced Hospital Portal', basePrice: 55000, priceRangeStr: '₹40,000 – ₹80,000', estimatedDays: '14–21 Days' },
      ],
    },
    {
      id: 'ngo',
      name: 'NGO Website',
      icon: <HeartHandshake className="w-4 h-4 text-rose-400" />,
      description: 'Non-profit portal for donation campaigns, cause awareness, & volunteer forms.',
      basePrice: 22000,
      priceRangeStr: '₹15,000 – ₹35,000',
      estimatedDays: '7–10 Days',
    },
    {
      id: 'real_estate',
      name: 'Real Estate Website',
      icon: <Home className="w-4 h-4 text-yellow-400" />,
      description: 'Villa & layout website with floor plans & site visit appointment booking.',
      basePrice: 32000,
      priceRangeStr: '₹20,000 – ₹50,000',
      estimatedDays: '10–15 Days',
    },
    {
      id: 'portfolio',
      name: 'Portfolio Website',
      icon: <User className="w-4 h-4 text-amber-300" />,
      description: 'Personal branding site for doctors, advocates, architects, & consultants.',
      basePrice: 7000,
      priceRangeStr: '₹4,000 – ₹10,000',
      estimatedDays: '3–5 Days',
    },
    {
      id: 'admin_dashboard',
      name: 'Admin Dashboard',
      icon: <LayoutDashboard className="w-4 h-4 text-orange-400" />,
      description: 'Custom management panel for lead tracking, inventory, & client records.',
      basePrice: 45000,
      priceRangeStr: '₹25,000 – ₹80,000',
      estimatedDays: '12–18 Days',
    },
    {
      id: 'ecommerce',
      name: 'E-Commerce Store',
      icon: <ShoppingCart className="w-4 h-4 text-emerald-400" />,
      description: 'Online store with payment gateway, product catalog, & WhatsApp order alert.',
      basePrice: 38000,
      priceRangeStr: '₹25,000 – ₹60,000',
      estimatedDays: '12–18 Days',
    },
    {
      id: 'custom_app',
      name: 'Custom Web Application',
      icon: <Sliders className="w-4 h-4 text-purple-400" />,
      description: 'Complex web platform with multi-tenant architecture & custom APIs.',
      basePrice: 50000,
      priceRangeStr: 'Minimum ₹50,000 (Depends on modules)',
      estimatedDays: '15–30+ Days',
    },
  ];

  // Calculate Base Price & Days
  let basePrice = 0;
  let devTimeStr = '5–7 Days';
  let categoryName = 'Business Website';

  const currentProj = projectTypes.find((p) => p.id === projectCategory);
  if (currentProj) {
    categoryName = currentProj.name;
    if (currentProj.subTiers && currentProj.subTiers.length > 0) {
      const activeSubTier = currentProj.subTiers.find((s) => s.id === subTierId) || currentProj.subTiers[0];
      basePrice = activeSubTier.basePrice;
      devTimeStr = activeSubTier.estimatedDays;
    } else if (currentProj.basePrice) {
      basePrice = currentProj.basePrice;
      devTimeStr = currentProj.estimatedDays || '7–12 Days';
    }
  }

  // Calculate Add-ons
  let addOnsPrice = 0;

  if (adminPanelOption === 'basic') addOnsPrice += 10000;
  if (adminPanelOption === 'advanced') addOnsPrice += 25000;

  if (seoOption === 'basic') addOnsPrice += 2000;
  if (seoOption === 'advanced') addOnsPrice += 5000;

  if (maintenanceOption === 'basic') addOnsPrice += 500;
  if (maintenanceOption === 'premium') addOnsPrice += 2000;

  if (needLogin) addOnsPrice += 3000;
  if (needPaymentGateway) addOnsPrice += 5000;
  if (needBlog) addOnsPrice += 2000;
  if (needGallery) addOnsPrice += 1000;
  if (needWhatsApp) addOnsPrice += 500;
  if (needHostingSetup) addOnsPrice += 1000;
  if (needCustomAnimations) addOnsPrice += 2000;
  if (needContentWriting) addOnsPrice += 2000;

  const totalCalculatedCost = basePrice + addOnsPrice;

  // Package Level recommendation
  let packageLevel: 'Basic' | 'Standard' | 'Premium' = 'Standard';
  let complexity: 'Low' | 'Moderate' | 'High / Custom' = 'Moderate';

  if (totalCalculatedCost <= 8000) {
    packageLevel = 'Basic';
    complexity = 'Low';
  } else if (totalCalculatedCost <= 25000) {
    packageLevel = 'Standard';
    complexity = 'Moderate';
  } else {
    packageLevel = 'Premium';
    complexity = 'High / Custom';
  }

  // Check if exceeds threshold
  const isCustomEnterpriseOverThreshold = totalCalculatedCost > 50000 || projectCategory === 'custom_app';

  // Build Included Features List
  const activeFeaturesList: string[] = [...includedDefaults];
  if (needWhatsApp) activeFeaturesList.push('1-Click WhatsApp Direct Chat (+₹500)');
  if (needGallery) activeFeaturesList.push('Photo & Media Gallery (+₹1,000)');
  if (needBlog) activeFeaturesList.push('Blog & News Module (+₹2,000)');
  if (needLogin) activeFeaturesList.push('User Login & Access Auth (+₹3,000)');
  if (needPaymentGateway) activeFeaturesList.push('UPI & Card Payment Gateway (+₹5,000)');
  if (adminPanelOption === 'basic') activeFeaturesList.push('Basic Admin Management Panel (+₹10,000)');
  if (adminPanelOption === 'advanced') activeFeaturesList.push('Advanced Enterprise Admin Dashboard (+₹25,000)');
  if (seoOption === 'basic') activeFeaturesList.push('Basic SEO Metadata Setup (+₹2,000)');
  if (seoOption === 'advanced') activeFeaturesList.push('Google Maps & Local JSON-LD SEO (+₹5,000)');
  if (needHostingSetup) activeFeaturesList.push('SSL & Cloud Server Deployment (+₹1,000)');
  if (needCustomAnimations) activeFeaturesList.push('Custom UI Micro-Animations (+₹2,000)');
  if (needContentWriting) activeFeaturesList.push('Professional Copywriting Support (+₹2,000)');
  if (maintenanceOption === 'basic') activeFeaturesList.push('Basic Monthly Care Plan (₹500/mo)');
  if (maintenanceOption === 'premium') activeFeaturesList.push('Managed Care & Speed Protection (₹2,000/mo)');

  // Handlers
  const handleCategoryChange = (catId: ProjectCategory) => {
    setProjectCategory(catId);
    const catObj = projectTypes.find((p) => p.id === catId);
    if (catObj && catObj.subTiers && catObj.subTiers.length > 0) {
      setSubTierId(catObj.subTiers[0].id);
    }
  };

  const handleBookWithEstimate = () => {
    const summaryStr = isCustomEnterpriseOverThreshold
      ? `${categoryName} (Custom Enterprise Scope Request)`
      : `${categoryName} - Est. ₹${totalCalculatedCost.toLocaleString('en-IN')} (${packageLevel} Package, ~${devTimeStr})`;
    onOpenConsultation(summaryStr);
  };

  const handleExportWhatsApp = () => {
    const message = isCustomEnterpriseOverThreshold
      ? `Hi WEB-DEVS! I am looking for a ${categoryName} in Telangana.\n\nMy project involves custom enterprise modules. Could we schedule a 15-minute consultation for a detailed quotation?`
      : `Hi WEB-DEVS! I used your Website Cost Calculator for my business in Telangana:\n\n` +
        `🏢 Project Type: ${categoryName}\n` +
        `📦 Recommended Package: ${packageLevel}\n` +
        `⏱️ Est. Development Time: ${devTimeStr}\n` +
        `💰 Estimated Investment: ₹${totalCalculatedCost.toLocaleString('en-IN')}\n` +
        `✨ Included Modules: ${activeFeaturesList.slice(0, 5).join(', ')}...\n\n` +
        `Can we discuss and confirm this estimate?`;

    window.open(`https://wa.me/${AGENCY_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <section id="estimator" className="py-16 md:py-24 bg-neutral-950 relative border-b border-neutral-800">
      {/* Editorial Ambient Background Glow */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs font-mono font-semibold text-orange-400 uppercase tracking-widest px-3.5 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 inline-flex items-center gap-1.5 mb-3">
            <Calculator className="w-3.5 h-3.5 text-orange-400" /> Transparent Indian Market Pricing
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mt-1">
            Intelligent Website <span className="gradient-text-accent">Cost & Time Calculator</span>
          </h2>
          <p className="text-sm sm:text-base text-neutral-400 mt-3 leading-relaxed">
            Engineered specifically for businesses across Warangal, Hyderabad & Telangana. Select your project parameters to receive a fair, realistic freelance & agency price estimate.
          </p>
        </div>

        {/* Mandatory Official Sales Disclaimer Banner */}
        <div className="mb-10 max-w-4xl mx-auto p-4 rounded-2xl bg-orange-500/10 border border-orange-500/30 text-center flex items-center justify-center gap-3 text-xs text-orange-300">
          <Info className="w-4 h-4 text-orange-400 shrink-0" />
          <span className="font-medium">
            <strong>Disclaimer:</strong> This is only an estimated quotation based on standard regional rates. Final pricing depends on detailed project requirements.
          </span>
        </div>

        {/* Calculator Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls Column */}
          <div className="lg:col-span-7 space-y-8 p-6 sm:p-8 rounded-3xl bg-neutral-900/90 border border-neutral-800 glass-card">
            
            {/* 1. Project Type Selector */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="text-xs font-mono font-semibold text-orange-400 uppercase tracking-wider block">
                  1. Select Project Type
                </label>
                <span className="text-[11px] font-mono text-neutral-400">Step 1 of 3</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {projectTypes.map((pt) => {
                  const isSelected = projectCategory === pt.id;
                  return (
                    <button
                      key={pt.id}
                      onClick={() => handleCategoryChange(pt.id)}
                      className={`p-3 rounded-2xl text-xs font-medium text-left transition-all border flex flex-col justify-between ${
                        isSelected
                          ? 'bg-neutral-800 border-orange-500 text-white ring-1 ring-orange-500/30 shadow-lg'
                          : 'bg-neutral-950/60 hover:bg-neutral-800/80 text-neutral-300 border-neutral-800'
                      }`}
                    >
                      <div className="flex items-center space-x-2 mb-1">
                        {pt.icon}
                        <span className="font-bold line-clamp-1">{pt.name}</span>
                      </div>
                      <span className="text-[10px] font-mono text-neutral-400 block mt-1">
                        {pt.priceRangeStr || 'Custom Scope'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Sub-Tier Scope Selection (If Applicable) */}
            {currentProj && currentProj.subTiers && currentProj.subTiers.length > 0 && (
              <div className="pt-2 border-t border-neutral-800">
                <label className="text-xs font-mono font-semibold text-orange-400 uppercase tracking-wider block mb-3">
                  2. Select Scope & Page Tier
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {currentProj.subTiers.map((tier) => {
                    const isSelected = subTierId === tier.id;
                    return (
                      <button
                        key={tier.id}
                        onClick={() => setSubTierId(tier.id)}
                        className={`p-3.5 rounded-2xl text-xs text-left transition-all border ${
                          isSelected
                            ? 'bg-orange-500/15 border-orange-500 text-white font-bold'
                            : 'bg-neutral-950/60 hover:bg-neutral-800/80 text-neutral-300 border-neutral-800'
                        }`}
                      >
                        <div className="font-bold text-sm text-white mb-0.5">{tier.label}</div>
                        <div className="text-[11px] font-mono text-orange-400 font-semibold">{tier.priceRangeStr}</div>
                        <div className="text-[10px] text-neutral-400 mt-1">Est. {tier.estimatedDays}</div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 3. Add-on Modules & Questions */}
            <div className="pt-2 border-t border-neutral-800 space-y-6">
              <label className="text-xs font-mono font-semibold text-orange-400 uppercase tracking-wider block">
                3. Configure Project Add-ons & Features
              </label>

              {/* Admin Panel Selector */}
              <div className="p-4 rounded-2xl bg-neutral-950/70 border border-neutral-800 space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-white">
                  <span>Need Admin Panel?</span>
                  <span className="text-neutral-400 font-mono text-[11px]">Control Panel for content updates</span>
                </div>
                <div className="grid grid-cols-3 gap-2 pt-1 text-xs">
                  <button
                    onClick={() => setAdminPanelOption('none')}
                    className={`py-2 px-3 rounded-xl border text-center font-medium transition-all ${
                      adminPanelOption === 'none'
                        ? 'bg-orange-500/20 text-orange-300 border-orange-500/50 font-bold'
                        : 'bg-neutral-900 border-neutral-800 text-neutral-400'
                    }`}
                  >
                    No Panel (₹0)
                  </button>
                  <button
                    onClick={() => setAdminPanelOption('basic')}
                    className={`py-2 px-3 rounded-xl border text-center font-medium transition-all ${
                      adminPanelOption === 'basic'
                        ? 'bg-orange-500/20 text-orange-300 border-orange-500/50 font-bold'
                        : 'bg-neutral-900 border-neutral-800 text-neutral-400'
                    }`}
                  >
                    Basic Admin (+₹10k)
                  </button>
                  <button
                    onClick={() => setAdminPanelOption('advanced')}
                    className={`py-2 px-3 rounded-xl border text-center font-medium transition-all ${
                      adminPanelOption === 'advanced'
                        ? 'bg-orange-500/20 text-orange-300 border-orange-500/50 font-bold'
                        : 'bg-neutral-900 border-neutral-800 text-neutral-400'
                    }`}
                  >
                    Advanced (+₹25k)
                  </button>
                </div>
              </div>

              {/* SEO Setup Selector */}
              <div className="p-4 rounded-2xl bg-neutral-950/70 border border-neutral-800 space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-white">
                  <span>Need SEO Setup?</span>
                  <span className="text-neutral-400 font-mono text-[11px]">Google Search & Map Indexing</span>
                </div>
                <div className="grid grid-cols-3 gap-2 pt-1 text-xs">
                  <button
                    onClick={() => setSeoOption('none')}
                    className={`py-2 px-3 rounded-xl border text-center font-medium transition-all ${
                      seoOption === 'none'
                        ? 'bg-orange-500/20 text-orange-300 border-orange-500/50 font-bold'
                        : 'bg-neutral-900 border-neutral-800 text-neutral-400'
                    }`}
                  >
                    None (₹0)
                  </button>
                  <button
                    onClick={() => setSeoOption('basic')}
                    className={`py-2 px-3 rounded-xl border text-center font-medium transition-all ${
                      seoOption === 'basic'
                        ? 'bg-orange-500/20 text-orange-300 border-orange-500/50 font-bold'
                        : 'bg-neutral-900 border-neutral-800 text-neutral-400'
                    }`}
                  >
                    Basic SEO (+₹2,000)
                  </button>
                  <button
                    onClick={() => setSeoOption('advanced')}
                    className={`py-2 px-3 rounded-xl border text-center font-medium transition-all ${
                      seoOption === 'advanced'
                        ? 'bg-orange-500/20 text-orange-300 border-orange-500/50 font-bold'
                        : 'bg-neutral-900 border-neutral-800 text-neutral-400'
                    }`}
                  >
                    Local Maps SEO (+₹5,000)
                  </button>
                </div>
              </div>

              {/* Maintenance Option */}
              <div className="p-4 rounded-2xl bg-neutral-950/70 border border-neutral-800 space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-white">
                  <span>Need Website Maintenance?</span>
                  <span className="text-neutral-400 font-mono text-[11px]">Monthly updates & security</span>
                </div>
                <div className="grid grid-cols-3 gap-2 pt-1 text-xs">
                  <button
                    onClick={() => setMaintenanceOption('none')}
                    className={`py-2 px-3 rounded-xl border text-center font-medium transition-all ${
                      maintenanceOption === 'none'
                        ? 'bg-orange-500/20 text-orange-300 border-orange-500/50 font-bold'
                        : 'bg-neutral-900 border-neutral-800 text-neutral-400'
                    }`}
                  >
                    None (Self Care)
                  </button>
                  <button
                    onClick={() => setMaintenanceOption('basic')}
                    className={`py-2 px-3 rounded-xl border text-center font-medium transition-all ${
                      maintenanceOption === 'basic'
                        ? 'bg-orange-500/20 text-orange-300 border-orange-500/50 font-bold'
                        : 'bg-neutral-900 border-neutral-800 text-neutral-400'
                    }`}
                  >
                    Basic (₹500/mo)
                  </button>
                  <button
                    onClick={() => setMaintenanceOption('premium')}
                    className={`py-2 px-3 rounded-xl border text-center font-medium transition-all ${
                      maintenanceOption === 'premium'
                        ? 'bg-orange-500/20 text-orange-300 border-orange-500/50 font-bold'
                        : 'bg-neutral-900 border-neutral-800 text-neutral-400'
                    }`}
                  >
                    Managed (₹2,000/mo)
                  </button>
                </div>
              </div>

              {/* Specific Feature Checkboxes */}
              <div className="space-y-2">
                <span className="text-xs font-medium text-neutral-300 block mb-2">
                  Select Additional Module Requirements:
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  
                  {/* WhatsApp Integration */}
                  <div
                    onClick={() => setNeedWhatsApp(!needWhatsApp)}
                    className={`p-3 rounded-xl cursor-pointer transition-all border flex items-center justify-between ${
                      needWhatsApp
                        ? 'bg-orange-500/10 border-orange-500/40 text-white font-semibold'
                        : 'bg-neutral-950/40 hover:bg-neutral-800/60 border-neutral-800 text-neutral-400'
                    }`}
                  >
                    <div className="flex items-center space-x-2.5">
                      <div className={`w-4 h-4 rounded flex items-center justify-center border ${needWhatsApp ? 'bg-orange-500 border-orange-500 text-neutral-950' : 'border-neutral-700 bg-neutral-900'}`}>
                        {needWhatsApp && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                      <span>WhatsApp Integration</span>
                    </div>
                    <span className="font-mono text-[11px] text-orange-400">+₹500</span>
                  </div>

                  {/* Payment Gateway */}
                  <div
                    onClick={() => setNeedPaymentGateway(!needPaymentGateway)}
                    className={`p-3 rounded-xl cursor-pointer transition-all border flex items-center justify-between ${
                      needPaymentGateway
                        ? 'bg-orange-500/10 border-orange-500/40 text-white font-semibold'
                        : 'bg-neutral-950/40 hover:bg-neutral-800/60 border-neutral-800 text-neutral-400'
                    }`}
                  >
                    <div className="flex items-center space-x-2.5">
                      <div className={`w-4 h-4 rounded flex items-center justify-center border ${needPaymentGateway ? 'bg-orange-500 border-orange-500 text-neutral-950' : 'border-neutral-700 bg-neutral-900'}`}>
                        {needPaymentGateway && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                      <span>Payment Gateway (Razorpay/UPI)</span>
                    </div>
                    <span className="font-mono text-[11px] text-orange-400">+₹5,000</span>
                  </div>

                  {/* Login Authentication */}
                  <div
                    onClick={() => setNeedLogin(!needLogin)}
                    className={`p-3 rounded-xl cursor-pointer transition-all border flex items-center justify-between ${
                      needLogin
                        ? 'bg-orange-500/10 border-orange-500/40 text-white font-semibold'
                        : 'bg-neutral-950/40 hover:bg-neutral-800/60 border-neutral-800 text-neutral-400'
                    }`}
                  >
                    <div className="flex items-center space-x-2.5">
                      <div className={`w-4 h-4 rounded flex items-center justify-center border ${needLogin ? 'bg-orange-500 border-orange-500 text-neutral-950' : 'border-neutral-700 bg-neutral-900'}`}>
                        {needLogin && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                      <span>User Login & Accounts</span>
                    </div>
                    <span className="font-mono text-[11px] text-orange-400">+₹3,000</span>
                  </div>

                  {/* Blog Module */}
                  <div
                    onClick={() => setNeedBlog(!needBlog)}
                    className={`p-3 rounded-xl cursor-pointer transition-all border flex items-center justify-between ${
                      needBlog
                        ? 'bg-orange-500/10 border-orange-500/40 text-white font-semibold'
                        : 'bg-neutral-950/40 hover:bg-neutral-800/60 border-neutral-800 text-neutral-400'
                    }`}
                  >
                    <div className="flex items-center space-x-2.5">
                      <div className={`w-4 h-4 rounded flex items-center justify-center border ${needBlog ? 'bg-orange-500 border-orange-500 text-neutral-950' : 'border-neutral-700 bg-neutral-900'}`}>
                        {needBlog && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                      <span>Blog & News Section</span>
                    </div>
                    <span className="font-mono text-[11px] text-orange-400">+₹2,000</span>
                  </div>

                  {/* Photo & Video Gallery */}
                  <div
                    onClick={() => setNeedGallery(!needGallery)}
                    className={`p-3 rounded-xl cursor-pointer transition-all border flex items-center justify-between ${
                      needGallery
                        ? 'bg-orange-500/10 border-orange-500/40 text-white font-semibold'
                        : 'bg-neutral-950/40 hover:bg-neutral-800/60 border-neutral-800 text-neutral-400'
                    }`}
                  >
                    <div className="flex items-center space-x-2.5">
                      <div className={`w-4 h-4 rounded flex items-center justify-center border ${needGallery ? 'bg-orange-500 border-orange-500 text-neutral-950' : 'border-neutral-700 bg-neutral-900'}`}>
                        {needGallery && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                      <span>Media & Photo Gallery</span>
                    </div>
                    <span className="font-mono text-[11px] text-orange-400">+₹1,000</span>
                  </div>

                  {/* Hosting Setup */}
                  <div
                    onClick={() => setNeedHostingSetup(!needHostingSetup)}
                    className={`p-3 rounded-xl cursor-pointer transition-all border flex items-center justify-between ${
                      needHostingSetup
                        ? 'bg-orange-500/10 border-orange-500/40 text-white font-semibold'
                        : 'bg-neutral-950/40 hover:bg-neutral-800/60 border-neutral-800 text-neutral-400'
                    }`}
                  >
                    <div className="flex items-center space-x-2.5">
                      <div className={`w-4 h-4 rounded flex items-center justify-center border ${needHostingSetup ? 'bg-orange-500 border-orange-500 text-neutral-950' : 'border-neutral-700 bg-neutral-900'}`}>
                        {needHostingSetup && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                      <span>Hosting & Server Setup</span>
                    </div>
                    <span className="font-mono text-[11px] text-orange-400">+₹1,000</span>
                  </div>

                  {/* Custom Animations */}
                  <div
                    onClick={() => setNeedCustomAnimations(!needCustomAnimations)}
                    className={`p-3 rounded-xl cursor-pointer transition-all border flex items-center justify-between ${
                      needCustomAnimations
                        ? 'bg-orange-500/10 border-orange-500/40 text-white font-semibold'
                        : 'bg-neutral-950/40 hover:bg-neutral-800/60 border-neutral-800 text-neutral-400'
                    }`}
                  >
                    <div className="flex items-center space-x-2.5">
                      <div className={`w-4 h-4 rounded flex items-center justify-center border ${needCustomAnimations ? 'bg-orange-500 border-orange-500 text-neutral-950' : 'border-neutral-700 bg-neutral-900'}`}>
                        {needCustomAnimations && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                      <span>Custom UI Animations</span>
                    </div>
                    <span className="font-mono text-[11px] text-orange-400">+₹2,000</span>
                  </div>

                  {/* Content Writing */}
                  <div
                    onClick={() => setNeedContentWriting(!needContentWriting)}
                    className={`p-3 rounded-xl cursor-pointer transition-all border flex items-center justify-between ${
                      needContentWriting
                        ? 'bg-orange-500/10 border-orange-500/40 text-white font-semibold'
                        : 'bg-neutral-950/40 hover:bg-neutral-800/60 border-neutral-800 text-neutral-400'
                    }`}
                  >
                    <div className="flex items-center space-x-2.5">
                      <div className={`w-4 h-4 rounded flex items-center justify-center border ${needContentWriting ? 'bg-orange-500 border-orange-500 text-neutral-950' : 'border-neutral-700 bg-neutral-900'}`}>
                        {needContentWriting && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                      <span>Content Writing Support</span>
                    </div>
                    <span className="font-mono text-[11px] text-orange-400">+₹2,000</span>
                  </div>

                </div>
              </div>

            </div>

          </div>

          {/* Right Column Output Display */}
          <div className="lg:col-span-5 sticky top-28 space-y-6">
            
            {/* OVER THRESHOLD (> ₹50,000 or Custom Web App) SPECIAL CARD */}
            {isCustomEnterpriseOverThreshold ? (
              <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-orange-950/40 via-neutral-900 to-neutral-950 border border-orange-500/40 shadow-2xl space-y-6">
                
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/20 text-orange-300 text-xs font-mono border border-orange-500/30">
                  <AlertCircle className="w-4 h-4 text-orange-400" />
                  <span>Custom Enterprise Architecture Required</span>
                </div>

                <div className="space-y-3">
                  <h3 className="text-2xl font-extrabold text-white tracking-tight">
                    Custom Module Consultation Notice
                  </h3>
                  <p className="text-sm text-neutral-300 leading-relaxed">
                    Your project requires custom modules. Please contact us for a detailed quotation.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-neutral-950/80 border border-neutral-800 space-y-2 text-xs">
                  <div className="flex justify-between text-neutral-400">
                    <span>Project Category:</span>
                    <span className="font-bold text-white">{categoryName}</span>
                  </div>
                  <div className="flex justify-between text-neutral-400">
                    <span>Pricing Model:</span>
                    <span className="font-mono text-orange-400 font-bold">Module-Based Custom Quote</span>
                  </div>
                  <div className="flex justify-between text-neutral-400">
                    <span>Dev Timeline:</span>
                    <span className="font-mono text-emerald-400 font-bold">15 - 30+ Business Days</span>
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <button
                    onClick={handleExportWhatsApp}
                    className="w-full py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-neutral-950 font-bold text-xs shadow-lg transition-all flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4 fill-neutral-950" />
                    <span>Request Custom Quote on WhatsApp</span>
                  </button>

                  <button
                    onClick={handleBookWithEstimate}
                    className="w-full py-3 rounded-xl bg-orange-500 hover:bg-orange-400 text-neutral-950 font-extrabold text-xs transition-all flex items-center justify-center gap-2"
                  >
                    <span>Book 1-on-1 Consultation Call</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="text-[11px] text-neutral-400 text-center pt-2 border-t border-neutral-800 flex items-center justify-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-orange-400" />
                  <span>Call Direct: <strong className="text-white">{AGENCY_INFO.phone}</strong></span>
                </div>

              </div>
            ) : (
              /* STANDARD QUOTATION CARD (<= ₹50,000) */
              <div className="p-6 sm:p-8 rounded-3xl bg-neutral-900/90 border border-neutral-800 glass-card shadow-2xl space-y-6">
                
                {/* Header Badge */}
                <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
                  <span className="text-xs font-mono text-orange-400 font-semibold uppercase tracking-wider">
                    Instant Quotation Output
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-mono border border-emerald-500/20 font-semibold">
                    Fair Regional Price
                  </span>
                </div>

                {/* 1. Estimated Cost Big Card */}
                <div className="p-5 rounded-2xl bg-neutral-950 border border-orange-500/30 text-center space-y-1">
                  <span className="text-[11px] text-neutral-400 uppercase tracking-wider font-mono">
                    Estimated Project Cost
                  </span>
                  <div className="text-4xl font-extrabold text-white font-mono tracking-tight flex items-center justify-center gap-1">
                    <IndianRupee className="w-7 h-7 text-orange-400" />
                    <span>{totalCalculatedCost.toLocaleString('en-IN')}</span>
                  </div>
                  <p className="text-[10px] text-neutral-400 pt-1">
                    Suitable for local Telangana businesses & startups
                  </p>
                </div>

                {/* 2. Key Output Stats Grid */}
                <div className="grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="p-3 rounded-xl bg-neutral-950 border border-neutral-800 space-y-1">
                    <span className="text-[10px] text-neutral-400 font-mono block">Dev Time</span>
                    <span className="font-bold text-emerald-400 text-xs">{devTimeStr}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-neutral-950 border border-neutral-800 space-y-1">
                    <span className="text-[10px] text-neutral-400 font-mono block">Package</span>
                    <span className="font-bold text-orange-400 text-xs">{packageLevel}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-neutral-950 border border-neutral-800 space-y-1">
                    <span className="text-[10px] text-neutral-400 font-mono block">Complexity</span>
                    <span className="font-bold text-white text-xs">{complexity}</span>
                  </div>
                </div>

                {/* 3. Included Features List */}
                <div className="space-y-2.5 pt-2 border-t border-neutral-800">
                  <div className="flex items-center justify-between text-xs font-mono font-semibold text-neutral-300">
                    <span>Included Project Features:</span>
                    <span className="text-orange-400">{activeFeaturesList.length} Items</span>
                  </div>

                  <div className="max-h-48 overflow-y-auto space-y-1.5 pr-1 custom-scrollbar text-xs">
                    {activeFeaturesList.map((feat, idx) => (
                      <div key={idx} className="flex items-center space-x-2 text-neutral-300 py-1 border-b border-neutral-900/60">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span className="line-clamp-1">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 4. Action CTAs */}
                <div className="space-y-3 pt-2">
                  <button
                    onClick={handleBookWithEstimate}
                    className="w-full py-3.5 rounded-xl bg-orange-500 hover:bg-orange-400 text-neutral-950 font-extrabold text-xs shadow-xl shadow-orange-500/20 transition-all flex items-center justify-center gap-2"
                  >
                    <span>Book Consultation with This Estimate</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={handleExportWhatsApp}
                    className="w-full py-3 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 font-semibold text-xs border border-emerald-500/30 transition-all flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Send Estimate to WhatsApp Direct</span>
                  </button>
                </div>

                <div className="text-[11px] text-neutral-400 text-center pt-2 border-t border-neutral-800 flex items-center justify-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>No payment required to discuss requirements.</span>
                </div>

              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
