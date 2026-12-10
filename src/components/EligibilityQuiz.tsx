import React, { useState } from 'react';
import { DestinationId } from '../types';
import { DESTINATIONS_DATA } from '../data/destinationsData';
import { Check, ChevronRight, Sparkles, MessageSquare, Mail, Award, FileText, ArrowRight, RotateCcw } from 'lucide-react';

export const EligibilityQuiz: React.FC = () => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  // Step 1: Destination
  const [selectedDest, setSelectedDest] = useState<DestinationId>('uk');

  // Step 2: Qualification & Field
  const [qualification, setQualification] = useState<string>("Bachelor's (16 Years)");
  const [fieldOfStudy, setFieldOfStudy] = useState<string>('Computer Science / IT');
  const [gradeOrGpa, setGradeOrGpa] = useState<string>('3.0 - 3.5 CGPA (or 65% - 75%)');
  const [englishStatus, setEnglishStatus] = useState<string>('IELTS 6.5 / PTE 58+');

  // Step 3: Contact & Target Intake
  const [name, setName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [intake, setIntake] = useState<string>('September / Fall 2026');

  // Step 4: Instant Match Report generated!
  const [isGenerating, setIsGenerating] = useState(false);

  const handleCalculateMatch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone.trim()) return;

    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setStep(4);
    }, 700);
  };

  const currentDestData = DESTINATIONS_DATA[selectedDest] || DESTINATIONS_DATA.uk;

  // Matching algorithm recommendations
  const getMatchAnalysis = () => {
    let eligibilityScore = 96;
    let scholarshipChance = 'High (Up to £4,000 – £6,000 / $10,000)';
    let fastTrackRecommendation = 'Direct Master’s entry with Graduate Route 2-Year PSW';

    if (selectedDest === 'uk') {
      if (qualification.includes('Bachelor')) {
        fastTrackRecommendation = 'Direct 1-Year Master’s at Russell Group & Top UK Partners';
        scholarshipChance = '£3,000 – £5,000 Early Acceptance Grant';
      } else {
        fastTrackRecommendation = '3-Year Honours Bachelor’s Degree with Foundation/Direct Entry';
        scholarshipChance = 'Up to £2,500 Academic Merit Discount';
      }
    } else if (selectedDest === 'usa') {
      fastTrackRecommendation = 'STEM Degree with 3-Year OPT & On-Campus Assistantship eligibility';
      scholarshipChance = '30% – 50% Tuition Waiver or Graduate Assistantship';
    } else if (selectedDest === 'australia') {
      fastTrackRecommendation = 'CRICOS Registered Program with Subclass 485 Temporary Graduate Visa';
      scholarshipChance = '15% – 25% Vice-Chancellor International Scholarship';
    } else if (selectedDest === 'europe') {
      fastTrackRecommendation = 'Public University Admissions with €0 Tuition & 18-Mo Job Seeker Visa';
      scholarshipChance = 'DAAD or Regional Need-Based Tuition Waiver';
    }

    return { eligibilityScore, scholarshipChance, fastTrackRecommendation };
  };

  const analysis = getMatchAnalysis();

  const quizSummaryText =
    `Hello CampusKey Overseas! I just completed the University Eligibility Quiz on your website:\n\n` +
    `Student Name: ${name || 'Prospective Student'}\n` +
    `Phone: ${phone}\n` +
    `Target Destination: ${currentDestData.name}\n` +
    `Current Education: ${qualification}\n` +
    `Field of Interest: ${fieldOfStudy}\n` +
    `English Level: ${englishStatus}\n` +
    `Target Intake: ${intake}\n\n` +
    `Please send me the full University Shortlist & Scholarship Roadmap for my profile!`;

  const whatsappQuizUrl = `https://wa.me/923024217127?text=${encodeURIComponent(quizSummaryText)}`;
  const emailQuizUrl = `mailto:info@ckoverseas.com?subject=${encodeURIComponent(`Eligibility Quiz Report - ${name || 'Student'} (${currentDestData.name})`)}&body=${encodeURIComponent(quizSummaryText)}`;

  const resetQuiz = () => {
    setStep(1);
    setName('');
    setPhone('');
  };

  return (
    <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl shadow-2xl p-6 sm:p-8 relative overflow-hidden">
      {/* Decorative gradient corner glow */}
      <div className="absolute -top-24 -right-24 w-60 h-60 rounded-full bg-violet-600/15 blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-24 -left-24 w-60 h-60 rounded-full bg-[#E3610B]/15 blur-3xl pointer-events-none"></div>

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between flex-wrap gap-2 mb-2">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-accent)]">
            <Sparkles className="w-4 h-4" />
            <span>AI-Assisted University Matcher</span>
          </div>
          <span className="text-xs text-[var(--text-muted)] font-medium">
            Step {step} of 3 {step === 4 && '(Completed)'}
          </span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)] tracking-tight">
          3-Step University & Visa Eligibility Quiz
        </h3>
        <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-1">
          Evaluate your profile against admission criteria and visa regulations for 2026/2027 intakes.
        </p>

        {/* Step Progress Bar */}
        <div className="grid grid-cols-3 gap-2 mt-4">
          <div className={`h-1.5 rounded-full transition-all ${step >= 1 ? 'brand-gradient' : 'bg-[var(--bg-subtle-hover)]'}`}></div>
          <div className={`h-1.5 rounded-full transition-all ${step >= 2 ? 'brand-gradient' : 'bg-[var(--bg-subtle-hover)]'}`}></div>
          <div className={`h-1.5 rounded-full transition-all ${step >= 3 ? 'brand-gradient' : 'bg-[var(--bg-subtle-hover)]'}`}></div>
        </div>
      </div>

      {/* STEP 1: Select Destination */}
      {step === 1 && (
        <div className="space-y-6 animate-fade-in">
          <div>
            <label className="block text-sm font-semibold text-[var(--text-primary)] mb-3">
              Step 1: Choose Your Primary Destination of Interest
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {[
                { id: 'uk' as DestinationId, label: 'United Kingdom', flag: '🇬🇧', tag: "1-Yr Master's · 2-Yr PSW" },
                { id: 'usa' as DestinationId, label: 'United States', flag: '🇺🇸', tag: '3-Year STEM OPT · Ivy League' },
                { id: 'australia' as DestinationId, label: 'Australia', flag: '🇦🇺', tag: 'Subclass 485 · Go8 Research' },
                { id: 'europe' as DestinationId, label: 'Europe / Germany', flag: '🇪🇺', tag: '€0 Tuition · Blocked Account' }
              ].map((dest) => (
                <button
                  key={dest.id}
                  type="button"
                  onClick={() => setSelectedDest(dest.id)}
                  className={`p-4 rounded-xl border text-left transition-all relative ${
                    selectedDest === dest.id
                      ? 'border-[#E3610B] bg-[#E3610B]/10 text-[var(--text-primary)] shadow-lg shadow-[#E3610B]/10'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-input)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-2xl">{dest.flag}</span>
                    {selectedDest === dest.id && (
                      <span className="w-5 h-5 rounded-full bg-[#E3610B] flex items-center justify-center text-white">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </span>
                    )}
                  </div>
                  <div className="font-bold text-sm text-[var(--text-primary)] mt-2">{dest.label}</div>
                  <div className="text-xs text-[var(--text-muted)] mt-0.5">{dest.tag}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              onClick={() => setStep(2)}
              className="inline-flex items-center gap-2 cta-gradient text-white font-semibold text-sm px-6 py-3 rounded-xl shadow-md transition-all"
            >
              <span>Continue to Qualifications</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: Qualification & Field */}
      {step === 2 && (
        <div className="space-y-5 animate-fade-in">
          <div>
            <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
              Current / Highest Qualification Completed
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                "Matric / O-Levels",
                "FSc / A-Levels / FA",
                "Bachelor's (16 Years)",
                "Master's / MS / MPhil"
              ].map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => setQualification(q)}
                  className={`p-3 text-xs font-medium rounded-xl border text-center transition-all ${
                    qualification === q
                      ? 'border-[#E3610B] bg-[#E3610B]/10 text-[var(--text-primary)] font-semibold'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-input)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                Intended Field of Study
              </label>
              <select
                value={fieldOfStudy}
                onChange={(e) => setFieldOfStudy(e.target.value)}
                className="w-full bg-[var(--bg-input)] border border-[var(--border-subtle)] rounded-xl px-3 py-2.5 text-xs sm:text-sm text-[var(--text-primary)] focus:outline-none focus:border-[#E3610B]"
              >
                <option value="Computer Science / IT">Computer Science, Software & AI</option>
                <option value="Business, MBA & Management">Business, MBA, Marketing & Finance</option>
                <option value="Engineering & Architecture">Engineering & Architecture</option>
                <option value="Healthcare & Public Health">Healthcare, Nursing & Pharmacy</option>
                <option value="Law & Social Sciences">Law, Policy & Social Sciences</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                Approximate Academic Grade / CGPA
              </label>
              <select
                value={gradeOrGpa}
                onChange={(e) => setGradeOrGpa(e.target.value)}
                className="w-full bg-[var(--bg-input)] border border-[var(--border-subtle)] rounded-xl px-3 py-2.5 text-xs sm:text-sm text-[var(--text-primary)] focus:outline-none focus:border-[#E3610B]"
              >
                <option value="3.5 - 4.0 CGPA (or 75%+ First Division)">3.5 – 4.0 CGPA (75%+ / First Division)</option>
                <option value="3.0 - 3.5 CGPA (or 65% - 75%)">3.0 – 3.5 CGPA (65% – 75%)</option>
                <option value="2.5 - 3.0 CGPA (or 55% - 65%)">2.5 – 3.0 CGPA (55% – 65%)</option>
                <option value="Under 2.5 CGPA (Need Pathway / Pre-Master)">Under 2.5 CGPA (Pathway Needed)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
              Current English Proficiency Status
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
              {[
                "IELTS 6.5 / PTE 58+",
                "IELTS 6.0 / PTE 50",
                "English Waiver Eligible (MOI)",
                "Planning to take IELTS soon",
                "Duolingo (DET) 105+",
                "Need Language Course"
              ].map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setEnglishStatus(status)}
                  className={`p-2.5 rounded-lg border text-left transition-all ${
                    englishStatus === status
                      ? 'border-[#E3610B] bg-[#671A7C] text-[#FFF6E8] font-medium'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-input)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-2 flex justify-between items-center">
            <button
              onClick={() => setStep(1)}
              className="text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            >
              ← Back
            </button>
            <button
              onClick={() => setStep(3)}
              className="inline-flex items-center gap-2 cta-gradient text-white font-semibold text-sm px-6 py-2.5 rounded-xl shadow-md"
            >
              <span>Continue to Contact Info</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: Contact & Target Intake */}
      {step === 3 && (
        <form onSubmit={handleCalculateMatch} className="space-y-4 animate-fade-in">
          <div className="p-3 bg-[var(--bg-subtle)] border border-[var(--border-subtle)] rounded-xl text-xs text-[var(--text-secondary)] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xl">{currentDestData.flag}</span>
              <div>
                <span className="font-semibold text-[var(--text-primary)]">{currentDestData.name}</span>
                <span className="text-[var(--text-muted)]"> · {qualification}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setStep(1)}
              className="text-[var(--text-accent)] hover:underline text-xs"
            >
              Change
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                placeholder="e.g. Asad Ali"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-[var(--bg-input)] border border-[var(--border-subtle)] rounded-xl px-3 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[#E3610B]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                WhatsApp / Phone Number <span className="text-[var(--text-orange)]">*</span>
              </label>
              <input
                type="tel"
                required
                placeholder="+92 302 4217127"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-[var(--bg-input)] border border-[var(--border-subtle)] rounded-xl px-3 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[#E3610B]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
              Target Intake Year & Month
            </label>
            <select
              value={intake}
              onChange={(e) => setIntake(e.target.value)}
              className="w-full bg-[var(--bg-input)] border border-[var(--border-subtle)] rounded-xl px-3 py-2.5 text-sm text-[var(--text-primary)] focus:outline-none focus:border-[#E3610B]"
            >
              <option value="September / Fall 2026">September / Fall 2026 (Priority Intake)</option>
              <option value="January / Spring 2027">January / Spring 2027</option>
              <option value="February / March 2027">February / March 2027 (Australia / Europe)</option>
              <option value="Fall 2027">Fall 2027 (Early Planning)</option>
            </select>
          </div>

          <div className="pt-3 flex justify-between items-center">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            >
              ← Back
            </button>
            <button
              type="submit"
              disabled={isGenerating}
              className="inline-flex items-center gap-2 cta-gradient text-white font-bold text-sm px-6 py-3 rounded-xl shadow-lg disabled:opacity-50"
            >
              {isGenerating ? (
                <span>Generating Match Report...</span>
              ) : (
                <>
                  <span>Generate Instant Match Report</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
          <p className="text-[11px] text-center text-[var(--text-muted)]">
            🔒 Your details are secure. Instant university shortlist preview shown immediately.
          </p>
        </form>
      )}

      {/* STEP 4: Instant Match Report Result */}
      {step === 4 && (
        <div className="space-y-6 animate-fade-in">
          <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl flex items-center justify-between flex-wrap gap-3">
            <div>
              <div className="text-xs uppercase font-bold text-[var(--text-emerald)] tracking-wider">
                Evaluation Complete
              </div>
              <div className="text-lg font-bold text-[var(--text-primary)] mt-0.5">
                Eligibility Score: <span className="text-[var(--text-emerald)] font-mono tabular-nums">{analysis.eligibilityScore}% Match</span>
              </div>
            </div>
            <div className="text-xs text-[var(--text-secondary)] bg-[var(--bg-input)] px-3 py-1.5 rounded-lg border border-[var(--border-subtle)]">
              Target: <span className="text-[var(--text-accent)] font-semibold">{currentDestData.name}</span>
            </div>
          </div>

          {/* Analysis Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            {/* Academic & Pathway */}
            <div className="p-4 bg-[var(--bg-input)] rounded-xl border border-[var(--border-subtle)] space-y-2">
              <div className="flex items-center gap-2 text-[var(--text-muted)] font-semibold uppercase tracking-wider text-[11px]">
                <Award className="w-4 h-4 text-[var(--text-accent)]" />
                <span>Recommended Academic Route</span>
              </div>
              <p className="text-[var(--text-primary)] font-semibold text-sm">
                {analysis.fastTrackRecommendation}
              </p>
              <div className="text-[var(--text-muted)] leading-relaxed pt-1">
                Matched for <span className="text-[var(--text-secondary)]">{fieldOfStudy}</span> with your qualification ({qualification}).
              </div>
            </div>

            {/* Scholarship Potential */}
            <div className="p-4 bg-[var(--bg-input)] rounded-xl border border-[var(--border-subtle)] space-y-2">
              <div className="flex items-center gap-2 text-[var(--text-muted)] font-semibold uppercase tracking-wider text-[11px]">
                <Sparkles className="w-4 h-4 text-[var(--text-purple)]" />
                <span>Scholarship Assessment</span>
              </div>
              <p className="text-[var(--text-accent)] font-semibold text-sm">
                {analysis.scholarshipChance}
              </p>
              <div className="text-[var(--text-muted)] leading-relaxed pt-1">
                {currentDestData.scholarshipHighlight}
              </div>
            </div>

            {/* Visa Compliance Summary */}
            <div className="p-4 bg-[var(--bg-input)] rounded-xl border border-[var(--border-subtle)] space-y-2">
              <div className="flex items-center gap-2 text-[var(--text-muted)] font-semibold uppercase tracking-wider text-[11px]">
                <FileText className="w-4 h-4 text-[var(--text-blue)]" />
                <span>Post-Study Work & Visa Route</span>
              </div>
              <p className="text-[var(--text-primary)] font-semibold text-sm">
                {currentDestData.postStudyWorkVisa} ({currentDestData.pswDuration})
              </p>
              <div className="text-[var(--text-muted)] leading-relaxed pt-1">
                Student Work Allowance: <span className="text-[var(--text-secondary)]">{currentDestData.workWhileStudying}</span>
              </div>
            </div>

            {/* Top Recommended Universities */}
            <div className="p-4 bg-[var(--bg-input)] rounded-xl border border-[var(--border-subtle)] space-y-2">
              <div className="flex items-center gap-2 text-[var(--text-muted)] font-semibold uppercase tracking-wider text-[11px]">
                <span className="text-[var(--text-accent)]">🏛️</span>
                <span>Top Matched Partner Universities</span>
              </div>
              <ul className="space-y-1.5 text-[var(--text-secondary)]">
                {currentDestData.topUniversities.slice(0, 3).map((uni, idx) => (
                  <li key={idx} className="flex items-center justify-between">
                    <span className="font-medium text-[var(--text-primary)] truncate pr-2">{uni.name}</span>
                    <span className="text-[10px] text-[var(--text-accent)] shrink-0">{uni.ranking}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="p-4 border border-emerald-500/25 rounded-xl space-y-3" style={{ background: 'var(--bg-emerald-callout)' }}>
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
              <div>
                <h4 className="text-sm font-bold text-[var(--text-primary)]">Receive Your Official University Match PDF & Guidance</h4>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">
                  Our senior counselor will deliver your complete shortlisting with tuition fees, scholarship forms, and bank statement guide.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-2.5 w-full sm:w-auto shrink-0">
                <a
                  href={whatsappQuizUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl transition-all shadow-lg shrink-0"
                >
                  <MessageSquare className="w-4 h-4 fill-white" />
                  <span>Get Report via WhatsApp</span>
                </a>
                <a
                  href={emailQuizUrl}
                  className="inline-flex items-center justify-center gap-2 bg-[#E3610B] hover:bg-[#CB1D03] text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl transition-all shadow-lg shrink-0"
                >
                  <Mail className="w-4 h-4" />
                  <span>Email Report</span>
                </a>
              </div>
            </div>
          </div>

          <div className="flex justify-between items-center pt-1">
            <button
              onClick={resetQuiz}
              className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Evaluate Another Profile</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
