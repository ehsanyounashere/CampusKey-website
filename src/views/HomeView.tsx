import React from 'react';
import { TabType, DestinationId } from '../types';
import { DESTINATIONS_DATA } from '../data/destinationsData';
import { TESTIMONIALS } from '../data/testimonialsData';
import { EligibilityQuiz } from '../components/EligibilityQuiz';
import { CostCalculator } from '../components/CostCalculator';
import heroStudentsCampusImg from '../assets/images/hero_students_campus_1792388465853.jpg';
import { 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  Building2, 
  GraduationCap, 
  FileCheck, 
  PiggyBank, 
  PlaneTakeoff, 
  ShieldCheck, 
  Users2, 
  ChevronRight,
  Award
} from 'lucide-react';

interface HomeViewProps {
  onSelectTab: (tab: TabType, destination?: DestinationId) => void;
  onOpenBooking: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onSelectTab, onOpenBooking }) => {
  return (
    <div className="space-y-24 pb-20">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-6 sm:pt-12 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Trust Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs text-[var(--text-secondary)]">
                <span className="w-2 h-2 rounded-full bg-[#F89D12]"></span>
                <span className="font-medium">Pakistan's #1 Visa Success Rate (98.4%)</span>
                <span className="text-[var(--text-muted)] hidden sm:inline">·</span>
                <span className="text-[var(--text-accent)] font-semibold hidden sm:inline">2026 / 2027 Intakes Open</span>
              </div>

              {/* H1 Headline with gradient text */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-[var(--text-primary)] tracking-tight leading-[1.15] text-balance">
                Unlocking Your Path to <span className="brand-gradient-text">Top World Universities</span>
              </h1>

              {/* Hero Sub-headline */}
              <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed max-w-2xl font-normal">
                From university shortlisting to 100% visa processing—CampusKey Overseas guides Pakistani students to top destinations across the UK, USA, Australia, and Europe.
              </p>

              {/* Key Trust Checkmarks */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-[var(--text-secondary)] pt-1">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[var(--text-emerald)] shrink-0" />
                  <span>Free Initial Profile Evaluation</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[var(--text-emerald)] shrink-0" />
                  <span>CAS, I-20 & Blocked Account Support</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[var(--text-emerald)] shrink-0" />
                  <span>Up to 50% Merit Scholarships</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[var(--text-emerald)] shrink-0" />
                  <span>1-on-1 Visa Embassy Mock Sessions</span>
                </div>
              </div>

              {/* Primary CTAs */}
              <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <button
                  onClick={onOpenBooking}
                  className="cta-gradient text-white font-bold text-sm px-7 py-3.5 rounded-xl shadow-lg flex items-center justify-center gap-2 text-center"
                >
                  <span>Book Free Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onSelectTab('destinations')}
                  className="px-6 py-3.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-subtle)] hover:bg-[var(--bg-subtle-hover)] text-[var(--text-primary)] font-semibold text-sm transition-all text-center"
                >
                  Explore Destinations
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="pt-4 flex flex-wrap items-center gap-6 text-xs text-[var(--text-muted)] border-t border-[var(--border-subtle)]">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[var(--text-accent)]" />
                  <span>British Council Certified</span>
                </div>
                <div className="flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-[var(--text-accent)]" />
                  <span>ICEF Trained Agency</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-[var(--text-accent)]" />
                  <span>Lahore, Pakistan</span>
                </div>
              </div>

            </div>

            {/* Right Hero Image Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden border border-[var(--border-strong)] shadow-2xl bg-[#21064B] group">
                <img
                  src={heroStudentsCampusImg}
                  alt="International students walking on a sunny classic European university campus"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover aspect-[16/9] lg:aspect-[4/3] group-hover:scale-102 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#150336]/90 via-[#150336]/20 to-transparent"></div>
                
                {/* Floating Inset Badge (Dark scrim keeps white text legible in both modes) */}
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-[#21064B]/90 backdrop-blur-md border border-white/15 text-xs text-white flex items-center justify-between">
                  <div>
                    <div className="text-[11px] text-[#F89D12] font-bold uppercase tracking-wider">Fast-Track Admissions</div>
                    <div className="font-semibold text-sm text-white">September 2026 Intake</div>
                    <div className="text-[11px] text-slate-300">Offer letters within 3 to 10 working days</div>
                  </div>
                  <div className="text-right">
                    <span className="inline-block px-2.5 py-1 rounded-md bg-emerald-500/20 text-emerald-300 font-bold text-xs border border-emerald-500/30">
                      98.4% Visa Rate
                    </span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. STATISTICS BAR (TRUST FACTORS) */}
      <section className="border-y border-[var(--border-subtle)] bg-[var(--bg-surface-soft)] py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            
            <div className="space-y-1">
              <div className="text-3xl sm:text-4xl font-extrabold text-[var(--text-primary)] font-mono tabular-nums">
                1,500+
              </div>
              <div className="text-xs sm:text-sm font-semibold text-[var(--text-secondary)]">
                Students Placed Globally
              </div>
              <p className="text-[11px] text-[var(--text-muted)]">
                Across UK, USA, Australia & Schengen
              </p>
            </div>

            <div className="space-y-1">
              <div className="text-3xl sm:text-4xl font-extrabold text-[var(--text-accent)] font-mono tabular-nums">
                98.4%
              </div>
              <div className="text-xs sm:text-sm font-semibold text-[var(--text-secondary)]">
                Visa Success Rate
              </div>
              <p className="text-[11px] text-[var(--text-muted)]">
                Airtight GS, SOP & financial audits
              </p>
            </div>

            <div className="space-y-1">
              <div className="text-3xl sm:text-4xl font-extrabold text-[var(--text-primary)] font-mono tabular-nums">
                250+
              </div>
              <div className="text-xs sm:text-sm font-semibold text-[var(--text-secondary)]">
                Direct Partner Universities
              </div>
              <p className="text-[11px] text-[var(--text-muted)]">
                Russell Group, Go8, Tier-1 US & Europe
              </p>
            </div>

            <div className="space-y-1">
              <div className="text-3xl sm:text-4xl font-extrabold text-[var(--text-emerald)] font-mono tabular-nums">
                100%
              </div>
              <div className="text-xs sm:text-sm font-semibold text-[var(--text-secondary)]">
                Transparent & Free Profile Evaluation
              </div>
              <p className="text-[11px] text-[var(--text-muted)]">
                Zero hidden charges or surprise fees
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE CAMPUSKEY OVERSEAS? (4 Key Benefits in Bento/Asymmetric layout) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--text-accent)] mb-2">
            <Sparkles className="w-4 h-4" />
            <span>The CampusKey Advantage</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[var(--text-primary)] tracking-tight">
            Why Pakistani Students Choose CampusKey Overseas
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-muted)] mt-2">
            Studying abroad is a life-changing investment. We combine data-driven university selection with meticulous immigration precision.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Benefit 1 */}
          <div className="p-6 sm:p-8 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl hover:border-purple-500/40 transition-all space-y-4 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-[var(--text-purple)]">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold text-[var(--text-purple)] uppercase tracking-wider">Key Benefit 01</span>
              <h3 className="text-lg sm:text-xl font-bold text-[var(--text-primary)] mt-1">
                Customized University Matching
              </h3>
            </div>
            <p className="text-[var(--text-secondary)] text-sm leading-relaxed">
              AI-driven profile evaluation matched with student budget, GPA, English proficiency, and long-term career goals. We filter through 250+ partner universities to find institutions with high scholarship likelihood and strong post-graduation employment records.
            </p>
            <div className="pt-2 text-xs text-[var(--text-muted)] flex items-center gap-2">
              <span className="text-[var(--text-emerald)] font-semibold">Includes:</span>
              <span>Degree accreditation · Entry requirements · Subject rankings</span>
            </div>
          </div>

          {/* Benefit 2 */}
          <div className="p-6 sm:p-8 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl hover:border-[#E3610B]/40 transition-all space-y-4 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-[#E3610B]/15 border border-[#E3610B]/30 flex items-center justify-center text-[var(--text-orange)]">
              <FileCheck className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold text-[var(--text-orange)] uppercase tracking-wider">Key Benefit 02</span>
              <h3 className="text-lg sm:text-xl font-bold text-[var(--text-primary)] mt-1">
                End-to-End Visa Assistance
              </h3>
            </div>
            <p className="text-[var(--text-secondary)] text-sm leading-relaxed">
              From CAS issuance for the UK and I-20 documentation for the USA, to German Blocked Account setups and Australian Genuine Student (GS) statements. We conduct rigorous document audits and simulate authentic embassy mock interviews.
            </p>
            <div className="pt-2 text-xs text-[var(--text-muted)] flex items-center gap-2">
              <span className="text-[var(--text-emerald)] font-semibold">Includes:</span>
              <span>28-Day bank statement review · SOP drafting · Mock interview prep</span>
            </div>
          </div>

          {/* Benefit 3 */}
          <div className="p-6 sm:p-8 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl hover:border-amber-500/40 transition-all space-y-4 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-[var(--text-accent)]">
              <PiggyBank className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold text-[var(--text-accent)] uppercase tracking-wider">Key Benefit 03</span>
              <h3 className="text-lg sm:text-xl font-bold text-[var(--text-primary)] mt-1">
                Financial & Scholarship Coaching
              </h3>
            </div>
            <p className="text-[var(--text-secondary)] text-sm leading-relaxed">
              Guidance on merit scholarships, international bursaries, GIC accounts, and authentic proof-of-funds mechanisms. We help Pakistani families structure financial documentation compliant with strict UKVI, US Department of State, and Australian DHA standards.
            </p>
            <div className="pt-2 text-xs text-[var(--text-muted)] flex items-center gap-2">
              <span className="text-[var(--text-emerald)] font-semibold">Includes:</span>
              <span>Vice-Chancellor scholarships · Sponsor affidavits · Forex guidelines</span>
            </div>
          </div>

          {/* Benefit 4 */}
          <div className="p-6 sm:p-8 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl hover:border-blue-500/40 transition-all space-y-4 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-[var(--text-blue)]">
              <PlaneTakeoff className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold text-[var(--text-blue)] uppercase tracking-wider">Key Benefit 04</span>
              <h3 className="text-lg sm:text-xl font-bold text-[var(--text-primary)] mt-1">
                Pre-Departure & Accommodation Support
              </h3>
            </div>
            <p className="text-[var(--text-secondary)] text-sm leading-relaxed">
              Your journey doesn't end with a visa stamp. We assist with discounted student airfares, verified university halls / private student accommodations, airport pickups, and pre-departure briefings with Pakistani alumni already on campus.
            </p>
            <div className="pt-2 text-xs text-[var(--text-muted)] flex items-center gap-2">
              <span className="text-[var(--text-emerald)] font-semibold">Includes:</span>
              <span>Student housing contracts · SIM card setup · Foreign bank accounts</span>
            </div>
          </div>

        </div>
      </section>

      {/* 4. 3-STEP ELIGIBILITY QUIZ (INTERACTIVE TOOL) */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <EligibilityQuiz />
      </section>

      {/* 5. DESTINATIONS PREVIEW CARDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="text-xs font-bold text-[var(--text-accent)] uppercase tracking-wider mb-1">
              Top Study Destinations
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)] tracking-tight">
              Where Do You Want to Build Your Future?
            </h2>
          </div>
          <button
            onClick={() => onSelectTab('destinations')}
            className="inline-flex items-center gap-2 text-[var(--text-accent)] hover:text-[var(--text-accent-hover)] text-sm font-semibold"
          >
            <span>View All Detailed Guides & Intakes</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {Object.values(DESTINATIONS_DATA).map((dest) => (
            <div
              key={dest.id}
              className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl overflow-hidden hover:border-[#E3610B]/40 transition-all flex flex-col group shadow-sm"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={dest.image}
                  alt={dest.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 bg-[#150336]/80 backdrop-blur-md px-2.5 py-1 rounded-lg text-sm border border-white/10">
                  {dest.flag}
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--text-accent)] transition-colors">
                    {dest.name}
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] line-clamp-2 mt-1 leading-relaxed">
                    {dest.overview}
                  </p>
                </div>

                <div className="pt-2 border-t border-[var(--border-subtle)] space-y-1.5 text-xs">
                  <div className="flex justify-between text-[var(--text-secondary)]">
                    <span className="text-[var(--text-muted)]">Post-Study Visa:</span>
                    <span className="font-semibold text-[var(--text-primary)]">{dest.pswDuration}</span>
                  </div>
                  <div className="flex justify-between text-[var(--text-secondary)]">
                    <span className="text-[var(--text-muted)]">Key Intakes:</span>
                    <span className="font-semibold text-[var(--text-accent)]">{dest.keyIntakes[0].split(' ')[0]}</span>
                  </div>
                </div>

                <button
                  onClick={() => onSelectTab('destinations', dest.id)}
                  className="w-full py-2 px-3 rounded-lg bg-[var(--bg-subtle)] hover:bg-[var(--bg-subtle-hover)] text-[var(--text-primary)] font-medium text-xs flex items-center justify-center gap-1 transition-colors"
                >
                  <span>Explore Requirements</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. TUITION & COST CALCULATOR TOOL */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <CostCalculator onOpenBooking={onOpenBooking} />
      </section>

      {/* 7. VERIFIED STUDENT TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="text-xs font-bold text-[var(--text-accent)] uppercase tracking-wider mb-1">
            Proven Track Record
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)] tracking-tight">
            Pakistani Students Celebrating Their Visa Approvals
          </h2>
          <p className="text-sm text-[var(--text-muted)] mt-2">
            Real stories, real admissions, and visa approvals guided by our Lahore office.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="p-5 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl flex flex-col justify-between space-y-4 hover:border-[var(--border-strong)] transition-all shadow-sm"
            >
              <div className="space-y-3">
                <div className="inline-block px-2.5 py-1 rounded bg-emerald-500/15 text-[var(--text-emerald)] text-[11px] font-bold border border-emerald-500/30">
                  {t.badge}
                </div>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed italic">
                  "{t.quote}"
                </p>
              </div>

              <div className="pt-3 border-t border-[var(--border-subtle)]">
                <div className="font-bold text-sm text-[var(--text-primary)]">{t.studentName}</div>
                <div className="text-xs text-[var(--text-accent)]">{t.university}</div>
                <div className="text-[11px] text-[var(--text-muted)] mt-0.5">{t.course} · {t.city}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. BOTTOM HERO ACTION BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl brand-gradient relative overflow-hidden shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-2 text-white max-w-xl text-center md:text-left">
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Ready to Lock In Your 2026/2027 University Admission?
            </h3>
            <p className="text-sm text-white/90 leading-relaxed">
              Don't wait for application deadlines. Book your free 1-on-1 counseling session at our Lahore office or online today.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <button
              onClick={onOpenBooking}
              className="bg-white text-slate-900 hover:bg-slate-100 font-extrabold text-sm px-6 py-3.5 rounded-xl shadow-xl transition-all whitespace-nowrap text-center"
            >
              Book Free Counseling Now
            </button>
            <a
              href="https://wa.me/923024217127?text=Hello%20CampusKey%20Overseas!%20I%20want%20to%20apply%20for%20the%20upcoming%20intake."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm px-6 py-3.5 rounded-xl transition-all whitespace-nowrap text-center shadow-md"
            >
              WhatsApp Us Direct
            </a>
          </div>
        </div>
      </section>

    </div>
  );
};
