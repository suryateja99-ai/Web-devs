import React, { useState } from 'react';
import { Phone, MessageSquare, Mail, MapPin, Clock, Send, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';
import { AGENCY_INFO, INDUSTRIES_DATA, SERVICES_DATA } from '../data/agencyData';
import { InquiryFormData } from '../types';

interface ContactSectionProps {
  initialService?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ initialService }) => {
  const [formData, setFormData] = useState<InquiryFormData>({
    fullName: '',
    businessName: '',
    phone: '',
    email: '',
    industry: 'hospitals',
    serviceNeeded: initialService || 'Business Websites',
    estimatedBudget: 'Under ₹15,000',
    projectDetails: '',
    preferredContact: 'WhatsApp',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    const message = 
      `Hi WEB-DEVS! Free Business Website Consultation Request:\n\n` +
      `👤 Name: ${formData.fullName}\n` +
      `🏢 Business: ${formData.businessName}\n` +
      `📞 Phone: ${formData.phone}\n` +
      `📧 Email: ${formData.email || 'N/A'}\n` +
      `🏷️ Industry: ${formData.industry}\n` +
      `🛠️ Service Needed: ${formData.serviceNeeded}\n` +
      ` Preferred Contact: ${formData.preferredContact}\n` +
      `📝 Details: ${formData.projectDetails || 'Interested in business website consultation'}`;

    if (formData.preferredContact === 'WhatsApp') {
      const waUrl = `https://wa.me/${AGENCY_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
      window.open(waUrl, '_blank');
    } else {
      const smsUrl = `sms:${AGENCY_INFO.phoneClean}?body=${encodeURIComponent(message)}`;
      window.location.href = smsUrl;
    }
  };

  const handleWhatsAppDirect = () => {
    const text = encodeURIComponent(
      `Hi WEB-DEVS! My name is ${formData.fullName || 'a business owner'}. I run ${formData.businessName || 'a business'} in Telangana and need a ${formData.serviceNeeded}.\n\n` +
      `Phone: ${formData.phone || 'N/A'}\n` +
      `Details: ${formData.projectDetails || 'Interested in a website consultation'}`
    );
    window.open(`https://wa.me/${AGENCY_INFO.whatsappNumber}?text=${text}`, '_blank');
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-mono font-medium text-emerald-400 uppercase tracking-widest px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 inline-flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" /> 24/7 Fast Consultation
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mt-3">
            Let's Build Your Business Website
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-3">
            Get in touch with Warangal's trusted web engineering team. We respond within 15 minutes.
          </p>
        </div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Location & Direct Actions */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Business Info Card */}
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 glass-card space-y-5">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">{AGENCY_INFO.name}</h3>
                  <p className="text-xs text-amber-400 font-medium">{AGENCY_INFO.tagline}</p>
                </div>
              </div>

              {/* Rating Pill */}
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-xs text-amber-300 w-fit">
                <span className="font-bold">5.0 ★</span>
                <span>•</span>
                <span>2 Google reviews</span>
              </div>

              <div className="space-y-3 text-xs text-slate-300 pt-2 border-t border-slate-800">
                <div className="flex items-start space-x-3">
                  <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{AGENCY_INFO.fullAddress}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Clock className="w-4 h-4 text-indigo-400 shrink-0" />
                  <span>Hours: <strong className="text-white">{AGENCY_INFO.hours}</strong></span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>Phone: <strong className="text-white">{AGENCY_INFO.phone}</strong></span>
                </div>
                <div className="flex items-center space-x-3">
                  <MessageSquare className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>WhatsApp: <strong className="text-white">{AGENCY_INFO.whatsappDisplay}</strong></span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>Email: <strong className="text-white">{AGENCY_INFO.email}</strong></span>
                </div>
              </div>

              {/* Quick Action Buttons */}
              <div className="grid grid-cols-2 gap-3 pt-3">
                <a
                  href={`tel:${AGENCY_INFO.phoneClean}`}
                  className="py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center justify-center gap-2 border border-slate-700 transition-all"
                >
                  <Phone className="w-4 h-4 text-emerald-400" />
                  <span>Call Direct</span>
                </a>
                <button
                  onClick={handleWhatsAppDirect}
                  className="py-3 px-4 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 text-xs font-semibold flex items-center justify-center gap-2 border border-emerald-500/30 transition-all"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>WhatsApp</span>
                </button>
              </div>
            </div>

            {/* Google Maps Integration Card */}
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 glass-card">
              <div className="flex items-center justify-between mb-3 text-xs">
                <span className="font-bold text-white flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-rose-400" /> Warangal Google Location
                </span>
                <span className="text-[10px] font-mono text-emerald-400">5.0 ★ Google Verified</span>
              </div>
              
              {/* Interactive Visual Map Box */}
              <div className="relative h-48 rounded-xl overflow-hidden bg-slate-950 border border-slate-800 flex items-center justify-center p-4 text-center">
                <div className="absolute inset-0 bg-gradient-to-tr from-slate-950 via-slate-900 to-indigo-950/40" />
                <div className="relative z-10 space-y-2">
                  <div className="w-10 h-10 rounded-full bg-rose-500/20 border border-rose-500/40 text-rose-400 flex items-center justify-center mx-auto shadow-lg animate-bounce">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <h4 className="text-xs font-bold text-white">{AGENCY_INFO.name}</h4>
                  <p className="text-[11px] text-amber-300 font-medium">Website designer in Warangal, Telangana</p>
                  <p className="text-[11px] text-slate-300 max-w-xs mx-auto leading-tight">{AGENCY_INFO.fullAddress}</p>
                  <a
                    href={AGENCY_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-indigo-600/30 hover:bg-indigo-600/50 text-indigo-300 border border-indigo-500/40 transition-all mt-1"
                  >
                    Directions +4 on Google Maps →
                  </a>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Lead Consultation Form */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-slate-900 border border-slate-800 glass-card">
            
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto shadow-xl">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-white">Consultation Request Dispatched!</h3>
                <p className="text-xs text-slate-300 max-w-md mx-auto leading-relaxed">
                  Thank you, <strong className="text-white">{formData.fullName}</strong>. Your website consultation details have been sent via <strong className="text-emerald-400">{formData.preferredContact === 'WhatsApp' ? 'WhatsApp' : 'Phone SMS'}</strong>. Our Lead Engineer in Warangal will get back to you within 15 minutes.
                </p>
                <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    onClick={handleWhatsAppDirect}
                    className="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs shadow-lg flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4" /> Send via WhatsApp Again
                  </button>
                  <button
                    onClick={() => {
                      const message = `Hi WEB-DEVS! Free Business Website Consultation Request:\n\nName: ${formData.fullName}\nBusiness: ${formData.businessName}\nPhone: ${formData.phone}\nService: ${formData.serviceNeeded}`;
                      window.location.href = `sms:${AGENCY_INFO.phoneClean}?body=${encodeURIComponent(message)}`;
                    }}
                    className="w-full sm:w-auto px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-lg flex items-center justify-center gap-2"
                  >
                    <Phone className="w-4 h-4" /> Send via Phone SMS
                  </button>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="w-full sm:w-auto px-4 py-3 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold"
                  >
                    Edit Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-indigo-400" /> Get Free Business Website Consultation
                  </h3>
                  <span className="text-[10px] font-mono text-slate-400">No Spam • 100% Free</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-300 font-medium mb-1">Your Full Name *</label>
                    <input
                      type="text"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="e.g., Dr. Rajesh Kumar / Mr. Suresh"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-300 font-medium mb-1">Business / Enterprise Name *</label>
                    <input
                      type="text"
                      name="businessName"
                      required
                      value={formData.businessName}
                      onChange={handleChange}
                      placeholder="e.g., CarePlus Hospital / Apex Academy"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-300 font-medium mb-1">Phone / WhatsApp Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="83672 53903"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-300 font-medium mb-1">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="business@gmail.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-300 font-medium mb-1">Industry Type</label>
                    <select
                      name="industry"
                      value={formData.industry}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-indigo-500"
                    >
                      {INDUSTRIES_DATA.map((ind) => (
                        <option key={ind.id} value={ind.id}>{ind.name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-300 font-medium mb-1">Service Required</label>
                    <select
                      name="serviceNeeded"
                      value={formData.serviceNeeded}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-indigo-500"
                    >
                      {SERVICES_DATA.map((svc) => (
                        <option key={svc.id} value={svc.title}>{svc.title}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-slate-300 font-medium mb-1">Project Details / Goals</label>
                  <textarea
                    name="projectDetails"
                    rows={3}
                    value={formData.projectDetails}
                    onChange={handleChange}
                    placeholder="Tell us a few words about your website goals (e.g. need online appointment booking, google map setup, redesign old site)..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div className="space-y-2 pt-2">
                  <label className="block text-slate-300 font-medium mb-1">Select Delivery Method *</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <label className={`flex items-center space-x-3 p-3 rounded-xl border cursor-pointer transition-all ${
                      formData.preferredContact === 'WhatsApp'
                        ? 'bg-emerald-500/15 border-emerald-500/50 text-white font-bold ring-1 ring-emerald-500/30'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}>
                      <input
                        type="radio"
                        name="preferredContact"
                        value="WhatsApp"
                        checked={formData.preferredContact === 'WhatsApp'}
                        onChange={handleChange}
                        className="accent-emerald-500 w-4 h-4"
                      />
                      <MessageSquare className="w-4 h-4 text-emerald-400 shrink-0" />
                      <div className="text-left">
                        <p className="text-xs font-bold text-emerald-400">Send via WhatsApp</p>
                        <p className="text-[10px] text-slate-400 font-normal">Opens instant chat with quote</p>
                      </div>
                    </label>

                    <label className={`flex items-center space-x-3 p-3 rounded-xl border cursor-pointer transition-all ${
                      formData.preferredContact === 'Phone' || formData.preferredContact === 'Call'
                        ? 'bg-indigo-500/15 border-indigo-500/50 text-white font-bold ring-1 ring-indigo-500/30'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}>
                      <input
                        type="radio"
                        name="preferredContact"
                        value="Phone"
                        checked={formData.preferredContact === 'Phone' || formData.preferredContact === 'Call'}
                        onChange={handleChange}
                        className="accent-indigo-500 w-4 h-4"
                      />
                      <Phone className="w-4 h-4 text-indigo-400 shrink-0" />
                      <div className="text-left">
                        <p className="text-xs font-bold text-indigo-400">Send via Phone SMS</p>
                        <p className="text-[10px] text-slate-400 font-normal">Opens phone SMS app with quote</p>
                      </div>
                    </label>
                  </div>
                </div>

                <div className="pt-3">
                  <button
                    type="submit"
                    className={`w-full py-3.5 px-6 rounded-xl font-extrabold text-xs shadow-xl transition-all flex items-center justify-center gap-2.5 transform active:scale-98 ${
                      formData.preferredContact === 'WhatsApp'
                        ? 'bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-neutral-950 shadow-emerald-500/20'
                        : 'bg-gradient-to-r from-indigo-500 to-blue-500 hover:from-indigo-400 hover:to-blue-400 text-white shadow-indigo-500/20'
                    }`}
                  >
                    {formData.preferredContact === 'WhatsApp' ? (
                      <>
                        <MessageSquare className="w-4 h-4 fill-neutral-950" />
                        <span>Submit & Dispatch to WhatsApp</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Submit & Dispatch via Phone SMS</span>
                      </>
                    )}
                  </button>
                </div>

              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
