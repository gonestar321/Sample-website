
import { NavItem, CarouselImage, ServiceItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Speaking', path: '/speaking' },
  { label: 'Advisory', path: '/advisory' },
  { label: 'Media', path: '/media' },
  { label: 'Contact', path: '/contact' }
];

export const HERO_IMAGES: CarouselImage[] = [
  { url: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=1920', caption: 'Global Authority on AI' },
  { url: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=1920', caption: 'Top 50 Most Influential in Tech' },
  { url: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&q=80&w=1920', caption: 'Strategic Advisor to the Future' }
];

export const ABOUT_IMAGES: CarouselImage[] = [
  { url: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=1000', caption: 'Visionary Leadership' },
  { url: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=1000', caption: 'Strategic Digital Transformation' },
  { url: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1000', caption: 'Cultivating Talent & Innovation' }
];

export const SPEAKING_IMAGES: CarouselImage[] = [
  { url: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&q=80&w=1000', caption: 'World Economic Forum' },
  { url: 'https://images.unsplash.com/photo-1540575861501-7ad05a639b3a?auto=format&fit=crop&q=80&w=1000', caption: 'TEDx Global Series' },
  { url: 'https://images.unsplash.com/photo-1591115765373-520b7a21769b?auto=format&fit=crop&q=80&w=1000', caption: 'Google Leadership Summit' }
];

export const SERVICES: ServiceItem[] = [
  {
    title: 'AI Transformation',
    description: 'Guiding global enterprises through the complexities of AI adoption and digital maturity.',
    icon: 'Brain'
  },
  {
    title: 'Keynote Speaking',
    description: 'Inspiring audiences at world-class events including Davos, TEDx, and Google summits.',
    icon: 'Mic'
  },
  {
    title: 'Executive Advisory',
    description: 'Private strategic consulting for boards and C-level executives on disruptive technologies.',
    icon: 'TrendingUp'
  }
];

export const PARTNERS = [
  'Google', 'Microsoft', 'Citi', 'Deloitte', 'United Nations', 'Wired', 'Forbes'
];

export const MEDIA_MENTIONS = [
  { site: 'Forbes', title: 'The Future of AI Leadership', year: '2024' },
  { site: 'Wired', title: 'Why Strategy Trumps Technology', year: '2023' },
  { site: 'BBC', title: 'Automation and the Human Workforce', year: '2023' },
  { site: 'Bloomberg', title: 'Investing in the Age of Intelligence', year: '2024' }
];

export const ADVISORY_PILLARS = [
  { title: "Risk Mitigation", desc: "Navigating the legal and ethical minefields of rapid AI implementation." },
  { title: "Digital Maturity", desc: "Benchmarking and accelerating your organization's technological roadmap." },
  { title: "Operational Alpha", desc: "Identifying hidden efficiencies through hyper-automation and LLM integration." }
];
