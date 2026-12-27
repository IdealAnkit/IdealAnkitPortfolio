export interface Service {
  id: string;
  title: string;
  text: string;
  includes: string[];
  inr: string;
  usd: string;
  priceINR: number;
  proof?: { slug: string; label: string };
}

export const services: Service[] = [
  {
    id: 'website',
    title: 'Business website or landing page',
    text: 'A fast site that explains what you do and makes it easy to contact you.',
    includes: ['Works on every phone', 'Contact form or WhatsApp button', 'Set up for Google search'],
    inr: '₹5,000', usd: '$100', priceINR: 5000,
  },
  {
    id: 'webapp',
    title: 'Full-stack web app',
    text: 'Dashboards, internal tools and customer portals, from database to screen.',
    includes: ['React with Node.js or FastAPI', 'Sign-in and user roles', 'Your data in a proper database'],
    inr: '₹12,000', usd: '$250', priceINR: 12000,
    proof: { slug: 'erp-graph-explorer', label: 'See ERP Graph Explorer' },
  },
  {
    id: 'ai',
    title: 'AI assistant or document search',
    text: 'A chatbot that answers from your own PDFs and pages, and shows its source.',
    includes: ['Answers with page numbers', 'Says "not found" instead of guessing', 'Usage limits to control cost'],
    inr: '₹10,000', usd: '$200', priceINR: 10000,
    proof: { slug: 'cortexai-agent', label: 'See CortexAI Agent' },
  },
  {
    id: 'api',
    title: 'Backend API or integration',
    text: 'Connect the tools you already use, or give your app a reliable server.',
    includes: ['REST or real-time APIs', 'Database design', 'Links to services such as WhatsApp'],
    inr: '₹4,000', usd: '$80', priceINR: 4000,
    proof: { slug: 'world-chat', label: 'See World Chat' },
  },
  {
    id: 'mobile',
    title: 'Mobile app',
    text: 'One React Native codebase for Android and iOS.',
    includes: ['Works offline where it should', 'Notifications', 'Connected to your API'],
    inr: '₹15,000', usd: '$300', priceINR: 15000,
    proof: { slug: 'timekeeper', label: 'See TimeKeeper' },
  },
  {
    id: 'deploy',
    title: 'Deployment and server help',
    text: 'Your app works on your laptop. This gets it online with a domain and SSL.',
    includes: ['Docker and Nginx on Ubuntu servers', 'AWS, your own server or free hosting', 'Automatic deploys from GitHub'],
    inr: '₹3,000', usd: '$60', priceINR: 3000,
    proof: { slug: 'mynotes', label: 'See MyNotes' },
  },
];
