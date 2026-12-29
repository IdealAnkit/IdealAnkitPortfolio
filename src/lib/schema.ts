import { site, bio } from '../data/site';
import { certs } from '../data/journey';
import { services } from '../data/services';
import type { Project } from '../data/projects';
import type { QA } from '../data/faq';
import { abs } from './url';

// Google wants a time and a time zone with every date. India is 5 hours 30 minutes ahead of UTC.
const stamp = (day: string) => `${day}T00:00:00+05:30`;

const PERSON = abs('/#person');
const WEBSITE = abs('/#website');

export const person = () => ({
  '@type': 'Person',
  '@id': PERSON,
  name: site.name,
  alternateName: [site.handle, 'Ideal Ankit', site.nameHi],
  givenName: 'Ankit',
  familyName: 'Kumar',
  url: site.url + '/',
  image: { '@type': 'ImageObject', url: abs('/ankit-kumar.jpg'), width: 1200, height: 1200, caption: 'Ankit Kumar, software developer' },
  description: bio,
  jobTitle: 'Software Developer',
  email: 'mailto:' + site.email,
  worksFor: { '@type': 'Organization', name: site.employer },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: site.college,
    address: { '@type': 'PostalAddress', addressLocality: 'Purnea', addressRegion: 'Bihar', addressCountry: 'IN' },
  },
  address: { '@type': 'PostalAddress', addressLocality: site.city, addressCountry: 'IN' },
  nationality: { '@type': 'Country', name: 'India' },
  knowsLanguage: ['en', 'hi'],
  knowsAbout: [
    'Software development', 'Full-stack web development', 'Artificial intelligence', 'Machine learning', 'Generative AI',
    'Retrieval-augmented generation', 'AI agents', 'Agentic AI', 'LangGraph', 'React', 'React Native', 'Python', 'FastAPI', 'Node.js', 'PostgreSQL',
    'Computer vision', 'PyTorch', 'Docker', 'Amazon Web Services', 'Ubuntu Linux',
  ],
  hasOccupation: {
    '@type': 'Occupation',
    name: 'Software Developer',
    occupationLocation: { '@type': 'Country', name: 'India' },
    skills: 'React, React Native, Python, FastAPI, Node.js, PostgreSQL, RAG, AI agents, PyTorch, Docker, AWS, Ubuntu Linux',
  },
  hasCredential: certs.filter((c) => c.kind !== 'award' || c.proof === 'NPTEL' || c.proof === 'Oracle').map((c) => ({
    '@type': 'EducationalOccupationalCredential',
    name: c.name,
    dateCreated: c.iso,
    recognizedBy: { '@type': 'Organization', name: c.issuer },
    ...(c.url ? { url: c.url.startsWith('/') ? abs(c.url) : c.url } : {}),
  })),
  award: ['Top 1% in NPTEL Programming in Java, 2024', 'Qualified for the Digital category, TCS National Qualifier Test 2026', 'Third prize, District Science Fair 2025, Purnea'],
  sameAs: Object.values(site.social),
});

export const website = () => ({
  '@type': 'WebSite',
  '@id': WEBSITE,
  url: site.url + '/',
  name: 'Ankit Kumar',
  alternateName: ['IdealAnkit', 'idealankit.me'],
  description: `Portfolio of ${site.name}, ${site.role}.`,
  inLanguage: ['en', 'hi'],
  publisher: { '@id': PERSON },
});

export const profilePage = (path: string, title: string) => ({
  '@type': 'ProfilePage',
  '@id': abs(path) + '#page',
  url: abs(path),
  name: title,
  dateModified: stamp(site.updated),
  mainEntity: { '@id': PERSON },
  isPartOf: { '@id': WEBSITE },
});

export const crumbs = (items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [{ name: 'Home', path: '/' }, ...items].map((c, i) => ({
    '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.path),
  })),
});

export const faqPage = (items: QA[], path: string) => ({
  '@type': 'FAQPage',
  '@id': abs(path) + '#faq',
  mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

export const projectList = (items: Project[]) => ({
  '@type': 'ItemList',
  name: 'Projects by Ankit Kumar',
  numberOfItems: items.length,
  itemListElement: items.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.title, url: abs(`/projects/${p.slug}/`) })),
});

export const projectSchema = (p: Project) => {
  const path = `/projects/${p.slug}/`;
  const common = {
    name: p.title,
    description: p.summary,
    author: { '@id': PERSON },
    creator: { '@id': PERSON },
    dateCreated: String(p.year),
    ...(p.updated ? { dateModified: stamp(p.updated) } : {}),
    keywords: p.keywords.join(', '),
    image: abs(`/og/${p.slug}.png`),
    mainEntityOfPage: abs(path),
  };
  const code = {
    '@type': 'SoftwareSourceCode', '@id': abs(path) + '#code', ...common,
    codeRepository: p.repo, programmingLanguage: p.stack.filter((s) => ['Python', 'TypeScript', 'JavaScript', 'PHP', 'C', 'React', 'Node.js'].includes(s)),
  };
  if (!p.live) return [code];
  return [
    code,
    {
      '@type': 'WebApplication', '@id': abs(path) + '#app', ...common, url: p.live,
      applicationCategory: 'WebApplication', operatingSystem: 'Any', browserRequirements: 'A modern web browser',
      offers: { '@type': 'Offer', price: 0, priceCurrency: 'INR' },
    },
  ];
};

export const serviceSchema = () => ({
  '@type': 'ProfessionalService',
  '@id': abs('/services/#business'),
  name: 'IdealAnkit software development',
  url: abs('/services/'),
  image: abs('/og/services.png'),
  description: 'Websites, web apps, AI assistants, APIs, mobile apps and deployment help by Ankit Kumar.',
  founder: { '@id': PERSON },
  email: site.email,
  telephone: site.phone,
  priceRange: '₹3,000 and up',
  areaServed: ['India', 'Worldwide'],
  address: { '@type': 'PostalAddress', addressLocality: site.city, addressCountry: 'IN' },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Services',
    itemListElement: services.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.title, description: s.text, provider: { '@id': PERSON } },
      priceSpecification: { '@type': 'PriceSpecification', minPrice: s.priceINR, priceCurrency: 'INR' },
    })),
  },
});

export const article = (a: { title: string; description: string; path: string; date: Date; updated?: Date; image: string; tags: string[]; words: number }) => ({
  '@type': 'BlogPosting',
  '@id': abs(a.path) + '#post',
  headline: a.title,
  description: a.description,
  image: abs(a.image),
  datePublished: stamp(a.date.toISOString().slice(0, 10)),
  dateModified: stamp((a.updated ?? a.date).toISOString().slice(0, 10)),
  author: { '@id': PERSON },
  publisher: { '@id': PERSON },
  mainEntityOfPage: abs(a.path),
  isPartOf: { '@id': WEBSITE },
  keywords: a.tags.join(', '),
  wordCount: a.words,
  inLanguage: 'en',
});

export const graph = (...nodes: object[]) => ({ '@context': 'https://schema.org', '@graph': nodes.flat() });
