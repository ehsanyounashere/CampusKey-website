import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';

export const FloatingWhatsApp: React.FC = () => {
  const [tooltipDismissed, setTooltipDismissed] = useState(false);

  const whatsappUrl = "https://wa.me/923024217127?text=Hello%20CampusKey%20Overseas!%20I%20would%20like%20to%20get%20free%20counseling%20for%20studying%20abroad.";

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-end flex-col gap-2 pointer-events-auto">
      {/* Friendly Chat Tooltip Bubble */}
      {!tooltipDismissed && (
        <div className="bg-[var(--bg-surface)] text-[var(--text-primary)] p-3.5 rounded-2xl shadow-2xl border border-[var(--border-subtle)] max-w-xs text-xs relative animate-fade-in mb-1">
          <button 
            onClick={() => setTooltipDismissed(true)} 
            className="absolute top-2 right-2 text-[var(--text-muted)] hover:text-[var(--text-primary)] p-1"
            aria-label="Close tooltip"
          >
            <X className="w-3.5 h-3.5" />
          </button>
          <div className="flex items-center gap-2 mb-1.5 font-semibold text-[var(--text-accent)]">
            <span className="w-2 h-2 rounded-full bg-[var(--text-accent)] inline-block"></span>
            <span>Senior Counselor Online</span>
          </div>
          <p className="text-[var(--text-secondary)] leading-relaxed pr-3">
            Have questions about 2026/2027 intakes, bank statements, or scholarships? Chat with us instantly on WhatsApp!
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-2 font-bold text-white bg-emerald-600 hover:bg-emerald-500 px-3 py-1.5 rounded-lg text-[11px] transition-colors"
          >
            Start WhatsApp Chat →
          </a>
        </div>
      )}

      {/* Floating Action Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with CampusKey Overseas"
        className="w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white flex items-center justify-center shadow-xl hover:scale-105 transition-all focus:outline-none focus:ring-4 focus:ring-emerald-500/40 relative group"
      >
        <MessageCircle className="w-7 h-7 text-white fill-white" />
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-amber-500 text-[9px] font-bold text-white items-center justify-center">1</span>
        </span>
      </a>
    </div>
  );
};
