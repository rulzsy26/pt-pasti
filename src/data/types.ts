export interface ServiceDetail {
  slug: string;
  title: string;
  summary: string;
  overview: string;
  scope: string[];
  process: { title: string; text: string }[];
  deliverables: string[];
}
export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  expertise: string[];
}
export interface Testimonial {
  quote: string;
  name: string;
  company: string;
}
export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  readingMinutes: number;
  body: string[];
}
