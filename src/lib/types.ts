export interface CasinoBonus {
  headline: string;
  matchPercent: number;
  maxAmount: string;
  freeSpins: number;
  wagering: string;
  minDeposit: string;
  code: string | null;
}

export interface Casino {
  id: string;
  slug: string;
  name: string;
  initials: string;
  gradient: string;
  logo?: string;
  rating: number;
  reviews: number;
  established: number;
  license: string;
  payoutTime: string;
  gameCount: number;
  bonus: CasinoBonus;
  features: string[];
  paymentMethods: string[];
  pros: string[];
  cons: string[];
  summary: string;
  ctaUrl: string;
  featured: boolean;
  editorsChoice: boolean;
}

export interface PaymentMethod {
  id: string;
  name: string;
  initials: string;
  type: string;
  deposit: string;
  withdrawal: string;
}

export interface Guide {
  slug: string;
  title: string;
  excerpt: string;
  icon: string;
  readingTime: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  category: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  readingTime: string;
  author: string;
  paragraphs: string[];
}

export interface SiteConfig {
  name: string;
  domain: string;
  tagline: string;
  description: string;
  locale: string;
  country: string;
  email: string;
  minAge: number;
}

export interface SiteData {
  site: SiteConfig;
  casinos: Casino[];
  paymentMethods: PaymentMethod[];
  guides: Guide[];
  faqs: FaqItem[];
  blogPosts: BlogPost[];
}
