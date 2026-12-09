import React from 'react';
import aboutCounselingTeamImg from '../assets/images/about_counseling_team_1792388467855.jpg';
import { 
  ShieldCheck, 
  Target, 
  HeartHandshake, 
  CheckCircle2, 
  Award, 
  GraduationCap, 
  ArrowRight,
  Sparkles,
  Users2,
  Building
} from 'lucide-react';

interface AboutViewProps {
  onOpenBooking: () => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onOpenBooking }) => {
  return (
    <div className="space-y-24 pb-20">
      
      {/* 1. Header Banner */}
      <section className="pt-8 text-center max-w-4xl mx-auto px-4 sm:px-6">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-accent)] mb-3">
          <span>About CampusKey Overseas</span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[var(--text-primary)] tracking-tight text-balance">
          Your Trusted Partner in <span className="brand-gradient-text">Overseas Education</span>
        </h1>
        <p className="text-base sm:text-lg text-[var(--text-secondary)] mt-3 max-w-2xl mx-auto leading-relaxed">
          Empowering students to build global careers with ethical counseling and complete peace of mind.
        </p>
      </section>

      {/* 2. Our Story & Counseling Image */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[var(--text-accent)] uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              <span>Our Vision & Heritage</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)] tracking-tight">
              Unlocking Global Academic Horizons Since Day One
            </h2>
            <div className="text-[var(--text-secondary)] text-sm sm:text-base leading-relaxed space-y-4">
              <p>
                Founded with a vision to bridge the gap between ambitious students and world-class educational institutions, CampusKey Overseas has grown into a leading study abroad agency. "CampusKey" represents unlocking the door to your dream career abroad.
              </p>
              <p className="text-[var(--text-muted)] text-sm">
                With our corporate office in Lahore (Office No. 114/248, Near Sher Pao Bridge, Ghous-ul-Azam Colony, Gulberg 2), our team has successfully navigated more than 1,500 students into prestigious universities across the United Kingdom, United States, Australia, and European Schengen countries.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-4 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl shadow-sm">
                <div className="text-2xl font-bold text-[var(--text-accent)] font-mono tabular-nums">1,500+</div>
                <div className="text-xs text-[var(--text-secondary)] font-semibold mt-0.5">Students Placed</div>
                <div className="text-[11px] text-[var(--text-muted)]">Global admissions achieved</div>
              </div>
              <div className="p-4 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl shadow-sm">
                <div className="text-2xl font-bold text-[var(--text-emerald)] font-mono tabular-nums">98.4%</div>
                <div className="text-xs text-[var(--text-secondary)] font-semibold mt-0.5">Visa Approval Rate</div>
                <div className="text-[11px] text-[var(--text-muted)]">Unmatched precision audits</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden border border-[var(--border-strong)] shadow-2xl bg-[var(--bg-surface)]">
              <img
                src={aboutCounselingTeamImg}
                alt="Friendly professional educational consultant guiding student and family in modern office"
                referrerPolicy="no-referrer"
                className="w-full h-auto object-cover aspect-[16/9]"
              />
              <div className="p-4 bg-[var(--bg-surface)] border-t border-[var(--border-subtle)] flex items-center justify-between text-xs text-[var(--text-secondary)]">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                  <span>Personalized 1-on-1 In-Person Counseling</span>
                </div>
                <span className="text-[var(--text-accent)] font-semibold">Lahore Head Office</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 3. Core Values */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="text-xs font-bold text-[var(--text-accent)] uppercase tracking-wider mb-1">
            Ethical Guiding Principles
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)] tracking-tight">
            Our Core Values
          </h2>
          <p className="text-sm text-[var(--text-muted)] mt-2">
            Every recommendation we make is driven by honesty, precision, and student success.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Value 1 */}
          <div className="p-6 sm:p-8 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl space-y-4 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-[var(--text-purple)]">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-[var(--text-primary)]">Transparency First</h3>
            <p className="text-[var(--text-secondary)] text-sm leading-relaxed">
              Zero hidden fees and honest profile evaluations. If a student's profile has visa risks or financial gaps, we provide transparent upfront advice and remedial pathways rather than giving false assurances.
            </p>
            <div className="text-xs text-[var(--text-muted)] border-t border-[var(--border-subtle)] pt-3">
              No surprise commission charges · Official invoice receipts
            </div>
          </div>

          {/* Value 2 */}
          <div className="p-6 sm:p-8 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl space-y-4 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-[#E3610B]/15 border border-[#E3610B]/30 flex items-center justify-center text-[var(--text-orange)]">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-[var(--text-primary)]">Student-Centric Approach</h3>
            <p className="text-[var(--text-secondary)] text-sm leading-relaxed">
              Tailored university choices based on genuine student budget and aptitude. We never push specific universities for higher commissions; our selection matches your career ambition and post-study settlement goals.
            </p>
            <div className="text-xs text-[var(--text-muted)] border-t border-[var(--border-subtle)] pt-3">
              250+ Direct Global Partnerships · Unbiased recommendations
            </div>
          </div>

          {/* Value 3 */}
          <div className="p-6 sm:p-8 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl space-y-4 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-[var(--text-accent)]">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-[var(--text-primary)]">Unmatched Visa Accuracy</h3>
            <p className="text-[var(--text-secondary)] text-sm leading-relaxed">
              Up-to-date knowledge of evolving immigration rules in the UK, USA, Australia, and Schengen zone. Our compliance desk checks bank statements, source of funds, and SOPs with forensic attention to detail.
            </p>
            <div className="text-xs text-[var(--text-muted)] border-t border-[var(--border-subtle)] pt-3">
              98.4% Visa Success · Comprehensive mock interview drills
            </div>
          </div>

        </div>
      </section>

      {/* 4. 5-Step Guaranteed Roadmap */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-3xl p-8 sm:p-12 shadow-sm">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <div className="text-xs font-bold text-[var(--text-accent)] uppercase tracking-wider mb-1">
              Your Journey Roadmap
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)]">
              The 5-Step CampusKey Pathway to Graduation Abroad
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-2">
              From the day you walk into our Lahore office to your university orientation day.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {[
              {
                step: '01',
                title: 'Free Profile Audit',
                desc: 'Assess your academics, English test scores, budget, and destination preferences.'
              },
              {
                step: '02',
                title: 'University Shortlist',
                desc: 'Select 3 to 5 tailored universities with direct application submission.'
              },
              {
                step: '03',
                title: 'Offer & Scholarship',
                desc: 'Secure conditional/unconditional offer letters and maximize merit grants.'
              },
              {
                step: '04',
                title: 'Visa File Preparation',
                desc: 'Audit 28-day funds, CAS/I-20, Blocked Account, SOP, and complete mock interview.'
              },
              {
                step: '05',
                title: 'Pre-Departure & Fly',
                desc: 'Host accommodation bookings, airport pick-up arrangement, and Pakistani alumni intro.'
              }
            ].map((s) => (
              <div key={s.step} className="p-4 bg-[var(--bg-input)] rounded-2xl border border-[var(--border-subtle)] flex flex-col justify-between space-y-3">
                <div>
                  <div className="text-xs font-mono font-bold text-[var(--text-accent)]">{s.step}</div>
                  <h4 className="text-sm font-bold text-[var(--text-primary)] mt-1">{s.title}</h4>
                  <p className="text-xs text-[var(--text-muted)] mt-1 leading-relaxed">{s.desc}</p>
                </div>
                <div className="w-full h-1 brand-gradient rounded-full"></div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <button
              onClick={onOpenBooking}
              className="cta-gradient text-white font-bold text-sm px-6 py-3 rounded-xl shadow-lg inline-flex items-center gap-2"
            >
              <span>Begin Step 1: Free Evaluation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 5. Accreditations & Recognitions */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider mb-6">
          Recognized by Leading Global Educational Bodies
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-4 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl shadow-sm">
            <div className="font-bold text-sm text-[var(--text-primary)]">British Council</div>
            <div className="text-xs text-[var(--text-muted)] mt-1">Certified Education Agent</div>
          </div>
          <div className="p-4 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl shadow-sm">
            <div className="font-bold text-sm text-[var(--text-primary)]">ICEF Network</div>
            <div className="text-xs text-[var(--text-muted)] mt-1">Screened Global Agency</div>
          </div>
          <div className="p-4 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl shadow-sm">
            <div className="font-bold text-sm text-[var(--text-primary)]">PIER Australia</div>
            <div className="text-xs text-[var(--text-muted)] mt-1">Qualified Education Agent (QEAC)</div>
          </div>
          <div className="p-4 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl shadow-sm">
            <div className="font-bold text-sm text-[var(--text-primary)]">EducationUSA</div>
            <div className="text-xs text-[var(--text-muted)] mt-1">US Higher Education Trained</div>
          </div>
        </div>
      </section>

    </div>
  );
};
