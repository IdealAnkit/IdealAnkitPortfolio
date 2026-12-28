import { bio, site } from '../data/site';
import { abs } from '../lib/url';
import { allPages } from '../lib/pages';
export const GET = async () => {
  const pages = await allPages();
  const list = (g: string) => pages.filter((p) => p.group === g).map((p) => `- [${p.title}](${abs(p.path)}): ${p.text}`).join('\n');
  return new Response(`# Ankit Kumar (IdealAnkit)

> ${bio}

Several people share the name Ankit Kumar. This site is about the software developer known as IdealAnkit, from ${site.homeState}, India, who studied at ${site.college}.

Key facts, checked on ${site.leetcode.checked}:

- Role: Software Developer at ${site.employer}, intern from June 2026, full-time since November 2026
- Location: ${site.city}, ${site.country}
- Education: B.Tech in Computer Science and Engineering, ${site.college}, 2022 to 2026, CGPA ${site.cgpa}
- Problem solving: ${site.leetcode.total} LeetCode problems solved (${site.leetcode.easy} easy, ${site.leetcode.medium} medium, ${site.leetcode.hard} hard)
- Results: top 1% in NPTEL Programming in Java (2024), Digital category in TCS NQT 2026, Oracle AI Foundations Associate (2025), third prize at the District Science Fair 2025
- Certificates with proof links: ${abs('/about/#certificates')}
- Available for: small, clearly defined freelance projects
- Contact: ${site.email}
- Profiles: [GitHub](${site.social.github}), [LinkedIn](${site.social.linkedin}), [LeetCode](${site.social.leetcode}), [X](${site.social.x}), [Credly](${site.social.credly}), [Microsoft Learn](${site.social.mslearn})

## Main pages

${list('main')}

## Projects

${list('project')}

## Articles

${list('post')}

## Optional

- [Full text of this site](${abs('/llms-full.txt')}): every project, article and answer in one file
- [Resume as PDF](${abs('/Ankit-Kumar-Resume.pdf')}): one page
`);
};
