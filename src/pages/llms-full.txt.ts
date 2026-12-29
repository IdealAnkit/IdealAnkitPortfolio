import { getCollection } from 'astro:content';
import { bio, site } from '../data/site';
import { projects } from '../data/projects';
import { stops, certs } from '../data/journey';
import { coaches } from '../data/skills';
import { services } from '../data/services';
import { faq } from '../data/faq';
import { roles } from '../data/roles';
import { abs } from '../lib/url';
export const GET = async () => {
  const posts = (await getCollection('blog')).sort((a, b) => +b.data.date - +a.data.date);
  const out = [
    `# Ankit Kumar (IdealAnkit): full site text\n\n${bio}\n\nSource: ${abs('/')}. Updated ${site.updated}.`,
    `## Questions and answers\n\n${faq.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n')}`,
    `## Roles\n\n${roles.map((r) => `- ${r.name}: ${r.text} See ${abs(r.href)}`).join('\n')}`,
    `## Journey\n\n${stops.map((s) => `- ${s.when}: ${s.title}, ${s.place}. ${s.text}${s.points ? ' ' + s.points.join(' ') : ''}`).join('\n')}`,
    `## Certificates\n\n${certs.map((c) => `- ${c.big ? c.big + ': ' : ''}${c.name}, ${c.issuer}, ${c.date}${c.note ? ` (${c.note.replace(/\.$/, '')})` : ''}${c.url ? `. Check it: ${c.url.startsWith('/') ? abs(c.url) : c.url}` : ''}`).join('\n')}`,
    `## Skills\n\n${coaches.map((c) => `### ${c.title}\n\n${c.skills.map((s) => `- ${s.name}: ${s.note}`).join('\n')}`).join('\n\n')}`,
    `## Services and starting prices\n\n${services.map((s) => `- ${s.title}: from ${s.inr} in India, ${s.usd} elsewhere. ${s.text} Includes: ${s.includes.join(', ')}.`).join('\n')}`,
    `## Projects\n\n${projects.map((p) => `### ${p.title}\n\n${p.summary}\n\n- Page: ${abs(`/projects/${p.slug}/`)}\n${p.live ? `- Live app: ${p.live}\n` : ''}- Source code: ${p.repo}\n- Built with: ${p.stack.join(', ')}\n\nWhy: ${p.problem}\n\nHow it works:\n\n${p.how.map((h, i) => `${i + 1}. ${h.step}: ${h.text}`).join('\n')}${(p.parts ?? []).map((x) => `\n\n#### ${x.title}\n\n${x.text.join('\n\n')}${x.code ? `\n\n\`\`\`${x.lang ?? 'text'}\n${x.code}\n\`\`\`` : ''}`).join('')}\n\nNotes:\n\n${p.notes.map((n) => `- ${n.title}: ${n.text}`).join('\n')}${p.caution ? `\n\nCaution: ${p.caution}` : ''}`).join('\n\n')}`,
    `## Articles\n\n${posts.map((p) => `### ${p.data.title}\n\nPublished ${p.data.date.toISOString().slice(0, 10)}, ${abs(`/blog/${p.id}/`)}\n\n${(p.body ?? '').replace(/^(#+) /gm, '##$1 ').replaceAll('](/', `](${site.url}/`)}`).join('\n\n')}`,
  ];
  return new Response(out.join('\n\n') + '\n');
};
