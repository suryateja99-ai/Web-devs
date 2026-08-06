import React, { useState } from 'react';
import { X, Send, MessageSquare, CheckCircle2, Sparkles, Phone } from 'lucide-react';
import { AGENCY_INFO, SERVICES_DATA } from '../data/agencyData';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  isOpen,
  onClose,
  initialService,
}) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [selectedService, setSelectedService] = useState(initialService || 'Business Websites');
  const [preferredContact, setPreferredContact] = useState<'WhatsApp' | 'Phone'>('WhatsApp');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    const message = 
      `Hi WEB-DEVS! Free Business Website Consultation Request:\n\n` +
      `👤 Name: ${fullName}\n` +
      `🏢 Business: ${businessName || 'N/A'}\n` +
      `📞 Phone: ${phone}\n` +
      `🛠️ Required Service: ${selectedService}\n` +
      ` Preferred Contact: ${preferredContact}`;

    if (preferredContact === 'WhatsApp') {
      const waUrl = `https://wa.me/${AGENCY_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
      window.open(waUrl, '_blank');
    } else {
      const smsUrl = `sms:${AGENCY_INFO.phoneClean}?body=${encodeURIComponent(message)}`;
      window.location.href = smsUrl;
    }
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `Hi WEB-DEVS! My name is ${fullName || 'Business Owner'}. I run ${businessName || 'a business'} and need consultation for ${selectedService}. Phone: ${phone || 'N/A'}`
    );
    window.open(`https://wa.me/${AGENCY_INFO.whatsappNumber}?text=${text}`, '_blank');
  };

  const handleSMS = () => {
    const text = encodeURIComponent(
      `Hi WEB-DEVS! My name is ${fullName || 'Business Owner'}. I run ${businessName || 'a business'} and need consultation for ${selectedService}. Phone: ${phone || 'N/A'}`
    );
    window.location.href = `sms:${AGENCY_INFO.phoneClean}?body=${text}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg p-6 shadow-2xl glass-panel relative">
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-white">Consultation Request Dispatched!</h3>
            <p className="text-xs text-slate-300">
              Your details have been sent via <strong className="text-emerald-400">{preferredContact === 'WhatsApp' ? 'WhatsApp' : 'Phone SMS'}</strong>. Our Lead Engineer in Warangal will contact you shortly.
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-3">
              <button
                onClick={handleWhatsApp}
                className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs flex items-center gap-2"
              >
                <MessageSquare className="w-4 h-4" /> Resend via WhatsApp
              </button>
              <button
                onClick={handleSMS}
                className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs flex items-center gap-2"
              >
                <Phone className="w-4 h-4" /> Resend via Phone SMS
              </button>
              <button
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl bg-slate-800 text-slate-300 font-semibold text-xs"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div>
              <span className="text-[10px] font-mono font-medium text-indigo-400 uppercase tracking-widest px-2.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 inline-flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> Free Consultation
              </span>
              <h3 className="text-xl font-bold text-white mt-2">Get Your Business Website Quote</h3>
              <p className="text-xs text-slate-400">Tell us what you need and we will create a tailored proposal in 15 minutes.</p>
            </div>

            <div>
              <label className="block text-slate-300 font-medium mb-1">Your Full Name *</label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g., Dr. Ramesh / Mr. Anil"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-medium mb-1">Phone / WhatsApp Number *</label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="83672 53903"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-medium mb-1">Business Name</label>
              <input
                type="text"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder="e.g., City Clinic / Sri Lakshmi Builders"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-medium mb-1">Required Service</label>
              <select
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-indigo-500"
              >
                {SERVICES_DATA.map((svc) => (
                  <option key={svc.id} value={svc.title}>{svc.title}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block text-slate-300 font-medium mb-1">Preferred Contact Method *</label>
              <div className="grid grid-cols-2 gap-2">
                <label className={`flex items-center space-x-2 p-2.5 rounded-xl border cursor-pointer transition-all ${
                  preferredContact === 'WhatsApp'
                    ? 'bg-emerald-500/15 border-emerald-500/50 text-emerald-400 font-bold'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                }`}>
                  <input
                    type="radio"
                    name="modalPreferredContact"
                    value="WhatsApp"
                    checked={preferredContact === 'WhatsApp'}
                    onChange={() => setPreferredContact('WhatsApp')}
                    className="accent-emerald-500 w-3.5 h-3.5"
                  />
                  <MessageSquare className="w-3.5 h-3.5 shrink-0" />
                  <span>WhatsApp</span>
                </label>

                <label className={`flex items-center space-x-2 p-2.5 rounded-xl border cursor-pointer transition-all ${
                  preferredContact === 'Phone'
                    ? 'bg-indigo-500/15 border-indigo-500/50 text-indigo-400 font-bold'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                }`}>
                  <input
                    type="radio"
                    name="modalPreferredContact"
                    value="Phone"
                    checked={preferredContact === 'Phone'}
                    onChange={() => setPreferredContact('Phone')}
                    className="accent-indigo-500 w-3.5 h-3.5"
                  />
                  <Phone className="w-3.5 h-3.5 shrink-0" />
                  <span>Phone SMS</span>
                </label>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className={`w-full py-3.5 rounded-xl font-bold text-xs shadow-lg transition-all flex items-center justify-center gap-2 ${
                  preferredContact === 'WhatsApp'
                    ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-emerald-500/20'
                    : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/30'
                }`}
              >
                {preferredContact === 'WhatsApp' ? (
                  <>
                    <MessageSquare className="w-4 h-4 fill-slate-950" />
                    <span>Submit & Send WhatsApp Message</span>
                  </>
                ) : (
                  <>
                    <Phone className="w-4 h-4" />
                    <span>Submit & Send Phone SMS</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}

      </div>
    </div>
  );
};
