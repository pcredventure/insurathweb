export interface InsuranceProduct {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  icon: string;
  features: string[];
  benefits: string[];
  coverage: string[];
  // Removed premium field - focus on content and lead generation
  category: 'health' | 'life' | 'car' | 'bike' | 'travel' | 'business';
  isPopular?: boolean;
  rating: number;
  reviews: number;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: string;
  publishedAt: string;
  category: string;
  tags: string[];
  image: string;
  readTime: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  image: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  linkedin?: string;
  email?: string;
}

export interface LeadFormData {
  name: string;
  email: string;
  phone: string;
  insuranceType: string;
  message: string;
  source: string;
}

export interface ContactInfo {
  phone: string;
  email: string;
  address: string;
  whatsapp: string;
  officeHours: string;
}

export interface Partner {
  id: string;
  name: string;
  logo: string;
  website: string;
}

export interface Stat {
  id: string;
  value: string;
  label: string;
  icon: string;
}
