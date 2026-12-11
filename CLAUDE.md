# Personal site (shubhambanthia.com)

Astro 5 static site. Live at https://shubhambanthia.com, deployed to GitHub Pages from `main` (repo `sbanthia92/sbanthia92.github.io`, public).

## Keep this file current
Every commit that is pushed must also update this file if it changes anything documented here (structure, conventions, content decisions, open items). Update `CLAUDE.md` in the same commit, not afterwards.

## Commands
```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # must pass before pushing; output in dist/
```
If `localhost:4321` shows stale content, an old dev server is holding the port: `pkill -f "astro dev"` and restart from this folder.

## Deploy
- Push to `main` runs `.github/workflows/deploy.yml` (withastro/action, Node 22, then actions/deploy-pages). Live about 1.5 minutes later.
- Check with `gh run list -L 3`. Pages source is "GitHub Actions".
- Custom domain: `site` in `astro.config.mjs` and `public/CNAME` are both `shubhambanthia.com`. Pages custom domain set via `gh api -X PUT repos/sbanthia92/sbanthia92.github.io/pages -f cname=shubhambanthia.com`. HTTPS is enforced.
- DNS is on Cloudflare: four `A` records (185.199.108-111.153) and `www` CNAME to `sbanthia92.github.io`. Records must stay **DNS only** (grey cloud). Proxying breaks certificate renewal.
- The repo is named `sbanthia92.github.io` so the site serves from the root; do not add an Astro `base`. Internal links are root-absolute (`/projects/...`).

## Structure
- `src/data/site.ts`: name, tagline, nav, social links, `interests` (hobbies, currently empty), `education`, `skills`, `highlights` (home-page stat tiles, biggest impact first).
- `src/data/queries.ts`: sorted/filtered collection getters (drafts excluded). Use these instead of calling `getCollection` in pages.
- `src/content.config.ts`: schemas for three collections.
  - `projects/*.md`: `title, summary, order, featured, draft, href, tags, cover, coverSrc, coverAlt, coverFit, gallery[], links[]`. Page at `/projects/<file-name>`; set `href` to send the card to an external site instead (the card title gets a ↗). The first link renders as the primary (gold) button. `coverSrc` is a `public/` path for an animated GIF cover that Astro can't optimize (Second Read's demo GIF is too big for sharp); use `cover` for everything else.
  - `experience/*.md`: `role, company, url, start (YYYY-MM), end (omit = present), location, summary, highlights[], tags, draft`. Sorted newest first by `start`.
  - `writing/*.md`: `title, description, date, tags, cover, draft`. Page at `/writing/<file-name>`. Set `draft: false` to publish.
- `src/pages/`: `index`, `about`, `experience`, `projects/index`, `projects/[...slug]`, `writing/index`, `writing/[...slug]`.
- `src/components/`: `ProjectCard`, `ExperienceList`, `PostList`. `src/layouts/Base.astro` holds head, nav and footer.
- Gallery images link to their full-size file.
- Images live in `src/assets/projects/<project>/` and are referenced relatively from frontmatter (`../../assets/projects/...`) so Astro optimizes them.

## Style
- The site follows the shared style guide: https://github.com/sbanthia92/Style-guide (read its `CLAUDE.md`). Warm black, one gold accent, Inter (JetBrains Mono for dates and code). **Dark only, no theme toggle.**
- `Base.astro` links the guide's `ui.css` and `reveal.js` from jsDelivr (`@main`), so token changes in the guide reach this site automatically. Do not copy or edit `ui.css` here.
- Use the guide's components as they are: `.nav`, `.container`, `.btn btn-primary|btn-secondary|btn-ghost`, `.card.hover`, `.tag`, `.eyebrow`, `.lead`, `.reveal`.
- `src/styles/global.css` holds site layout only (hero, stats, project cards, experience rows, prose, gallery) and uses only the guide's tokens (`var(--surface)`, `var(--s5)`, `var(--r)`, ...). No raw colors, other fonts or radii.
- Before pushing, run the guide's check and fix every finding: `node <Style-guide clone>/scripts/check.mjs src` (must print "clean").
- Avoid class names that collide with `ui.css` or with `coverFit` values (`cover`, `contain`): the page cover image is `.page-cover` for that reason. `ui.css` also defines `.num`, `.grid`, `.card`, `.note`, `.tabs`.
- jsDelivr is blocked in cloud sessions. For local screenshots, route `cdn.jsdelivr.net` to a clone of the Style-guide repo in Playwright.

