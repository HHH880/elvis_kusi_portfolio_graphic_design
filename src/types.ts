export type CategoryType = 'all' | 'brand' | 'print' | 'digital';

export interface Project {
  id: string;
  tag: string;
  category: 'brand' | 'print' | 'digital';
  title: string;
  desc: string;
  client: string;
  year: string;
  role: string;
  img: string;
  aspectRatio?: '16/10' | '3/4' | '4/5';
  featured?: boolean;
}

export interface Service {
  num: string;
  title: string;
  desc: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
}

export interface Skill {
  name: string;
  percentage: number;
}

export interface ContactFormValues {
  name: string;
  email: string;
  service: string;
  message: string;
}
