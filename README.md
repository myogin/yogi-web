# yogi-web

Personal website and portfolio of Yogi Nugraha. It is built with Astro and Tailwind CSS v4, and deployed on Cloudflare Pages.

## Develop

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
npm run preview
```

## Editing content

| What | Where |
|---|---|
| Name, tagline, socials, experience, skills, education | `src/data/site.ts` |
| Portfolio projects (one Markdown file each) | `src/content/projects/*.md` |
| Blog posts (Markdown or MDX; `draft: true` hides a post) | `src/content/blog/*.md` |
| Profile photo | `public/images/`, then update `avatar` in `site.ts` |
| Resume PDF | `public/resume.pdf` |
| Design tokens (colors, fonts) | `src/styles/global.css` (see `design-system/yogi-portfolio/MASTER.md`) |

Search for `TODO` and `DUMMY` to find placeholders that still need real content.

Project frontmatter fields: `title`, `summary`, `year`, `role`, `client?`, `stack[]`, `featured` (shown on the home page, max 3), `nda`, `order`, and `links.live?` / `links.repo?`.

## Deploy (Cloudflare Pages)

1. Push this repo to GitHub.
2. In Cloudflare, go to **Workers & Pages → Create → Pages → Connect to Git** and pick the repo.
3. Use framework preset **Astro**, build command `npm run build`, and output directory `dist`.
4. Optional analytics: enable **Web Analytics** for the site, then add the env var `PUBLIC_CF_BEACON_TOKEN=<token>`.
5. Under **Custom domains**, add `yoginugraha.com` (and `www`) once the site is ready to replace the old one.
