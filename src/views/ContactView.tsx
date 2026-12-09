import React, { useState } from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  MessageCircle, 
  CheckCircle2, 
  Send, 
  Calendar,
  Building,
  HelpCircle,
  ChevronDown
} from 'lucide-react';

export const ContactView: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    destination: 'United Kingdom',
    officeBranch: 'Lahore (Gulberg 2)',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.phone.trim() || !formData.email.trim()) {
      setErrorMessage('Please fill in all mandatory fields marked with an asterisk (*).');
      return;
    }
    setErrorMessage('');
    setSubmitted(true);
  };

  const inquiryBody =
    `Hello CampusKey Overseas! I have submitted a counseling inquiry:\n\n` +
    `Name: ${formData.fullName}\n` +
    `Phone: ${formData.phone}\n` +
    `Email: ${formData.email}\n` +
    `Preferred Destination: ${formData.destination}\n` +
    `Preferred Office: ${formData.officeBranch}\n` +
    (formData.message ? `Query: ${formData.message}` : '');

  const whatsappInquiryUrl = `https://wa.me/923034344451?text=${encodeURIComponent(inquiryBody)}`;
  const emailInquiryUrl = `mailto:info@ckoverseas.com?subject=${encodeURIComponent(`New Counseling Inquiry - ${formData.fullName} (${formData.destination})`)}&body=${encodeURIComponent(inquiryBody)}`;

  const faqs = [
    {
      q: 'Can I apply to UK universities without IELTS from Pakistan?',
      a: 'Yes! Many UK universities accept English Medium of Instruction (MOI) letters from recognized Pakistani universities if you scored 70%+ in Intermediate/FSc English, or offer their own internal password English tests with £0 fee.'
    },
    {
      q: 'What is the minimum bank statement required for a UK student visa?',
      a: 'You must show remaining 1st-year tuition fee plus living costs (£9,207 for outside London or £12,006 for London) held continuously in your or your parent\'s bank account for at least 28 consecutive days before visa submission.'
    },
    {
      q: 'How does the German Blocked Account (Sperrkonto) work?',
      a: 'To obtain a German Student Visa, international students must deposit the statutory maintenance amount (currently €11,904 for 1 year) into a recognized blocked account provider such as Expatrio or Fintiba. Upon arrival in Germany, €992 is disbursed monthly into your checking account.'
    },
    {
      q: 'Can I bring my spouse/family with me while studying?',
      a: 'In Australia and the USA, Master’s and PhD students can bring spouses on dependent visas. For the UK, students on postgraduate research degrees (PhD/Doctoral or government-sponsored programs) are eligible to bring dependents.'
    },
    {
      q: 'Are consultations at CampusKey Overseas really 100% free?',
      a: 'Yes, absolutely. Our initial profile evaluation, university shortlisting, and admission guidance are 100% free of charge. We are officially funded by our partner universities to represent them in Pakistan.'
    }
  ];

  return (
    <div className="space-y-20 pb-20">
      
      {/* 1. Header Banner */}
      <section className="pt-8 text-center max-w-4xl mx-auto px-4 sm:px-6">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-accent)] mb-3">
          <span>Get in Touch With Our Admissions Team</span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[var(--text-primary)] tracking-tight text-balance">
          Start Your <span className="brand-gradient-text">Global Journey</span> Today
        </h1>
        <p className="text-base sm:text-lg text-[var(--text-secondary)] mt-3 max-w-2xl mx-auto leading-relaxed">
          Visit our office, give us a call, or leave a message for a free 1-on-1 counseling session.
        </p>
      </section>

      {/* 2. Main Contact Form & Office Cards Split */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Form */}
          <div className="lg:col-span-7 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-3xl p-6 sm:p-10 shadow-2xl relative">
            <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-2">Book Your Free Counseling Session</h3>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] mb-6">
              Our expert counselors in Lahore will review your academics and design a tailored roadmap.
            </p>

            {submitted ? (
              <div className="p-8 text-center space-y-4 bg-[var(--bg-input)] rounded-2xl border border-emerald-500/30">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-[var(--text-emerald)] mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h4 className="text-xl font-bold text-[var(--text-primary)]">Inquiry Received Successfully!</h4>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-md mx-auto">
                  Thank you, <span className="text-[var(--text-accent)] font-semibold">{formData.fullName}</span>. Send your inquiry directly to our advisor via WhatsApp (<span className="text-[var(--text-primary)] font-medium">0303-4344451 / 0302-4217127</span>) or Email (<span className="text-[var(--text-primary)] font-medium">info@ckoverseas.com</span>) for an instant response.
                </p>
                <div className="pt-2 flex flex-col sm:flex-row flex-wrap gap-3 justify-center">
                  <a
                    href={whatsappInquiryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-xs sm:text-sm py-2.5 px-5 rounded-xl transition-colors shadow-lg"
                  >
                    <MessageCircle className="w-4 h-4 fill-white" />
                    <span>Send via WhatsApp</span>
                  </a>
                  <a
                    href={emailInquiryUrl}
                    className="inline-flex items-center justify-center gap-2 bg-[#E3610B] hover:bg-[#CB1D03] text-white font-bold text-xs sm:text-sm py-2.5 px-5 rounded-xl transition-colors shadow-lg"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Send via Email</span>
                  </a>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        fullName: '',
                        phone: '',
                        email: '',
                        destination: 'United Kingdom',
                        officeBranch: 'Lahore (Gulberg 2)',
                        message: ''
                      });
                    }}
                    className="border border-[var(--border-subtle)] hover:bg-[var(--bg-subtle)] text-[var(--text-secondary)] font-medium text-xs sm:text-sm py-2.5 px-6 rounded-xl transition-colors"
                  >
                    Submit Another Query
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {errorMessage && (
                  <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-xl text-[var(--text-danger)] text-xs">
                    {errorMessage}
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                    1. Full Name <span className="text-[var(--text-orange)]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Usman Malik"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full bg-[var(--bg-input)] border border-[var(--border-subtle)] rounded-xl px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[#E3610B] transition-colors"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                      2. Phone / WhatsApp Number <span className="text-[var(--text-orange)]">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+92 303 4344451"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-[var(--bg-input)] border border-[var(--border-subtle)] rounded-xl px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[#E3610B] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                      3. Email Address <span className="text-[var(--text-orange)]">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="student@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[var(--bg-input)] border border-[var(--border-subtle)] rounded-xl px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[#E3610B] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                      4. Preferred Destination <span className="text-[var(--text-orange)]">*</span>
                    </label>
                    <select
                      value={formData.destination}
                      onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                      className="w-full bg-[var(--bg-input)] border border-[var(--border-subtle)] rounded-xl px-4 py-2.5 text-sm text-[var(--text-primary)] focus:outline-none focus:border-[#E3610B]"
                    >
                      <option value="United Kingdom">🇬🇧 United Kingdom (UK)</option>
                      <option value="United States">🇺🇸 United States (USA)</option>
                      <option value="Australia">🇦🇺 Australia</option>
                      <option value="Europe / Germany">🇪🇺 Germany & Europe</option>
                      <option value="Undecided">🤔 Undecided / Need Counseling</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                      Preferred Office Branch
                    </label>
                    <select
                      value={formData.officeBranch}
                      onChange={(e) => setFormData({ ...formData, officeBranch: e.target.value })}
                      className="w-full bg-[var(--bg-input)] border border-[var(--border-subtle)] rounded-xl px-4 py-2.5 text-sm text-[var(--text-primary)] focus:outline-none focus:border-[#E3610B]"
                    >
                      <option value="Lahore (Gulberg 2)">Lahore (Ghous-ul-Azam Colony, Gulberg 2)</option>
                      <option value="Online (Zoom / Meet)">Online Counseling (Zoom / Google Meet)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                    5. Message / Specific Query
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Tell us about your current grades, budget, or preferred course..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-[var(--bg-input)] border border-[var(--border-subtle)] rounded-xl px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[#E3610B] resize-none"
                  ></textarea>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full cta-gradient text-white font-bold py-3.5 rounded-xl shadow-lg text-sm flex items-center justify-center gap-2"
                  >
                    <span>Submit Free Counseling Request</span>
                    <Send className="w-4 h-4" />
                  </button>
                  <p className="text-[11px] text-center text-[var(--text-muted)] mt-2">
                    🔒 Direct Counseling: 0303-4344451 · 0302-4217127 · info@ckoverseas.com
                  </p>
                </div>
              </form>
            )}
          </div>

          {/* Right Column: Office Details */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Lahore Office */}
            <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl p-6 space-y-3 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[var(--text-accent)] uppercase tracking-wider">
                  Headquarters
                </span>
                <span className="text-xs text-[var(--text-emerald)] font-semibold bg-emerald-500/10 px-2 py-0.5 rounded">
                  Open Mon - Sat
                </span>
              </div>
              <h4 className="text-lg font-bold text-[var(--text-primary)] flex items-center gap-2">
                <Building className="w-5 h-5 text-[var(--text-orange)]" />
                <span>Lahore Office</span>
              </h4>
              <div className="space-y-2.5 text-xs text-[var(--text-secondary)]">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[var(--text-muted)] shrink-0 mt-0.5" />
                  <span>Office No. 114/248, Near Sher Pao Bridge, Ghous-ul-Azam Colony, Gulberg 2, Lahore, Punjab, Pakistan</span>
                </div>
                <div className="flex items-start gap-2">
                  <Phone className="w-4 h-4 text-[var(--text-muted)] shrink-0 mt-0.5" />
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <a href="tel:+923034344451" className="hover:text-[var(--text-accent)] transition-colors font-semibold text-[var(--text-primary)]">
                      0303-4344451
                    </a>
                    <span className="text-[var(--text-muted)]">·</span>
                    <a href="tel:+923024217127" className="hover:text-[var(--text-accent)] transition-colors font-semibold text-[var(--text-primary)]">
                      0302-4217127
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* General Inquiries Card */}
            <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl p-6 space-y-3 text-xs text-[var(--text-secondary)] shadow-sm">
              <h4 className="font-bold text-sm text-[var(--text-primary)]">Direct Communication</h4>
              <div className="flex items-start gap-2">
                <Mail className="w-4 h-4 text-[var(--text-accent)] shrink-0 mt-0.5" />
                <div className="flex flex-col gap-1">
                  <a href="mailto:info@ckoverseas.com" className="hover:text-[var(--text-primary)] text-[var(--text-primary)] font-semibold">
                    info@ckoverseas.com
                  </a>
                  <a href="mailto:azib@ckoverseas.com" className="hover:text-[var(--text-primary)] text-[var(--text-secondary)] font-medium">
                    azib@ckoverseas.com
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[var(--text-accent)] shrink-0" />
                <span>Hours: Monday to Saturday, 10:00 AM – 6:30 PM (PKT)</span>
              </div>
              <div className="pt-2 flex flex-col gap-2">
                <a
                  href="https://wa.me/923034344451?text=Hello%20CampusKey!%20I%20want%20to%20visit%20your%20office%20for%20a%20consultation."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white font-semibold py-2.5 rounded-xl transition-colors"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>WhatsApp Line 1 (0303-4344451)</span>
                </a>
                <a
                  href="https://wa.me/923024217127?text=Hello%20CampusKey!%20I%20want%20to%20visit%20your%20office%20for%20a%20consultation."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 border border-[#25D366]/40 hover:bg-[#25D366]/10 text-[var(--text-emerald)] font-semibold py-2.5 rounded-xl transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Line 2 (0302-4217127)</span>
                </a>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 3. Frequently Asked Questions for Pakistani Students */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--text-accent)] uppercase tracking-wider mb-1">
            <HelpCircle className="w-4 h-4" />
            <span>Got Questions?</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)]">
            Frequently Asked Questions by Students
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl overflow-hidden transition-all shadow-sm"
            >
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 text-[var(--text-primary)] hover:text-[var(--text-accent)] font-semibold text-sm transition-colors"
              >
                <span>{faq.q}</span>
                <ChevronDown className={`w-4 h-4 shrink-0 transition-transform ${openFaq === idx ? 'rotate-180 text-[var(--text-accent)]' : 'text-[var(--text-muted)]'}`} />
              </button>
              {openFaq === idx && (
                <div className="px-4 sm:px-5 pb-5 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed border-t border-[var(--border-subtle)] pt-3 animate-fade-in">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
