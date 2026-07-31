import { Project, Service, Testimonial, Skill } from '../types';

export const PROJECTS: Project[] = [
  {
    id: 'alumni-campaign',
    tag: 'Brand Identity',
    category: 'brand',
    title: 'Alumni Campaign',
    desc: 'A refined alumni visual identity built to celebrate legacy, pride, and community connection. The composition and palette were shaped to feel polished, timeless, and distinctly celebratory.',
    client: 'Alumni Relations',
    year: '2025',
    role: 'Lead Brand Designer',
    img: 'https://raw.githubusercontent.com/HHH880/portfolio_graphic_Design/main/DONE/ALUMNI.jpg',
    aspectRatio: '16/10',
    featured: true
  },
  {
    id: 'poster-series',
    tag: 'Digital Design',
    category: 'digital',
    title: 'Digital Poster Series',
    desc: 'A bold set of digital posters designed for modern storytelling and strong visual impact. The pieces balance typography, spacing, and contrast to make each message feel sharp and contemporary.',
    client: 'Creative Studio',
    year: '2025',
    role: 'Visual Designer',
    img: 'https://raw.githubusercontent.com/HHH880/portfolio_graphic_Design/main/DONE/2%20copy.jpg',
    aspectRatio: '3/4',
    featured: true
  },
  {
    id: 'book-design',
    tag: 'Print / Editorial',
    category: 'print',
    title: 'Editorial Book Layout',
    desc: 'A carefully composed book layout that highlights typographic clarity, rhythm, and thoughtful pacing. Designed to give the text and imagery room to breathe while keeping the reading experience elegant.',
    client: 'Editorial House',
    year: '2024',
    role: 'Layout & Typography Designer',
    img: 'https://raw.githubusercontent.com/HHH880/portfolio_graphic_Design/main/DONE/BOOK%20copy.jpg',
    aspectRatio: '4/5'
  },
  {
    id: 'decor-collection',
    tag: 'Brand Identity',
    category: 'brand',
    title: 'Decor Collection Identity',
    desc: 'A warm and distinctive visual identity for a decor collection rooted in texture, comfort, and modern lifestyle aesthetics. Expressive yet restrained branding for premium visual presence.',
    client: 'Decor Studio',
    year: '2024',
    role: 'Brand Designer',
    img: 'https://raw.githubusercontent.com/HHH880/portfolio_graphic_Design/main/DONE/DECOR%20copy.jpg',
    aspectRatio: '4/5'
  },
  {
    id: 'visual-system',
    tag: 'Digital Design',
    category: 'digital',
    title: 'Visual System & Media',
    desc: 'A polished visual identity concept designed to feel fresh, flexible, and culturally resonant across digital promotional campaigns and social touchpoints.',
    client: 'Studio North',
    year: '2024',
    role: 'Visual Designer',
    img: 'https://raw.githubusercontent.com/HHH880/portfolio_graphic_Design/main/DONE/DESIGN%20copy.jpg',
    aspectRatio: '4/5'
  },
  {
    id: 'packaging-concept',
    tag: 'Print / Packaging',
    category: 'print',
    title: 'Packaging Concept',
    desc: 'A packaging concept designed to communicate quality, elegance, and narrative through form and finish. Focuses on a premium tactile presentation.',
    client: 'Packaging Lab',
    year: '2026',
    role: 'Packaging Designer',
    img: 'https://raw.githubusercontent.com/HHH880/portfolio_graphic_Design/main/DONE/Regular.jpg',
    aspectRatio: '3/4'
  },
  {
    id: 'campaign-visuals',
    tag: 'Brand Identity',
    category: 'brand',
    title: 'Campaign Visual System',
    desc: 'A versatile campaign visual system created to support a strong brand story with consistency and impact. Combines bold imagery and refined typography.',
    client: 'Campaign Team',
    year: '2026',
    role: 'Brand Designer',
    img: 'https://raw.githubusercontent.com/HHH880/portfolio_graphic_Design/main/DONE/1%20copy.jpg',
    aspectRatio: '16/10',
    featured: true
  },
  {
    id: 'boa-me-branding',
    tag: 'Brand Identity',
    category: 'brand',
    title: 'Boa-Me Branding System',
    desc: 'A compact branding system shaped around clarity, elegance, and memorable visual rhythm. Designed to feel confident, contemporary, and easy to extend.',
    client: 'Boa-Me Studio',
    year: '2026',
    role: 'Brand Designer',
    img: 'https://raw.githubusercontent.com/HHH880/portfolio_graphic_Design/main/DONE/BOA-ME%20copy.jpg',
    aspectRatio: '3/4'
  },
  {
    id: 'mk1-visuals',
    tag: 'Digital Design',
    category: 'digital',
    title: 'Mk#1 Visual Composition',
    desc: 'A striking digital composition built around bold contrast and modern layout rhythm. Designed to look energetic and polished while communicating key messaging.',
    client: 'Mk#1',
    year: '2024',
    role: 'Visual Designer',
    img: 'https://raw.githubusercontent.com/HHH880/portfolio_graphic_Design/main/DONE/MK%231.jpg',
    aspectRatio: '4/5'
  },
  {
    id: 'mothers-day-print',
    tag: 'Print / Editorial',
    category: 'print',
    title: "Mother's Day Print Series",
    desc: 'A heartfelt print piece designed to feel warm, celebratory, and refined. Uses gentle hierarchy and thoughtful spacing to elevate the emotional tone.',
    client: 'Seasonal Studio',
    year: '2025',
    role: 'Print Designer',
    img: 'https://raw.githubusercontent.com/HHH880/portfolio_graphic_Design/main/DONE/MOTHER%20DAY%20COMPPSA%20copy.jpg',
    aspectRatio: '3/4'
  },
  {
    id: 'solo-project',
    tag: 'Brand Identity',
    category: 'brand',
    title: 'Solo Brand Identity',
    desc: 'A personal brand concept combining minimal styling with strong visual confidence. Explores a simple yet memorable identity.',
    client: 'Independent Project',
    year: '2026',
    role: 'Brand Designer',
    img: 'https://raw.githubusercontent.com/HHH880/portfolio_graphic_Design/main/DONE/SOLO.jpg',
    aspectRatio: '3/4'
  },
  {
    id: 'teein-design',
    tag: 'Digital Design',
    category: 'digital',
    title: 'Teein Digital Experience',
    desc: 'A digital graphic concept tuned for visual impact and straightforward communication. Balances modern graphics with a calm editorial feel.',
    client: 'Teein',
    year: '2026',
    role: 'Digital Designer',
    img: 'https://raw.githubusercontent.com/HHH880/portfolio_graphic_Design/main/DONE/teein.jpg',
    aspectRatio: '4/5'
  },
  {
    id: 'vote-yes-campaign',
    tag: 'Print / Campaign',
    category: 'print',
    title: 'Vote Yes Campaign Poster',
    desc: 'A campaign visual created to be bold, direct, and highly shareable. Uses strong contrast and clear messaging to stand out quickly.',
    client: 'Campaign Team',
    year: '2026',
    role: 'Campaign Designer',
    img: 'https://raw.githubusercontent.com/HHH880/portfolio_graphic_Design/main/DONE/VOTE%20YES%20copy.jpg',
    aspectRatio: '4/5'
  },
  {
    id: 'financial-brochure',
    tag: 'Print / Editorial',
    category: 'print',
    title: 'Financial Services Collateral',
    desc: 'Data-rich corporate communication collateral created with high legibility, clean charts, and authoritative editorial layout.',
    client: 'FinCorp Ghana',
    year: '2025',
    role: 'Graphic Designer',
    img: 'https://raw.githubusercontent.com/HHH880/portfolio_graphic_Design/main/DONE/FINAN%20copy.jpg',
    aspectRatio: '3/4'
  },
  {
    id: 'intent-brand',
    tag: 'Brand Identity',
    category: 'brand',
    title: 'Intent Lifestyle Identity',
    desc: 'Complete logo suite, color strategy, and brand guide for modern lifestyle identity application.',
    client: 'Intent Co',
    year: '2025',
    role: 'Creative Director',
    img: 'https://raw.githubusercontent.com/HHH880/portfolio_graphic_Design/main/DONE/INTENT%20copy.jpg',
    aspectRatio: '3/4'
  }
];

