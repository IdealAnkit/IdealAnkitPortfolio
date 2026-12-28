# idealankit.me

Source of [idealankit.me](https://idealankit.me), the portfolio of Ankit Kumar (IdealAnkit), software developer and AI engineer from Bihar, India.

The site is a train journey: a station signboard you can drive a train past, a departures board of projects, skills as coaches, a route map for the career so far, an enquiry counter that answers questions, and a ticket for a contact form.

## How it is built

- [Astro](https://astro.build) turns everything into plain HTML files. There is no server.
- TypeScript, SVG and CSS draw and move the scenery. No animation library.
- Hosted free on GitHub Pages. A push to `main` builds and publishes the site.

## Run it

Needs Node.js 22 or newer.

```bash
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Local site that updates while you edit |
| `npm run build` | Builds the site into `dist/` |
| `npm run check` | Looks for broken links, missing titles and faulty structured data (build first) |
| `npm run fonts` | Remakes the small font files. Run after changing Hindi text |
| `npm run og` | Redraws share images. Run after changing a title. Needs Google Chrome |
| `npm run icons` | Makes the site icons from the portrait. Run after changing the photo |

## Where to change things

| To change | Edit |
| --- | --- |
| Name, email, links, LeetCode count | `src/data/site.ts` |
| Projects | `src/data/projects.ts`, screenshots in `src/assets/projects/` |
| Skills | `src/data/skills.ts` |
| Jobs, education, certificates | `src/data/journey.ts` |
| Services and prices | `src/data/services.ts` |
| Questions and answers | `src/data/faq.ts` |
| Articles | one Markdown file each in `src/content/blog/` |
| Resume PDF | `resume/Ankit-Kumar-Resume.tex`, then put the PDF in `public/` |

The sitemap, RSS feed, `llms.txt`, `llms-full.txt` (both also open without the "s", as `llm.txt` and `llm-full.txt`) and structured data update by themselves from these files.

## Preview copy

`SITE_BASE=portfolio-preview npm run build` makes a copy that works in a sub-folder and asks search engines not to list it.
