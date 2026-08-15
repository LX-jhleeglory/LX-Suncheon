export type PageRoute = 
  | 'home'
  | 'boundary-restoration'
  | 'cadastral-status'
  | 'cadastral-subdivision'
  | 'reception-contact';

export interface SurveyServiceInfo {
  id: string;
  route: PageRoute;
  title: string;
  subtitle: string;
  icon: string;
  tagline: string;
  summary: string;
  whenNeeded: string[];
  benefits: string[];
  requiredDocs: string[];
  process: {
    step: number;
    title: string;
    description: string;
  }[];
  precautions?: string[];
  ctaText: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  location: string;
  surveyType: string;
  content: string;
  date: string;
  rating: number;
}

export interface BranchInfo {
  name: string;
  organization: string;
  address: string;
  roadAddress: string;
  jibunAddress: string;
  postalCode: string;
  phone: string;
  fax: string;
  hours: string;
  lunchTime: string;
  holidays: string;
  transportation: {
    bus: string[];
    car: string;
    parking: string;
  };
  onlineUrl: string;
  coordinates: {
    lat: number;
    lng: number;
  };
}
