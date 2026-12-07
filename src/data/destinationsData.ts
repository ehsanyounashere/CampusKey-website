import { DestinationData } from '../types';
import destinationUkImg from '../assets/images/destination_uk_london_1792388466762.jpg';
import destinationUsaImg from '../assets/images/destination_usa_quad_1792388467823.jpg';
import destinationAustraliaImg from '../assets/images/destination_australia_sydney_1792388467865.jpg';
import destinationEuropeImg from '../assets/images/destination_europe_library_1792388468092.jpg';

export const DESTINATIONS_DATA: Record<string, DestinationData> = {
  uk: {
    id: 'uk',
    name: 'United Kingdom (UK)',
    countryCode: 'GB',
    flag: '🇬🇧',
    tagline: 'Fast-track 1-Year Master’s & Global Russell Group Prestige',
    overview: 'Fast-track 1-Year Master’s degrees and top Russell Group universities with an internationally recognized curriculum.',
    image: destinationUkImg,
    keyIntakes: ['September (Major)', 'January (Secondary)'],
    postStudyWorkVisa: 'Graduate Route (PSW Visa)',
    pswDuration: '2 Years (3 Years for PhD graduates)',
    visaRequirements: [
      'CAS letter from licensed Student sponsor university',
      'CEFR B2 English proof (IELTS 6.0–6.5 or MOI English waiver where eligible)',
      'Tuberculosis (TB) test certificate from IOM Pakistan',
      '28-day continuous bank statement covering remaining tuition + £9,207–£12,006 living costs'
    ],
    topCourses: [
      'Data Science & Artificial Intelligence',
      'MBA & International Business Management',
      'Healthcare, Nursing & Public Health',
      'Cyber Security & Cloud Computing',
      'Commercial & International Law (LLM)'
    ],
    averageTuition: '£13,000 – £22,000 / year',
    averageLivingCost: '£9,207 – £12,006 / 9 months',
    workWhileStudying: '20 hours/week during term; 40 hours during holidays',
    scholarshipHighlight: 'Vice-Chancellor Excellence & Early Bird Grants up to £5,000 available for Pakistani students.',
    keyRequirementsNote: 'No separate visa interview in most cases; rapid 3-week priority visa turnaround via VFS Lahore / Islamabad / Karachi.',
    topUniversities: [
      { name: 'University of Manchester', ranking: 'Top 35 Worldwide (QS)', location: 'Manchester, England', popularPrograms: 'MSc Computer Science, MBA, Engineering' },
      { name: 'University of Leeds', ranking: 'Russell Group Elite', location: 'Leeds, England', popularPrograms: 'Data Analytics, International Business, Law' },
      { name: 'Queen Mary University of London', ranking: 'Russell Group / London', location: 'London, England', popularPrograms: 'Fintech, LLM, Commercial Law, AI' },
      { name: 'University of Birmingham', ranking: 'Top 100 World', location: 'Birmingham, England', popularPrograms: 'Biomedical, Mechanical Eng, Management' }
    ]
  },
  usa: {
    id: 'usa',
    name: 'United States of America (USA)',
    countryCode: 'US',
    flag: '🇺🇸',
    tagline: 'World-Class Research Facilities & 3-Year STEM OPT Extensions',
    overview: 'World-class research facilities, global exposure, extensive campus assistantships, and high-impact STEM extension opportunities.',
    image: destinationUsaImg,
    keyIntakes: ['Fall (August / September)', 'Spring (January)'],
    postStudyWorkVisa: 'Optional Practical Training (OPT)',
    pswDuration: '1 Year standard (up to 3 Years for STEM programs)',
    visaRequirements: [
      'Form I-20 issued by SEVP-approved university',
      'SEVIS I-901 fee payment receipt ($350)',
      'DS-160 online nonimmigrant visa application confirmation',
      'Bank statement verifying liquid funds for Year 1 tuition & living expenses',
      'Mandatory in-person F-1 visa interview at US Embassy Islamabad / Consulate Karachi'
    ],
    topCourses: [
      'Computer Science & Software Systems',
      'Biotechnology & Bioinformatics',
      'Artificial Intelligence & Robotics',
      'Business Analytics & Finance',
      'Industrial & Electrical Engineering'
    ],
    averageTuition: '$18,000 – $38,000 / year',
    averageLivingCost: '$12,000 – $18,000 / year',
    workWhileStudying: '20 hours/week on-campus; CPT internships after Year 1',
    scholarshipHighlight: 'Graduate Teaching & Research Assistantships (TA/RA) with partial to full tuition waivers.',
    keyRequirementsNote: 'Visa interview performance is crucial; CampusKey provides 1-on-1 mock interviews with former visa officers and US alumni.',
    topUniversities: [
      { name: 'Northeastern University', ranking: 'Top 40 US / Premier Co-op', location: 'Boston, MA & Silicon Valley', popularPrograms: 'MS CS, Information Systems, Data Analytics' },
      { name: 'Arizona State University', ranking: '#1 for Innovation in USA', location: 'Phoenix, Arizona', popularPrograms: 'Software Eng, Global Management, Supply Chain' },
      { name: 'Purdue University', ranking: 'World Top Tier Engineering', location: 'West Lafayette, Indiana', popularPrograms: 'Robotics, Aerospace, Data Science' },
      { name: 'University of South Florida', ranking: 'Tier 1 Carnegie Research', location: 'Tampa, Florida', popularPrograms: 'Public Health, Cyber Security, Business Analytics' }
    ]
  },
  australia: {
    id: 'australia',
    name: 'Australia',
    countryCode: 'AU',
    flag: '🇦🇺',
    tagline: 'High Quality of Life, Generous Work Rights & PR Pathways',
    overview: 'High quality of life, excellent student work rights, regional migration incentives, and clear career pathways.',
    image: destinationAustraliaImg,
    keyIntakes: ['February / March (Semester 1)', 'July / August (Semester 2)'],
    postStudyWorkVisa: 'Subclass 485 Temporary Graduate Visa',
    pswDuration: '2 to 4 Years depending on qualification and regional campus choice',
    visaRequirements: [
      'Confirmation of Enrolment (CoE) from registered CRICOS provider',
      'Genuine Student (GS) assessment statement proving study intent & career trajectory',
      'Overseas Student Health Cover (OSHC) for entire duration of study',
      'Minimum academic IELTS 6.0–6.5 (or PTE Academic equivalent 50–58)',
      'Subclass 500 visa financial evidence matching Department of Home Affairs guidelines'
    ],
    topCourses: [
      'Engineering (Civil, Mechanical, Mining, Electrical)',
      'Information Technology & Cloud Architecture',
      'Registered Nursing & Healthcare Management',
      'Professional Accounting & Financial Advisory',
      'Public Health & Environmental Science'
    ],
    averageTuition: 'AUD $24,000 – $38,000 / year',
    averageLivingCost: 'AUD $24,505 / year (official DHA benchmark)',
    workWhileStudying: '48 hours per fortnight during study terms; unrestricted during breaks',
    scholarshipHighlight: 'Vice Chancellor 20%–50% tuition reduction scholarships across regional and Go8 universities.',
    keyRequirementsNote: 'Stringent Genuine Student (GS) compliance; CampusKey’s compliance team checks every statement before submission.',
    topUniversities: [
      { name: 'University of Sydney', ranking: 'Group of Eight (Go8) / Top 20 World', location: 'Sydney, NSW', popularPrograms: 'Software Engineering, Health Sciences, Commerce' },
      { name: 'University of Melbourne', ranking: '#1 University in Australia', location: 'Melbourne, VIC', popularPrograms: 'Master of IT, Biomedical Engineering, Finance' },
      { name: 'Monash University', ranking: 'Go8 / Top 45 World', location: 'Melbourne, VIC', popularPrograms: 'Pharmacy, Artificial Intelligence, Business' },
      { name: 'University of Adelaide', ranking: 'Go8 Regional Study Incentives', location: 'Adelaide, SA', popularPrograms: 'Wine Science, Cyber Security, Civil Engineering' }
    ]
  },
  europe: {
    id: 'europe',
    name: 'Europe (Germany, Ireland, Italy, Netherlands)',
    countryCode: 'EU',
    flag: '🇪🇺',
    tagline: 'Tuition-Free Public Education & Multi-Country Schengen Access',
    overview: 'Tuition-free or low-cost education in world-renowned public universities with multi-country Schengen mobility and robust industrial career hubs.',
    image: destinationEuropeImg,
    keyIntakes: ['Winter Semester (September / October)', 'Summer Semester (March / April)'],
    postStudyWorkVisa: '18-Month Job Seeker Visa (Germany) / 2-Year Stamp 1G (Ireland)',
    pswDuration: '18 Months in Germany, 2 Years in Ireland for Master’s graduates',
    visaRequirements: [
      'National Long-Stay (Type D) student visa application',
      'University unconditional admission letter / APS certificate (where applicable)',
      'Proof of funds: German Blocked Account (Sperrkonto) with €11,904 or country equivalent',
      'Comprehensive statutory/private health insurance meeting Schengen standards',
      'English proficiency proof (IELTS 6.0+ or English medium of instruction certificate)'
    ],
    topCourses: [
      'Automotive & Mechanical Systems Engineering',
      'Renewable Energy & Sustainable Technology',
      'Data Engineering, AI & Applied Informatics',
      'International Business & Supply Chain Logistics',
      'Pharmaceutical Sciences & Molecular Medicine'
    ],
    averageTuition: '€0 (Free in German public universities) to €9,000–€15,000 (Ireland/Italy)',
    averageLivingCost: '€900 – €1,200 / month (Blocked account standard: €992/month)',
    workWhileStudying: '140 full days or 280 half days per year in Germany; 20 hrs/week in Ireland',
    scholarshipHighlight: 'DAAD Scholarships, Erasmus+ Mobility Grants, and Italian DSU need-based regional grants.',
    keyRequirementsNote: 'Germany offers €0 tuition fee at top public universities with a mandatory Blocked Account. Ireland offers 2-Year post-study work permits for Master’s graduates.',
    topUniversities: [
      { name: 'Technical University of Munich (TUM)', ranking: '#1 in Germany / Top 30 World', location: 'Munich, Germany', popularPrograms: 'Informatics, Mechanical Eng, Robotics' },
      { name: 'Trinity College Dublin', ranking: '#1 University in Ireland', location: 'Dublin, Ireland', popularPrograms: 'Computer Science, Biomedical, Finance' },
      { name: 'RWTH Aachen University', ranking: 'Leading European Technical University', location: 'Aachen, Germany', popularPrograms: 'Automotive Engineering, Production Systems' },
      { name: 'Sapienza University of Rome', ranking: 'Historic European Institution', location: 'Rome, Italy', popularPrograms: 'Data Science, Classical Studies, AI & Robotics' }
    ]
  }
};
