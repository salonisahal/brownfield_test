import { CollaborationCard, Feature, Testimonial, PricingPlan, ResourceLink, CompanyValue } from '../types';

export const collaborationCards: CollaborationCard[] = [
  { id: 'c1', title: 'Unified Workspace', subtitle: 'Teams align in real time' },
  { id: 'c2', title: 'Instant Insights', subtitle: 'Live engagement dashboards' },
  { id: 'c3', title: 'Secure Channels', subtitle: 'Enterprise-grade access' },
  { id: 'c4', title: 'AI Guidance', subtitle: 'Recommendations on demand' },
  { id: 'c5', title: 'Workflow Sync', subtitle: 'Automate every touchpoint' },
];

export const features: Feature[] = [
  {
    id: 'f1',
    title: 'Analytics',
    description: 'Reporting and engagement metrics that reveal growth opportunities.',
    icon: 'analytics',
  },
  {
    id: 'f2',
    title: 'Community',
    description: 'Stronger customer relationships through unified engagement.',
    icon: 'groups',
  },
  {
    id: 'f3',
    title: 'Automation',
    description: 'Workflow automation that keeps teams aligned and fast.',
    icon: 'automation',
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Avery Coleman',
    company: 'Orbit Financial',
    rating: 5,
    quote: 'Circle helped us triple engagement in weeks with confident reporting.',
  },
  {
    id: 't2',
    name: 'Renee Patel',
    company: 'Northwind Labs',
    rating: 5,
    quote: 'The automation flows reduced manual work and improved response times.',
  },
  {
    id: 't3',
    name: 'Kai Wallace',
    company: 'Lumen Analytics',
    rating: 4,
    quote: 'A premium product with the support team to back it up.',
  },
  {
    id: 't4',
    name: 'Sofia Chen',
    company: 'Vertex AI',
    rating: 5,
    quote: 'The dashboards are clear, fast, and easy for execs to trust.',
  },
];

export const pricingPlans: PricingPlan[] = [
  {
    id: 'p1',
    name: 'Starter',
    price: 'Free',
    highlight: false,
    features: ['Basic analytics', 'Community threads', 'Email support'],
  },
  {
    id: 'p2',
    name: 'Professional',
    price: '$29/month',
    highlight: true,
    features: ['Advanced reporting', 'Automation workflows', 'Priority support'],
  },
  {
    id: 'p3',
    name: 'Enterprise',
    price: 'Custom',
    highlight: false,
    features: ['Dedicated success team', 'Custom integrations', 'Enterprise security'],
  },
];

export const resources: ResourceLink[] = [
  { id: 'r1', title: 'Playbooks', description: 'Best-practice engagement guides.' },
  { id: 'r2', title: 'Case Studies', description: 'Success stories from fintech leaders.' },
  { id: 'r3', title: 'API Docs', description: 'Developer-friendly integration docs.' },
  { id: 'r4', title: 'Webinars', description: 'Live sessions with product experts.' },
];

export const companyValues: CompanyValue[] = [
  { id: 'v1', title: 'Trust', description: 'Security-first practices in every workflow.' },
  { id: 'v2', title: 'Speed', description: 'Fast, scalable infrastructure built for growth.' },
  { id: 'v3', title: 'Clarity', description: 'Actionable analytics in every report.' },
];