export const SERVICES: Service[] = [
  {
    num: '01',
    title: 'Brand & Visual Identity',
    desc: 'Logo systems, comprehensive brand guidelines, color strategy, typography pairing, and complete visual identity architecture.'
  },
  {
    num: '02',
    title: 'Print & Editorial Design',
    desc: 'Magazines, coffee-table books, brochures, event print collateral, and packaging — engineered for high tactile impact.'
  },
  {
    num: '03',
    title: 'UI/UX & Digital Product Design',
    desc: 'User interfaces, mobile and web apps, digital posters, and interactive campaign assets crafted with precision.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    quote: 'Elvis brought our brand to life in a way we never imagined possible. The identity he created resonated so deeply with our customers that we saw a 40% uplift in brand recognition within three months of launch.',
    name: 'Abena Owusu',
    role: 'Founder',
    company: 'Solenne Parfumerie'
  },
  {
    id: '2',
    quote: 'The editorial system Elvis designed for Harmattan has elevated everything about how we publish. Readers have commented specifically on how beautiful and readable our layouts are.',
    name: 'Kwame Asante',
    role: 'Editor-in-Chief',
    company: 'Harmattan Magazine'
  },
  {
    id: '3',
    quote: 'Working with Elvis felt effortless. He understood our product vision immediately, and the UI he delivered was not just beautiful — it was intuitive and impeccably structured.',
    name: 'Daniel Mensah',
    role: 'CTO',
    company: 'Kente Finance'
  }
];

export const SKILLS: Skill[] = [
  { name: 'Brand Identity', percentage: 95 },
  { name: 'Print & Editorial', percentage: 92 },
  { name: 'Typography & Layout', percentage: 94 },
  { name: 'UI / UX Design', percentage: 88 },
  { name: 'Art Direction', percentage: 90 },
  { name: 'Packaging Design', percentage: 83 }
];

export const SOFTWARE_TOOLS = [
  'Adobe Illustrator',
  'InDesign',
  'Photoshop',
  'Figma',
  'After Effects',
  'Framer',
  'Procreate',
  'Lightroom'
];

export const SPECIALIZATIONS = [
  'Logo Systems',
  'Brand Guidelines',
  'Grid Systems',
  'Color Theory',
  'Editorial Pacing',
  'Photo Direction',
  'Wireframing',
  'Prototyping'
];
