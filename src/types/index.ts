export interface CollaborationCard {
  id: string;
  title: string;
  subtitle: string;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: 'analytics' | 'groups' | 'automation';
}

export interface Testimonial {
  id: string;
  name: string;
  company: string;
  rating: number;
  quote: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  highlight: boolean;
  features: string[];
}

export interface ResourceLink {
  id: string;
  title: string;
  description: string;
}

export interface CompanyValue {
  id: string;
  title: string;
  description: string;
}