## Images and screenshots
- Screenshots are real captures, cropped to the important region so text is legible (crop with Pillow; keep the full-resolution original out of the repo).
- Card covers are shown 16:9, cropped to top-left. Very wide images get cut off on cards, so set `coverFit: contain` in frontmatter to show the whole image, or crop closer to 16:9.
- Gallery images display at natural size; low-resolution phone screenshots stay soft rather than being stretched.

## Content rules
- Highlights, skills and education use only facts from the public resume: the Google Doc `Shubham_Banthia_Resume` in the owner's Drive (last synced December 2026).
- The Experience page also uses data points from the owner's "Shubham_Body_of_Work" Google Doc (approved December 2026): extra Oracle P99 wins, how the CI build was cut, Vetting security, mentoring, non-root fix, workflow restart script and AI code review adoption, and PIN rollout and planogram details. Rules: no internal tool or system names (Greenlit, Bitbucket, CDS, Conductor, ...), and **state latency and timing wins as percentages, not raw seconds or minutes**. Leave out interview-only material (outage story, peer on a PIP, gaps, soft skills). The doc's Gaffer section is out of date.
- The non-root fix, workflow restart script and AI code review stories are placed under AWS Vetting (the doc says "previous team" and mentions SWF, which Vetting uses); the owner has not confirmed this.
- Do not publish phone number or city.
- Tone is relaxed and plain, not a slogan. Current hero headline: "10 years of distributed systems at Amazon, Oracle and Harness. Now building production AI agents." (the resume says 10 years, not 10+).
- No RSS feed (removed on request). Sitemap integration is kept.

## Projects on the site
The Gaffer (`gaffer`), fpl-context-mcp, Second Read (`second-read`, renamed from Review Desk), Why Do People Live Here? (repo made public on request). `fpl-context-mcp` is the correct repo name (formerly `sports-context-mcp`).
- **The Gaffer**: no Pinecone and no press RAG any more (dropped for licensing); player news comes from Claude's web search and nothing is stored. Season stats come through `fpl-context-mcp` 0.7.x (Postgres). Don't describe it as text-to-SQL. Screenshots are real captures of the Gaffer UI run locally from its repo (`ui/`, `npx vite`); the live site `the-gaffer.io` is blocked in cloud sessions.
- **fpl-context-mcp**: current versions read the public FPL API directly, with no database and nine tools. The Gaffer still pins an older database-backed version.
- **Second Read**: cover is the repo's `docs/demo.gif` (in `public/projects/second-read/`). Its card links straight to its own site, https://shubhambanthia.com/second-read/ (via `href`); the `/projects/second-read` page still exists.
- **Why Do People Live Here?**: banner is the repo's `assets/banner.png` (dark map with red, orange and yellow dots). Re-copy it if the repo's branding changes.

## Open items
- Hobbies section on About is a placeholder (`interests` in `site.ts`).
- `src/content/writing/hello.md` is a hidden draft example; replace or delete.
- Second Read's GIF opens on an almost empty terminal for its first few seconds, so the card looks dark at first.

## Potential next features
Ideas, roughly by value for effort. Move an item to "Structure" above once built, and delete it from here.
1. **Social preview image**: Open Graph / Twitter card image per page (currently only title and description), so shared links look good.
2. **Favicon and site icon**: simple SB mark; none set yet.
3. **Resume page / PDF**: `/resume` page rendered from the experience collection, plus a downloadable PDF. Keep the public-resume-only content rule.
4. **Writing upgrades**: tags page and tag filters, reading time, previous/next links, a code highlighting theme that matches the dark style guide, optional MDX. RSS was removed on request; re-add only if asked.
5. **Project detail upgrades**: "Built with" and "What I learned" sections, per-project metrics, and a live demo embed (for example a Gaffer iframe or video).
6. **Analytics**: privacy-friendly page views (Cloudflare Web Analytics is free and the domain is already on Cloudflare).
7. **Contact**: simple form via a static form service, or keep mailto. No server code.
8. **Search**: client-side search over projects and writing (Pagefind works with static Astro).
9. **Now / Uses pages**: short pages on current focus and tooling; easy to extend later.
10. **Timeline view** for experience, with company logos (only with permission to use them).
11. **Tests and checks**: a CI step for link checking, Lighthouse and accessibility (axe), and a check that pushes touching content also update `CLAUDE.md` (pre-push or CI).
12. **Image workflow**: script to crop and resize screenshots to the right aspect for cards and strip phone status bars.
13. **Project-card polish**: per-project accent color and an optional `coverPosition` field alongside `coverFit`.
14. **Mobile and performance pass**: check all pages at phone width, lazy-load gallery, preload fonts. Consider a self-hosted fallback if jsDelivr is slow or down, since all styling depends on it.

## Commits
Commit messages end with the Co-Authored-By line for Claude. Work directly on `main`; each push deploys.
