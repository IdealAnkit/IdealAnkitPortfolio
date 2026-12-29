import { getCollection } from 'astro:content';
import { projects } from '../data/projects';
import { site } from '../data/site';

export interface Page { path: string; title: string; text: string; modified: string; image?: string; group: 'main' | 'project' | 'post' }

/** Every public page, used by the sitemap, llms.txt and the search submission step. */
export const allPages = async (): Promise<Page[]> => {
  const posts = (await getCollection('blog')).sort((a, b) => +b.data.date - +a.data.date);
  const iso = (d: Date) => d.toISOString().slice(0, 10);
  return [
    { path: '/', title: 'Home', text: 'Who Ankit Kumar is, live projects, skills, journey and common questions.', modified: site.updated, image: '/ankit-kumar.jpg', group: 'main' },
    { path: '/about/', title: 'About Ankit Kumar', text: 'Facts, education, work history, LeetCode count and certificates.', modified: site.updated, image: '/ankit-kumar.jpg', group: 'main' },
    { path: '/projects/', title: 'Projects', text: `All ${projects.length} projects, with live links and source code.`, modified: site.updated, image: '/og/projects.png', group: 'main' },
    { path: '/services/', title: 'Services and prices', text: 'What Ankit builds for clients, starting prices and how a project runs.', modified: site.updated, image: '/og/services.png', group: 'main' },
    { path: '/resume/', title: 'Resume', text: 'Experience, projects, skills and education on one page.', modified: site.updated, image: '/og/resume.png', group: 'main' },
    { path: '/blog/', title: 'Writing', text: 'Articles on AI, machine learning, web development and hosting.', modified: iso(posts[0].data.updated ?? posts[0].data.date), image: '/og/blog.png', group: 'main' },
    { path: '/contact/', title: 'Contact', text: 'Message form, email, WhatsApp and LinkedIn.', modified: site.updated, image: '/og/contact.png', group: 'main' },
    { path: '/hi/', title: 'अंकित कुमार (Hindi)', text: 'A short version of this site in Hindi.', modified: site.updated, image: '/og/hi.png', group: 'main' },
    ...projects.map((p) => ({ path: `/projects/${p.slug}/`, title: p.title, text: p.summary, modified: p.updated ?? site.updated, image: `/og/${p.slug}.png`, group: 'project' as const })),
    ...posts.map((p) => ({ path: `/blog/${p.id}/`, title: p.data.title, text: p.data.description, modified: iso(p.data.updated ?? p.data.date), image: `/og/${p.id}.png`, group: 'post' as const })),
  ];
};
