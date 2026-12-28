import type { Timestamp } from 'firebase/firestore';

export const STUDIO_CONTACT = {
  brandName: 'Azher Ali Studio',
  ownerName: 'Muhammad Azhar Ali',
  title: 'Professional Web Designer & WordPress Developer',
  tagline: 'Design • Develop • Grow',
  location: 'Karachi, Pakistan',
  websiteDisplay: 'www.azherali.com',
  websiteUrl: 'https://www.azherali.com',
  whatsappDisplay: '0333-3356548',
  whatsappIntl: '923333356548',
  adminEmail: 'shariqanispk@gmail.com',
  defaultPortraitPath: './assets/aistudio/azhar_portrait_cutout.png',
} as const;

export const SERVICE_OPTIONS = [
  'WordPress Web Design',
  'E-Commerce Websites',
  'Graphic Design',
  'Business Cards',
  'Hotel & Restaurant Menus',
  'SEO & Website Audit',
] as const;

export type ServiceOption = (typeof SERVICE_OPTIONS)[number];

export const BUDGET_OPTIONS = [
  'Starter Plan (Rs. 30,000)',
  'Business Plan (Rs. 55,000)',
  'Premium Plan (Rs. 99,000)',
  'Custom Quote',
] as const;

export type BudgetOption = (typeof BUDGET_OPTIONS)[number];

export type EnquiryStatus = 'new' | 'contacted' | 'quoted' | 'closed';
export type ProjectTheme = 'rose' | 'amber' | 'emerald' | 'slate';

