import React from 'react';
import { TabType, DestinationId } from '../types';
import { Phone, Mail, Clock, MapPin, ShieldCheck } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onSelectTab: (tab: TabType, destination?: DestinationId) => void;
  onOpenBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectTab, onOpenBooking }) => {
  return (
    <footer className="bg-[#100229] border-t border-[#FFF6E8]/10 text-[#FFF6E8]/70 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Brand & Overview */}
          <div className="lg:col-span-2 space-y-4">
            <div className="inline-block">
              <BrandLogo variant="cream" className="w-[144px] h-[66px] rounded-xl shadow-md border border-[#FFF6E8]/20" />
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Pakistan’s premier study abroad consultancy. Guiding undergraduate and postgraduate students to world-ranked universities across the UK, USA, Australia, and Europe with unmatched 98.4% visa accuracy.
            </p>
            <div className="pt-2 flex flex-wrap gap-2 text-xs text-slate-300">
              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 rounded-lg border border-white/10">
                <ShieldCheck className="w-3.5 h-3.5 text-[#F89D12]" />
                <span>British Council Trained</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 rounded-lg border border-white/10">
                <ShieldCheck className="w-3.5 h-3.5 text-[#F89D12]" />
                <span>ICEF Agency Qualified</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => onSelectTab('home')} className="hover:text-[#F89D12] transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('about')} className="hover:text-[#F89D12] transition-colors">
                  About Us & Story
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('destinations')} className="hover:text-[#F89D12] transition-colors">
                  Destinations & Intakes
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('contact')} className="hover:text-[#F89D12] transition-colors">
                  Contact & Locations
                </button>
              </li>
              <li>
                <button onClick={onOpenBooking} className="text-[#F89D12] hover:text-[#FFF6E8] font-medium transition-colors">
                  Book Free Counseling →
                </button>
              </li>
            </ul>
          </div>

          {/* Study Destinations */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Destinations</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => onSelectTab('destinations', 'uk')} className="hover:text-[#F89D12] transition-colors flex items-center gap-2">
                  <span>🇬🇧</span> United Kingdom (UK)
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('destinations', 'usa')} className="hover:text-[#F89D12] transition-colors flex items-center gap-2">
                  <span>🇺🇸</span> United States (USA)
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('destinations', 'australia')} className="hover:text-[#F89D12] transition-colors flex items-center gap-2">
                  <span>🇦🇺</span> Australia
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('destinations', 'europe')} className="hover:text-[#F89D12] transition-colors flex items-center gap-2">
                  <span>🇪🇺</span> Germany & Europe
                </button>
              </li>
            </ul>
          </div>

          {/* Office Contact Info */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Our Offices</h4>
            <div className="space-y-3 text-xs leading-relaxed">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#E3610B] shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-[#FFF6E8]">Lahore Head Office:</span>
                  <p className="text-[#FFF6E8]/65">
                    Office No. 114/248, Near Sher Pao Bridge, Ghous-ul-Azam Colony, Gulberg 2, Lahore
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2 pt-1">
                <Phone className="w-3.5 h-3.5 text-[#F89D12] shrink-0 mt-0.5" />
                <div className="flex flex-col gap-1">
                  <a href="tel:+923034344451" className="text-[#FFF6E8] hover:text-[#F89D12] font-medium">
                    +92 303 4344451
                  </a>
                  <a href="tel:+923024217127" className="text-[#FFF6E8] hover:text-[#F89D12] font-medium">
                    +92 302 4217127
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Mail className="w-3.5 h-3.5 text-[#F89D12] shrink-0 mt-0.5" />
                <div className="flex flex-col gap-1">
                  <a href="mailto:info@ckoverseas.com" className="text-[#FFF6E8]/90 hover:text-white font-medium">
                    info@ckoverseas.com
                  </a>
                  <a href="mailto:azib@ckoverseas.com" className="text-[#FFF6E8]/75 hover:text-white">
                    azib@ckoverseas.com
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[#FFF6E8]/50 shrink-0" />
                <span>Mon – Sat: 10:00 AM – 6:30 PM</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-[#FFF6E8]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FFF6E8]/50">
          <div>
            © {new Date().getFullYear()} CampusKey Overseas. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <span>Official Representative for 250+ International Universities</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#FFF6E8]/75">Lahore, Pakistan</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
