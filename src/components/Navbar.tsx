import React, { useState } from 'react';
import { TabType, DestinationId } from '../types';
import { ThemeMode } from '../App';
import { Phone, ChevronDown, Menu, X, MessageSquare, Sun, Moon } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  currentTab: TabType;
  onSelectTab: (tab: TabType, destination?: DestinationId) => void;
  onOpenBooking: () => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  onSelectTab,
  onOpenBooking,
  theme,
  onToggleTheme,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [destinationsDropdownOpen, setDestinationsDropdownOpen] = useState(false);

  const handleDestinationSelect = (destId: DestinationId) => {
    setDestinationsDropdownOpen(false);
    setMobileMenuOpen(false);
    onSelectTab('destinations', destId);
  };

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-[var(--bg-topbar)] border-b border-[#FFF6E8]/10 text-xs py-2 px-4 transition-colors">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-[var(--text-topbar)]">
          <div className="flex items-center gap-2 font-medium">
            <span className="text-[#F89D12]">🎓</span>
            <span>Admissions Open for 2026/2027 Intakes! Top Universities in UK, USA, AU & Europe</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-xs font-semibold">
            <a
              href="tel:+923034344451"
              className="flex items-center gap-1.5 text-[#FFF6E8]/90 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#F89D12]" />
              <span>0303 4344451</span>
            </a>
            <span className="text-[#FFF6E8]/30">|</span>
            <a
              href="tel:+923024217127"
              className="flex items-center gap-1.5 text-[#FFF6E8]/90 hover:text-white transition-colors"
            >
              <span>0302 4217127</span>
            </a>
            <span className="text-[#FFF6E8]/30 hidden sm:inline">|</span>
            <a
              href="https://wa.me/923034344451?text=Hello%20CampusKey%20Overseas!%20I%20want%20to%20inquire%20about%20admissions."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-[#F89D12] hover:text-[#FFF6E8] transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Top Bar: Brand - Nav Links - Theme Shifter & Primary Action */}
      <header className="sticky top-0 z-40 bg-[var(--bg-header)] backdrop-blur-md border-b border-[var(--border-subtle)] transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-6 lg:gap-8">
          {/* Zone 1: Official CampusKey Overseas Brand Logo */}
          <button
            onClick={() => {
              onSelectTab('home');
              setMobileMenuOpen(false);
            }}
            className="flex items-center text-left focus:outline-none group whitespace-nowrap shrink-0"
            aria-label="CampusKey Overseas Home"
          >
            <BrandLogo
              variant={theme === 'light' ? 'cream' : 'purple'}
              className={`w-[126px] h-[56px] rounded-xl transition-transform group-hover:scale-[1.02] ${
                theme === 'light'
                  ? 'border border-[#190241]/10'
                  : 'shadow-md border border-[#FFF6E8]/15'
              }`}
            />
          </button>

          {/* Zone 2: Single-line Clean Nav Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[var(--text-secondary)]">
            <button
              onClick={() => onSelectTab('home')}
              className={`hover:text-[var(--text-primary)] transition-colors whitespace-nowrap py-1 border-b-2 ${
                currentTab === 'home'
                  ? 'border-[#E3610B] text-[var(--text-primary)] font-semibold'
                  : 'border-transparent text-[var(--text-secondary)]'
              }`}
            >
              Home
            </button>

            {/* Destinations with quick preview dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setDestinationsDropdownOpen(true)}
              onMouseLeave={() => setDestinationsDropdownOpen(false)}
            >
              <button
                onClick={() => onSelectTab('destinations')}
                className={`flex items-center gap-1.5 hover:text-[var(--text-primary)] transition-colors whitespace-nowrap py-1 border-b-2 ${
                  currentTab === 'destinations'
                    ? 'border-[#E3610B] text-[var(--text-primary)] font-semibold'
                    : 'border-transparent text-[var(--text-secondary)]'
                }`}
              >
                <span>Destinations</span>
                <ChevronDown className="w-4 h-4 opacity-75" />
              </button>

              {destinationsDropdownOpen && (
                <div className="absolute top-full -left-4 w-64 pt-2 z-50">
                  <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl shadow-2xl p-2 flex flex-col gap-1">
                    <button
                      onClick={() => handleDestinationSelect('uk')}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-left hover:bg-[var(--bg-subtle)] transition-colors group"
                    >
                      <span className="text-xl">🇬🇧</span>
                      <div>
                        <div className="text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--text-accent)] transition-colors">
                          United Kingdom
                        </div>
                        <div className="text-xs text-[var(--text-muted)]">1-Year Master's · Russell Group</div>
                      </div>
                    </button>
                    <button
                      onClick={() => handleDestinationSelect('usa')}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-left hover:bg-[var(--bg-subtle)] transition-colors group"
                    >
                      <span className="text-xl">🇺🇸</span>
                      <div>
                        <div className="text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--text-accent)] transition-colors">
                          United States
                        </div>
                        <div className="text-xs text-[var(--text-muted)]">3-Year STEM OPT · Ivy League</div>
                      </div>
                    </button>
                    <button
                      onClick={() => handleDestinationSelect('australia')}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-left hover:bg-[var(--bg-subtle)] transition-colors group"
                    >
                      <span className="text-xl">🇦🇺</span>
                      <div>
                        <div className="text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--text-accent)] transition-colors">
                          Australia
                        </div>
                        <div className="text-xs text-[var(--text-muted)]">Subclass 485 PSW · Go8 Hubs</div>
                      </div>
                    </button>
                    <button
                      onClick={() => handleDestinationSelect('europe')}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-left hover:bg-[var(--bg-subtle)] transition-colors group"
                    >
                      <span className="text-xl">🇪🇺</span>
                      <div>
                        <div className="text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--text-accent)] transition-colors">
                          Europe & Germany
                        </div>
                        <div className="text-xs text-[var(--text-muted)]">€0 Tuition · Blocked Account</div>
                      </div>
                    </button>
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={() => onSelectTab('about')}
              className={`hover:text-[var(--text-primary)] transition-colors whitespace-nowrap py-1 border-b-2 ${
                currentTab === 'about'
                  ? 'border-[#E3610B] text-[var(--text-primary)] font-semibold'
                  : 'border-transparent text-[var(--text-secondary)]'
              }`}
            >
              About Us
            </button>

            <button
              onClick={() => onSelectTab('contact')}
              className={`hover:text-[var(--text-primary)] transition-colors whitespace-nowrap py-1 border-b-2 ${
                currentTab === 'contact'
                  ? 'border-[#E3610B] text-[var(--text-primary)] font-semibold'
                  : 'border-transparent text-[var(--text-secondary)]'
              }`}
            >
              Contact Us
            </button>
          </nav>

          {/* Zone 3: Dark/Light Mode Shifter + Primary Action */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            {/* Dark & Light Mode Shifter */}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="inline-flex items-center gap-1.5 h-10 px-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)] text-[var(--text-primary)] text-xs font-semibold transition-all whitespace-nowrap shrink-0 shadow-sm cursor-pointer"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-4 h-4 text-[#F89D12]" />
                  <span className="hidden sm:inline">Light</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-[#671A7C]" />
                  <span className="hidden sm:inline">Dark</span>
                </>
              )}
            </button>

            <button
              onClick={onOpenBooking}
              className="cta-gradient text-white font-semibold text-xs sm:text-sm px-4 sm:px-5 py-2.5 rounded-xl shadow-md whitespace-nowrap"
            >
              Book Free Counseling
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[var(--bg-surface)] border-b border-[var(--border-subtle)] px-4 pt-3 pb-6 flex flex-col gap-3">
            <button
              onClick={() => {
                onSelectTab('home');
                setMobileMenuOpen(false);
              }}
              className={`text-left py-2 px-3 rounded-lg text-sm font-medium ${
                currentTab === 'home'
                  ? 'bg-[var(--bg-subtle-hover)] text-[var(--text-primary)] font-semibold'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              Home
            </button>

            <div className="py-2 px-3 border border-[var(--border-subtle)] rounded-lg bg-[var(--bg-canvas)]">
              <button
                onClick={() => {
                  onSelectTab('destinations');
                  setMobileMenuOpen(false);
                }}
                className="text-left w-full text-sm font-semibold text-[var(--text-accent)] mb-2"
              >
                Destinations (All)
              </button>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <button
                  onClick={() => handleDestinationSelect('uk')}
                  className="p-2 text-left bg-[var(--bg-subtle)] rounded hover:bg-[var(--bg-subtle-hover)] text-[var(--text-primary)]"
                >
                  🇬🇧 United Kingdom
                </button>
                <button
                  onClick={() => handleDestinationSelect('usa')}
                  className="p-2 text-left bg-[var(--bg-subtle)] rounded hover:bg-[var(--bg-subtle-hover)] text-[var(--text-primary)]"
                >
                  🇺🇸 United States
                </button>
                <button
                  onClick={() => handleDestinationSelect('australia')}
                  className="p-2 text-left bg-[var(--bg-subtle)] rounded hover:bg-[var(--bg-subtle-hover)] text-[var(--text-primary)]"
                >
                  🇦🇺 Australia
                </button>
                <button
                  onClick={() => handleDestinationSelect('europe')}
                  className="p-2 text-left bg-[var(--bg-subtle)] rounded hover:bg-[var(--bg-subtle-hover)] text-[var(--text-primary)]"
                >
                  🇪🇺 Germany & Europe
                </button>
              </div>
            </div>

            <button
              onClick={() => {
                onSelectTab('about');
                setMobileMenuOpen(false);
              }}
              className={`text-left py-2 px-3 rounded-lg text-sm font-medium ${
                currentTab === 'about'
                  ? 'bg-[var(--bg-subtle-hover)] text-[var(--text-primary)] font-semibold'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              About Us
            </button>

            <button
              onClick={() => {
                onSelectTab('contact');
                setMobileMenuOpen(false);
              }}
              className={`text-left py-2 px-3 rounded-lg text-sm font-medium ${
                currentTab === 'contact'
                  ? 'bg-[var(--bg-subtle-hover)] text-[var(--text-primary)] font-semibold'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              Contact Us
            </button>

            <div className="pt-2 flex gap-2">
              <button
                type="button"
                onClick={onToggleTheme}
                className="px-4 py-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-primary)] text-xs font-semibold flex items-center gap-1.5 shrink-0"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="w-4 h-4 text-[#F89D12]" />
                    <span>Light Mode</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-4 h-4 text-[#671A7C]" />
                    <span>Dark Mode</span>
                  </>
                )}
              </button>
              <button
                onClick={() => {
                  onOpenBooking();
                  setMobileMenuOpen(false);
                }}
                className="flex-1 cta-gradient text-white font-semibold text-center py-2.5 rounded-lg text-sm"
              >
                Book Free Counseling
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
