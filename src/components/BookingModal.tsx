import React, { useState } from 'react';
import { ConsultationBooking } from '../types';
import { X, CheckCircle, Calendar, Phone, Mail, User, MapPin } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultDestination?: string;
}

export const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, defaultDestination = 'uk' }) => {
  const [formData, setFormData] = useState<ConsultationBooking>({
    fullName: '',
    phone: '',
    email: '',
    destination: defaultDestination,
    qualification: "Bachelor's",
    preferredOffice: 'lahore',
    preferredDate: '',
    preferredTime: '11:00 AM',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.phone.trim() || !formData.email.trim()) {
      setErrorMsg('Please fill in all required fields (Name, Phone, and Email).');
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
  };

  const bookingSummary =
    `Hello CampusKey Overseas! I just booked a free counseling session:\n\n` +
    `Name: ${formData.fullName}\n` +
    `Phone: ${formData.phone}\n` +
    `Email: ${formData.email}\n` +
    `Target: ${formData.destination.toUpperCase()}\n` +
    `Qualification: ${formData.qualification}\n` +
    `Office/Mode: ${formData.preferredOffice}\n` +
    `Preferred Slot: ${formData.preferredDate || 'Earliest available'} at ${formData.preferredTime}\n` +
    (formData.message ? `Query: ${formData.message}` : '');

  const whatsappBookingUrl = `https://wa.me/923034344451?text=${encodeURIComponent(bookingSummary)}`;
  const emailBookingUrl = `mailto:info@ckoverseas.com?subject=${encodeURIComponent(`Counseling Booking - ${formData.fullName} (${formData.destination.toUpperCase()})`)}&body=${encodeURIComponent(bookingSummary)}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div 
        className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto shadow-2xl relative"
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="sticky top-0 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)] p-5 flex items-center justify-between z-10">
          <div>
            <h3 className="text-xl font-bold text-[var(--text-primary)] flex items-center gap-2">
              <span>Book Free 1-on-1 Counseling</span>
            </h3>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">
              Zero consultation fees · In-Person (Lahore Office) or Online
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-[var(--text-muted)] hover:text-[var(--text-primary)] rounded-lg hover:bg-[var(--bg-subtle)] transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-[var(--text-emerald)] mx-auto flex items-center justify-center">
              <CheckCircle className="w-10 h-10" />
            </div>
            <h4 className="text-2xl font-bold text-[var(--text-primary)]">Counseling Session Reserved!</h4>
            <p className="text-[var(--text-secondary)] text-sm max-w-md mx-auto leading-relaxed">
              Thank you, <span className="text-[var(--text-accent)] font-semibold">{formData.fullName}</span>. Send your booking details directly via WhatsApp (<span className="text-[var(--text-primary)] font-medium">0303-4344451 / 0302-4217127</span>) or Email (<span className="text-[var(--text-primary)] font-medium">info@ckoverseas.com</span>) to fast-track your slot.
            </p>

            <div className="bg-[var(--bg-input)] border border-[var(--border-subtle)] rounded-xl p-4 text-xs text-left max-w-md mx-auto space-y-2 text-[var(--text-secondary)]">
              <div className="flex justify-between">
                <span className="text-[var(--text-muted)]">Selected Destination:</span>
                <span className="font-semibold text-[var(--text-primary)] uppercase">{formData.destination}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--text-muted)]">Mode / Location:</span>
                <span className="font-semibold text-[var(--text-accent)] capitalize">
                  {formData.preferredOffice === 'online' ? 'Online Video Call (Zoom/Meet)' : `${formData.preferredOffice} Office`}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--text-muted)]">Intended Slot:</span>
                <span className="font-semibold text-[var(--text-primary)]">{formData.preferredDate || 'Next Available Slot'} ({formData.preferredTime})</span>
              </div>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row flex-wrap gap-3 justify-center">
              <a
                href={whatsappBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm py-2.5 px-5 rounded-xl transition-colors"
              >
                <span>Fast-Track on WhatsApp</span>
                <span>→</span>
              </a>
              <a
                href={emailBookingUrl}
                className="inline-flex items-center justify-center gap-2 bg-[#E3610B] hover:bg-[#CB1D03] text-white font-semibold text-sm py-2.5 px-5 rounded-xl transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Send via Email</span>
              </a>
              <button
                onClick={() => { setSubmitted(false); onClose(); }}
                className="border border-[var(--border-subtle)] hover:bg-[var(--bg-subtle)] text-[var(--text-secondary)] font-medium text-sm py-2.5 px-5 rounded-xl transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {errorMsg && (
              <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-xl text-[var(--text-danger)] text-xs">
                {errorMsg}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                  Full Name <span className="text-[var(--text-orange)]">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Bilal Ahmed"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full bg-[var(--bg-input)] border border-[var(--border-subtle)] rounded-xl pl-10 pr-3 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[#E3610B] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                  WhatsApp / Phone <span className="text-[var(--text-orange)]">*</span>
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-3" />
                  <input
                    type="tel"
                    required
                    placeholder="+92 303 4344451"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-[var(--bg-input)] border border-[var(--border-subtle)] rounded-xl pl-10 pr-3 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[#E3610B] transition-colors"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                Email Address <span className="text-[var(--text-orange)]">*</span>
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-3" />
                <input
                  type="email"
                  required
                  placeholder="student@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-[var(--bg-input)] border border-[var(--border-subtle)] rounded-xl pl-10 pr-3 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[#E3610B] transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                  Preferred Destination
                </label>
                <select
                  value={formData.destination}
                  onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                  className="w-full bg-[var(--bg-input)] border border-[var(--border-subtle)] rounded-xl px-3 py-2.5 text-sm text-[var(--text-primary)] focus:outline-none focus:border-[#E3610B]"
                >
                  <option value="uk">🇬🇧 United Kingdom (UK)</option>
                  <option value="usa">🇺🇸 United States (USA)</option>
                  <option value="australia">🇦🇺 Australia</option>
                  <option value="europe">🇪🇺 Europe (Germany, Ireland, etc.)</option>
                  <option value="undecided">🤔 Undecided / Need Guidance</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                  Current Qualification
                </label>
                <select
                  value={formData.qualification}
                  onChange={(e) => setFormData({ ...formData, qualification: e.target.value })}
                  className="w-full bg-[var(--bg-input)] border border-[var(--border-subtle)] rounded-xl px-3 py-2.5 text-sm text-[var(--text-primary)] focus:outline-none focus:border-[#E3610B]"
                >
                  <option value="Matric / O-Levels">Matric / O-Levels</option>
                  <option value="FSc / A-Levels">FSc / A-Levels</option>
                  <option value="Bachelor's">Bachelor's Degree</option>
                  <option value="Master's">Master's / MS</option>
                </select>
              </div>
            </div>

            {/* Office Choice */}
            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                Consultation Mode & Office
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, preferredOffice: 'lahore' })}
                  className={`p-2.5 rounded-xl border text-left text-xs font-medium transition-all ${
                    formData.preferredOffice === 'lahore'
                      ? 'border-[#E3610B] bg-[#E3610B]/10 text-[var(--text-primary)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-input)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <div className="font-semibold text-[var(--text-primary)]">Lahore Office</div>
                  <div className="text-[10px] text-[var(--text-muted)] truncate">Gulberg 2, Lahore</div>
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, preferredOffice: 'online' })}
                  className={`p-2.5 rounded-xl border text-left text-xs font-medium transition-all ${
                    formData.preferredOffice === 'online'
                      ? 'border-[#E3610B] bg-[#E3610B]/10 text-[var(--text-primary)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-input)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <div className="font-semibold text-[var(--text-primary)]">Online Video</div>
                  <div className="text-[10px] text-[var(--text-muted)] truncate">Zoom / Meet</div>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                  Preferred Date
                </label>
                <input
                  type="date"
                  value={formData.preferredDate}
                  onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                  className="w-full bg-[var(--bg-input)] border border-[var(--border-subtle)] rounded-xl px-3 py-2.5 text-sm text-[var(--text-primary)] focus:outline-none focus:border-[#E3610B]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                  Preferred Time Slot
                </label>
                <select
                  value={formData.preferredTime}
                  onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                  className="w-full bg-[var(--bg-input)] border border-[var(--border-subtle)] rounded-xl px-3 py-2.5 text-sm text-[var(--text-primary)] focus:outline-none focus:border-[#E3610B]"
                >
                  <option value="11:00 AM">11:00 AM (Morning)</option>
                  <option value="01:00 PM">01:00 PM (Noon)</option>
                  <option value="03:30 PM">03:30 PM (Afternoon)</option>
                  <option value="05:00 PM">05:00 PM (Evening)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                Questions or Specific Course (Optional)
              </label>
              <textarea
                rows={2}
                placeholder="e.g. Looking for IELTS waiver in UK, or German blocked account info..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-[var(--bg-input)] border border-[var(--border-subtle)] rounded-xl px-3 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[#E3610B] resize-none"
              ></textarea>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full cta-gradient text-white font-bold py-3 rounded-xl shadow-lg text-sm transition-all"
              >
                Confirm Free Counseling Session
              </button>
              <p className="text-[11px] text-center text-[var(--text-muted)] mt-2">
                Direct Line: 0303-4344451 · 0302-4217127 · info@ckoverseas.com
              </p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