export interface EnquiryRecord {
  id: string;
  ownerId: string;
  fullName: string;
  businessName: string;
  email: string;
  whatsappNumber: string;
  requestedService: ServiceOption;
  budget: BudgetOption;
  details: string;
  status: EnquiryStatus;
  adminNote: string;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

export interface PortfolioProjectRecord {
  id: string;
  title: string;
  category: string;
  description: string;
  liveUrl: string;
  previewImageUrl: string;
  theme: ProjectTheme;
  sortOrder: number;
  isPublished: boolean;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

export interface TestimonialRecord {
  id: string;
  quote: string;
  clientName: string;
  clientRole: string;
  avatarUrl?: string;
  rating?: number;
  isSample: boolean;
  isPublished: boolean;
  sortOrder: number;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

export interface StudioProfileRecord {
  portraitUrl: string;
  facebookUrl: string;
  instagramUrl: string;
  linkedinUrl: string;
  youtubeUrl: string;
  updatedAt?: Timestamp | null;
}

export const DEFAULT_PROJECTS: PortfolioProjectRecord[] = [
  {
    id: 'default-horain-beauty',
    title: 'Horain Beauty Parlour',
    category: 'Beauty Salon Website',
    description:
      'Responsive salon showcase highlighting bridal services, beauty packages, and direct booking inquiries.',
    liveUrl: 'https://horainbeautyparlour.netlify.app',
    previewImageUrl: '',
    theme: 'rose',
    sortOrder: 1,
    isPublished: true,
  },
  {
    id: 'default-chef-shagufta',
    title: 'Chef Shagufta Culinary Hub',
    category: 'Restaurant & Culinary Website',
    description:
      'Warm hospitality website designed to present signature dishes, menu offerings, and order contact flows.',
    liveUrl: 'https://chef-shagufta-culinary-hub.lovable.app',
    previewImageUrl: '',
    theme: 'amber',
    sortOrder: 2,
    isPublished: true,
  },
  {
    id: 'default-najlas-beauty',
    title: "Najla's Beauty Haven",
    category: 'Beauty & Skincare Website',
    description:
      'Calm, modern beauty haven website crafted for effortless browsing on mobile and desktop devices.',
    liveUrl: 'https://najlas-beauty-haven.lovable.app',
    previewImageUrl: '',
    theme: 'emerald',
    sortOrder: 3,
    isPublished: true,
  },
  {
    id: 'default-azher-portfolio',
    title: 'Azher Ali Main Portfolio',
    category: 'Studio Portfolio Website',
    description:
      'Official digital home of Azher Ali Studio showcasing services, packages, and web design capabilities.',
    liveUrl: 'https://www.azherali.com',
    previewImageUrl: '',
    theme: 'slate',
    sortOrder: 4,
    isPublished: true,
  },
];

export const DEFAULT_TESTIMONIALS: TestimonialRecord[] = [
  {
    id: 'sample-testimonial-1',
    quote:
      'Azher Ali Studio did an excellent job creating our salon website. The design looks beautiful, works perfectly on mobile, and makes it easy for customers to explore our services and contact us. Highly recommended!',
    clientName: 'Samina Ahmed',
    clientRole: 'Beauty & Salon',
    avatarUrl: './assets/aistudio/Elegant_Green-Ring_Profile_Portrait_7a6202a7.png',
    isSample: true,
    isPublished: true,
    sortOrder: 1,
  },
  {
    id: 'sample-testimonial-2',
    quote:
      'Very professional and creative work! Our new restaurant website gives our business a stronger online presence. The ordering experience is simple, and the website looks great on both mobile and desktop.',
    clientName: 'Khalid Khan',
    clientRole: 'Restaurant & Food Delivery',
    avatarUrl: './assets/aistudio/khalid_khan_avatar.png',
    isSample: true,
    isPublished: true,
    sortOrder: 2,
  },
  {
    id: 'sample-testimonial-3',
    quote:
      'I wanted a modern website to present my business professionally. Azher Ali Studio understood my requirements and delivered a clean, responsive design. Communication was smooth, and the overall experience was excellent.',
    clientName: 'Geti Ara Begum',
    clientRole: 'Corporate & Business Website',
    avatarUrl: './assets/aistudio/geti_ara_begum_avatar.png',
    isSample: true,
    isPublished: true,
    sortOrder: 3,
  },
];

export const DEFAULT_STUDIO_PROFILE: StudioProfileRecord = {
  portraitUrl: '',
  facebookUrl: '',
  instagramUrl: '',
  linkedinUrl: '',
  youtubeUrl: '',
};

export interface PricingPlan {
  id: string;
  name: string;
  subtitle: string;
  priceLabel: string;
  budgetValue: BudgetOption;
  ctaLabel: string;
  popular?: boolean;
  features: string[];
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter Plan',
    subtitle: 'Perfect for small businesses',
    priceLabel: 'Rs. 30,000',
    budgetValue: 'Starter Plan (Rs. 30,000)',
    ctaLabel: 'Get Started',
    features: [
      'Professional responsive website',
      'Modern design',
      'Basic SEO setup',
      'Contact form',
      'Mobile-friendly layout',
      'WhatsApp integration',
    ],
  },
  {
    id: 'business',
    name: 'Business Plan',
    subtitle: 'For growing businesses',
    priceLabel: 'Rs. 55,000',
    budgetValue: 'Business Plan (Rs. 55,000)',
    ctaLabel: 'Choose This Plan',
    popular: true,
    features: [
      'Everything in Starter',
      'Advanced website sections',
      'Social media integration',
      'Enhanced SEO setup',
      'Premium design',
      'Priority support',
    ],
  },
  {
    id: 'premium',
    name: 'Premium Plan',
    subtitle: 'For established brands and online sellers',
    priceLabel: 'Rs. 99,000',
    budgetValue: 'Premium Plan (Rs. 99,000)',
    ctaLabel: 'Contact Us',
    features: [
      'Fully functional e-commerce website',
      'Product management',
      'Shopping cart and checkout',
      'Payment integration (subject to provider availability)',
      'Custom features',
      'Priority support',
    ],
  },
];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${STUDIO_CONTACT.whatsappIntl}?text=${encodeURIComponent(message)}`;
}
