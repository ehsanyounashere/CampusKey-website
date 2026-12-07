import React, { useState, useEffect } from 'react';
import { TabType, DestinationId } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { BookingModal } from './components/BookingModal';
import { HomeView } from './views/HomeView';
import { DestinationsView } from './views/DestinationsView';
import { AboutView } from './views/AboutView';
import { ContactView } from './views/ContactView';

export type ThemeMode = 'dark' | 'light';

export default function App() {
  const [currentTab, setCurrentTab] = useState<TabType>('home');
  const [destinationFilter, setDestinationFilter] = useState<DestinationId | undefined>(undefined);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingDestination, setBookingDestination] = useState<string>('uk');
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem('ckoverseas-theme');
      return saved === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.add('light');
    } else {
      root.classList.remove('light');
    }
    try {
      localStorage.setItem('ckoverseas-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleSelectTab = (tab: TabType, destination?: DestinationId) => {
    setCurrentTab(tab);
    if (destination) {
      setDestinationFilter(destination);
    } else {
      setDestinationFilter(undefined);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenBooking = (dest?: string) => {
    if (dest) {
      setBookingDestination(dest);
    }
    setIsBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] flex flex-col font-sans selection:bg-[#E3610B]/35 selection:text-white transition-colors duration-200">
      {/* Navigation */}
      <Navbar
        currentTab={currentTab}
        onSelectTab={handleSelectTab}
        onOpenBooking={() => handleOpenBooking()}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {/* Main Page Content */}
      <main className="flex-1">
        {currentTab === 'home' && (
          <HomeView
            onSelectTab={handleSelectTab}
            onOpenBooking={() => handleOpenBooking()}
          />
        )}

        {currentTab === 'destinations' && (
          <DestinationsView
            initialDestination={destinationFilter}
            onOpenBooking={(dest) => handleOpenBooking(dest)}
          />
        )}

        {currentTab === 'about' && (
          <AboutView
            onOpenBooking={() => handleOpenBooking()}
          />
        )}

        {currentTab === 'contact' && (
          <ContactView />
        )}
      </main>

      {/* Footer */}
      <Footer
        onSelectTab={handleSelectTab}
        onOpenBooking={() => handleOpenBooking()}
      />

      {/* Universal Floating WhatsApp Widget */}
      <FloatingWhatsApp />

      {/* Booking Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        defaultDestination={bookingDestination}
      />
    </div>
  );
}
