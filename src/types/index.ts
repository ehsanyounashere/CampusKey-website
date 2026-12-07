export type TabType = 'home' | 'destinations' | 'about' | 'contact';

export type DestinationId = 'uk' | 'usa' | 'australia' | 'europe';

export interface DestinationData {
  id: DestinationId;
  name: string;
  countryCode: string;
  flag: string;
  tagline: string;
  overview: string;
  image: string;
  keyIntakes: string[];
  postStudyWorkVisa: string;
  pswDuration: string;
  visaRequirements: string[];
  topCourses: string[];
  averageTuition: string;
  averageLivingCost: string;
  workWhileStudying: string;
  topUniversities: {
    name: string;
    ranking: string;
    location: string;
    popularPrograms: string;
  }[];
  scholarshipHighlight: string;
  keyRequirementsNote: string;
}

export interface Testimonial {
  id: string;
  studentName: string;
  city: string;
  university: string;
  destination: string;
  course: string;
  intake: string;
  quote: string;
  visaDays: number;
  scholarshipAmount?: string;
  badge: string;
}

export interface QuizSubmission {
  destination: DestinationId | 'all';
  qualification: string;
  field: string;
  gpaOrGrade: string;
  englishTest: string;
  fullName: string;
  phone: string;
  targetIntake: string;
}

export interface ConsultationBooking {
  fullName: string;
  phone: string;
  email: string;
  destination: string;
  qualification: string;
  preferredOffice: 'lahore' | 'online';
  preferredDate?: string;
  preferredTime?: string;
  message?: string;
}
