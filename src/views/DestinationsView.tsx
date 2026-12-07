import React, { useState, useEffect } from 'react';
import { DestinationId, DestinationData } from '../types';
import { DESTINATIONS_DATA } from '../data/destinationsData';
import { 
  CheckCircle2, 
  Clock, 
  Briefcase, 
  FileText, 
  GraduationCap, 
  Building2, 
  BookOpen, 
  Coins, 
  ShieldAlert, 
  ArrowRight,
  Filter
} from 'lucide-react';

interface DestinationsViewProps {
  initialDestination?: DestinationId;
  onOpenBooking: (dest?: string) => void;
}

export const DestinationsView: React.FC<DestinationsViewProps> = ({ initialDestination, onOpenBooking }) => {
  const [activeFilter, setActiveFilter] = useState<'all' | DestinationId>('all');
  const [selectedUniDetail, setSelectedUniDetail] = useState<{
    destName: string;
    uni: { name: string; ranking: string; location: string; popularPrograms: string };
  } | null>(null);

  useEffect(() => {
    if (initialDestination) {
      setActiveFilter(initialDestination);
      // Scroll smoothly to destinations section if requested
      const el = document.getElementById(`dest-card-${initialDestination}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }, [initialDestination]);

  const filteredDestinations: DestinationData[] = activeFilter === 'all'
    ? Object.values(DESTINATIONS_DATA)
    : [DESTINATIONS_DATA[activeFilter]];

  return (
    <div className="space-y-16 pb-20">
      
      {/* Header Banner */}
      <section className="pt-8 text-center max-w-4xl mx-auto px-4 sm:px-6">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-accent)] mb-3">
          <span>Global Study Options 2026 / 2027</span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[var(--text-primary)] tracking-tight text-balance">
          Choose Your Ideal <span className="brand-gradient-text">Study Abroad Destination</span>
        </h1>
        <p className="text-base text-[var(--text-secondary)] mt-3 max-w-2xl mx-auto leading-relaxed">
          Discover top-ranked universities, post-study work rights, living costs, and intake deadlines across the UK, USA, Australia, and Europe.
        </p>

        {/* Interactive Destination Filter Controls (Adhering to Zero-Pill Interactive Filter rule) */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-8 p-1.5 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl max-w-2xl mx-auto shadow-sm">
          {[
            { id: 'all' as const, label: 'All Destinations', flag: '🌍' },
            { id: 'uk' as DestinationId, label: 'United Kingdom', flag: '🇬🇧' },
            { id: 'usa' as DestinationId, label: 'United States', flag: '🇺🇸' },
            { id: 'australia' as DestinationId, label: 'Australia', flag: '🇦🇺' },
            { id: 'europe' as DestinationId, label: 'Europe & Germany', flag: '🇪🇺' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveFilter(item.id)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                activeFilter === item.id
                  ? 'bg-gradient-to-r from-[#671A7C] to-[#E3610B] text-white shadow-md font-semibold'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]'
              }`}
            >
              <span>{item.flag}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Destinations List */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {filteredDestinations.map((dest) => (
          <div
            key={dest.id}
            id={`dest-card-${dest.id}`}
            className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-3xl overflow-hidden shadow-2xl transition-all"
          >
            {/* Top Showcase Banner with Image & Key Metrics */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-8 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
              
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{dest.flag}</span>
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)] tracking-tight">
                      {dest.name}
                    </h2>
                    <p className="text-xs sm:text-sm text-[var(--text-accent)] font-medium">
                      {dest.tagline}
                    </p>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                  {dest.overview}
                </p>

                {/* Key Quick Facts Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                  <div className="p-3 bg-[var(--bg-input)] rounded-xl border border-[var(--border-subtle)]">
                    <div className="flex items-center gap-1.5 text-[var(--text-muted)] text-[11px] font-semibold">
                      <Clock className="w-3.5 h-3.5 text-[var(--text-accent)]" />
                      <span>Key Intakes</span>
                    </div>
                    <div className="text-xs font-bold text-[var(--text-primary)] mt-1">
                      {dest.keyIntakes.join(' & ')}
                    </div>
                  </div>

                  <div className="p-3 bg-[var(--bg-input)] rounded-xl border border-[var(--border-subtle)]">
                    <div className="flex items-center gap-1.5 text-[var(--text-muted)] text-[11px] font-semibold">
                      <Briefcase className="w-3.5 h-3.5 text-[var(--text-emerald)]" />
                      <span>Post-Study Work</span>
                    </div>
                    <div className="text-xs font-bold text-[var(--text-primary)] mt-1">
                      {dest.pswDuration}
                    </div>
                  </div>

                  <div className="p-3 bg-[var(--bg-input)] rounded-xl border border-[var(--border-subtle)] col-span-2 sm:col-span-1">
                    <div className="flex items-center gap-1.5 text-[var(--text-muted)] text-[11px] font-semibold">
                      <Coins className="w-3.5 h-3.5 text-[var(--text-purple)]" />
                      <span>Average Tuition</span>
                    </div>
                    <div className="text-xs font-bold text-[var(--text-primary)] mt-1">
                      {dest.averageTuition}
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap gap-3">
                  <button
                    onClick={() => onOpenBooking(dest.id)}
                    className="cta-gradient text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-xl shadow-md inline-flex items-center gap-2"
                  >
                    <span>Apply for {dest.name.split(' ')[0]} Intakes</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <a
                    href={`https://wa.me/923034344451?text=Hello%20CampusKey!%20I%20want%20to%20know%20more%20about%20studying%20in%20${dest.name}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[var(--bg-subtle)] hover:bg-[var(--bg-subtle-hover)] border border-[var(--border-subtle)] text-[var(--text-primary)] font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition-colors"
                  >
                    Ask Counselor on WhatsApp
                  </a>
                </div>
              </div>

              {/* Destination Image */}
              <div className="lg:col-span-5 relative">
                <div className="rounded-2xl overflow-hidden border border-[var(--border-strong)] aspect-[4/3] shadow-xl group relative">
                  <img
                    src={dest.image}
                    alt={`${dest.name} campus and student life`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  <div className="absolute bottom-3 left-3 text-xs text-white font-semibold bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-white/10">
                    Student Life in {dest.name.split(' ')[0]}
                  </div>
                </div>
              </div>

            </div>

            {/* Deep Breakdown Tabs / Subsections */}
            <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
              
              {/* Column 1: Visa Requirements */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-sm font-bold text-[var(--text-primary)] uppercase tracking-wider">
                  <FileText className="w-4 h-4 text-[var(--text-orange)]" />
                  <span>Visa & Entry Requirements</span>
                </div>
                <ul className="space-y-2.5 text-xs text-[var(--text-secondary)]">
                  {dest.visaRequirements.map((req, idx) => (
                    <li key={idx} className="flex items-start gap-2 bg-[var(--bg-input)] p-3 rounded-xl border border-[var(--border-subtle)]">
                      <CheckCircle2 className="w-4 h-4 text-[var(--text-emerald)] shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{req}</span>
                    </li>
                  ))}
                </ul>
                <div className="p-3 bg-amber-500/10 border border-amber-500/25 rounded-xl text-xs text-[var(--text-callout-amber)] leading-relaxed">
                  <span className="font-bold">CampusKey Note: </span>
                  {dest.keyRequirementsNote}
                </div>
              </div>

              {/* Column 2: Top Courses & Careers */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-sm font-bold text-[var(--text-primary)] uppercase tracking-wider">
                  <BookOpen className="w-4 h-4 text-[var(--text-purple)]" />
                  <span>High-Demand Courses</span>
                </div>
                <div className="space-y-2">
                  {dest.topCourses.map((course, idx) => (
                    <div key={idx} className="p-3 bg-[var(--bg-input)] rounded-xl border border-[var(--border-subtle)] flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[var(--text-primary)]">{course}</span>
                      <span className="text-[10px] text-[var(--text-emerald)] font-mono shrink-0">High Employability</span>
                    </div>
                  ))}
                </div>
                <div className="p-3 bg-[var(--bg-input)] rounded-xl border border-[var(--border-subtle)] space-y-1 text-xs text-[var(--text-secondary)]">
                  <div className="font-semibold text-[var(--text-accent)]">Student Work Rights:</div>
                  <div>{dest.workWhileStudying}</div>
                </div>
              </div>

              {/* Column 3: Partner Universities */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-sm font-bold text-[var(--text-primary)] uppercase tracking-wider">
                  <Building2 className="w-4 h-4 text-[var(--text-blue)]" />
                  <span>Featured Partner Universities</span>
                </div>
                <div className="space-y-2.5">
                  {dest.topUniversities.map((uni, idx) => (
                    <div 
                      key={idx} 
                      onClick={() => setSelectedUniDetail({ destName: dest.name, uni })}
                      className="p-3 bg-[var(--bg-input)] rounded-xl border border-[var(--border-subtle)] hover:border-[var(--border-strong)] transition-all cursor-pointer group"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-[var(--text-primary)] group-hover:text-[var(--text-accent)] transition-colors">
                          {uni.name}
                        </span>
                        <span className="text-[10px] text-[var(--text-accent)] shrink-0 font-mono">
                          {uni.ranking}
                        </span>
                      </div>
                      <div className="text-[11px] text-[var(--text-muted)] mt-1">{uni.location}</div>
                      <div className="text-[10px] text-[var(--text-muted)] mt-0.5 truncate">
                        Key Programs: {uni.popularPrograms}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-3 bg-purple-500/10 border border-purple-500/25 rounded-xl text-xs text-[var(--text-callout-purple)]">
                  <span className="font-bold">Scholarship Highlight: </span>
                  {dest.scholarshipHighlight}
                </div>
              </div>

            </div>

          </div>
        ))}
      </section>

      {/* University Detail Modal */}
      {selectedUniDetail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl w-full max-w-lg p-6 shadow-2xl relative space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs font-semibold text-[var(--text-accent)] uppercase tracking-wider">
                  {selectedUniDetail.destName} Partner
                </span>
                <h3 className="text-xl font-bold text-[var(--text-primary)] mt-1">
                  {selectedUniDetail.uni.name}
                </h3>
                <p className="text-xs text-[var(--text-muted)]">{selectedUniDetail.uni.location} · {selectedUniDetail.uni.ranking}</p>
              </div>
              <button
                onClick={() => setSelectedUniDetail(null)}
                className="text-[var(--text-muted)] hover:text-[var(--text-primary)] p-1 text-sm"
              >
                ✕
              </button>
            </div>

            <div className="p-4 bg-[var(--bg-input)] rounded-xl border border-[var(--border-subtle)] space-y-2 text-xs text-[var(--text-secondary)]">
              <div className="font-semibold text-[var(--text-primary)]">Popular Programs for Pakistani Students:</div>
              <p className="text-[var(--text-muted)] leading-relaxed">{selectedUniDetail.uni.popularPrograms}</p>
              <div className="pt-2 text-[var(--text-muted)]">
                Direct admissions, conditional offer letters, and scholarship evaluations available through CampusKey Overseas official portal.
              </div>
            </div>

            <div className="flex gap-3 justify-end pt-2">
              <button
                onClick={() => {
                  const uni = selectedUniDetail.uni.name;
                  setSelectedUniDetail(null);
                  onOpenBooking(uni);
                }}
                className="cta-gradient text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-md"
              >
                Apply to this University
              </button>
              <button
                onClick={() => setSelectedUniDetail(null)}
                className="px-4 py-2.5 rounded-xl border border-[var(--border-subtle)] text-xs text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Consultation Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl p-8 text-center max-w-3xl mx-auto space-y-4 shadow-sm">
          <h3 className="text-2xl font-bold text-[var(--text-primary)]">Not Sure Which Country Suits Your Background & Budget?</h3>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            Our certified counselors evaluate your marks, IELTS score (or MOI eligibility), gap years, and budget to build a personalized destination shortlist.
          </p>
          <div className="pt-2 flex justify-center gap-3">
            <button
              onClick={() => onOpenBooking()}
              className="cta-gradient text-white font-bold text-sm px-6 py-3 rounded-xl shadow-lg"
            >
              Book Free Destination Counseling
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
