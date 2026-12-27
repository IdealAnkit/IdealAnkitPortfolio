import { abs, isPreview } from '../lib/url';
// Everyone may read everything, search engines and AI assistants included.
export const GET = () => new Response(isPreview ? 'User-agent: *\nAllow: /\n' : `User-agent: *\nAllow: /\n\nSitemap: ${abs('/sitemap.xml')}\n`);
