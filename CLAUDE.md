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
- `src/data/site.ts`: name, tagline, nav, social links, `guideRef`, `cfBeaconToken`, `education`, `skills`, `highlights` (home-page cards: `where, title, text`).
- `src/data/updated.ts`: date of the latest git commit, read at build time; shown in the footer as "Last updated" on every page.
- `src/data/queries.ts`: sorted/filtered collection getters (drafts excluded). Use these instead of calling `getCollection` in pages.
- `src/content.config.ts`: schemas for three collections.
  - `projects/*.md`: frontmatter only, no body. `title, summary, order, featured, draft, href, tags, cover, coverSrc, coverAlt, coverFit, logo, status, headline, intro, heroImage, heroAlt, sections[], links[]`. Page at `/projects/<file-name>`; set `href` to send the card to an external site instead (the card title gets a ↗). The first link renders as the primary (orange) button. `coverSrc` is a `public/` path for an animated GIF cover that Astro can't optimize (Second Read's demo GIF is too big for sharp); use `cover` for everything else.
  - **Product pages all follow the Second Read site's layout** (owner asked, December 2026): logo and name, orange `status` tag, `headline`, `intro`, buttons, a large framed image, then `sections`. Each section is an orange heading, a one-line `intro` and a grid of `tiles` (`cols` 2, 3 or 4). A tile takes `title, badge, text, items[], label, quote, example, code[] (with a Copy button), note, image, alt, href` (`href` makes the whole tile a link). End with an "Under the hood" section. Keep new projects in this shape.
  - `experience/*.md`: `role, company, url, start (YYYY-MM), end (omit = present), location, summary, highlights[], tags, draft`. Sorted newest first by `start`.
  - `articles/*.md`: `title, summary, date, project, cover, coverAlt, draft`, with the article text as the body. Page at `/articles/<file-name>`, listed newest first on `/articles`. `project` (a project file name) links both ways: the article shows a closing card for that project with its first link, and the project page gets a "The story" section at the end. `cover` (in `src/assets/articles/`, shown whole, never cropped) is the banner on the article and its card; without it the project's cover is used. The first article's banner was supplied by the owner (December 2026).
- `src/pages/`: `index`, `about`, `experience`, `projects/index`, `projects/[...slug]`, `articles/index`, `articles/[...slug]`.
- `src/components/`: `ProjectCard`, `ArticleCard`, `ExperienceList`, `Contact` (the "Got an idea? Let's build it." card, shown only at the end of About, on request). `src/layouts/Base.astro` holds head, nav (sticky, from `ui.css`, with the theme toggle), the scroll progress bar and the footer. On narrow screens (820px and below) the nav links stay on one row that swipes sideways, with a fade where more links are hidden and the current page's link in view (owner asked, December 2026).
- **Analytics**: Cloudflare Web Analytics (free, no cookies, private dashboard in the owner's Cloudflare account). The beacon is only added when `site.cfBeaconToken` is set. It is added as a JS snippet, not through Cloudflare's automatic setup, because the DNS records must stay DNS only. Second Read (`/second-read/`, its own repo) carries the same token, so its pages show in the same dashboard. It replaced Umami (December 2026) because Umami's free plan allows too few sites for the owner's other projects. Trade-off: no average time on site.
- **Link previews and icon** (owner approved a mockup, December 2026): `public/og/<project file name>.png` (1200x630) is the image shown when a product page is shared; `public/og/<article file name>.png` does the same for an article (without one it uses its project's image); every other page uses `public/og/home.png`, and so does a project without its own file (`src/data/preview.ts`). The icon is an orange "SB" on black (`public/favicon.svg`, plus `favicon.png` and `apple-touch-icon.png`). All PNGs are drawn by `node scripts/og-images.mjs` (needs Playwright and the Space Grotesk font; not part of the build). Re-run it when the home headline, a cover or a logo changes, and add an entry there for each new project or article. Second Read's own site (`/second-read/`) sets its tags in its own repo.
- Tile images link to their full-size file, unless the tile itself is a link.
- Images live in `src/assets/projects/<project>/` and are referenced relatively from frontmatter (`../../assets/projects/...`) so Astro optimizes them.

## Style
- The site follows the shared style guide: https://github.com/sbanthia92/Style-guide (read its `CLAUDE.md`). Black (dark) or white (light) background with one orange accent, Space Grotesk (JetBrains Mono for dates and code). No navy anywhere: the owner wants navy only in the Five-a-Side Link game itself, so its cover, logo and screenshots stay navy (December 2026). The same look is on every site; Second Read uses the guide too, and the Gaffer's shutdown page copies its tokens. **Dark by default, with a light / dark toggle** (owner asked, December 2026). The light tokens and the toggle come from the guide (`ui.css` `:root[data-theme="light"]`, `.theme-toggle`, `theme.js`); never write light overrides in this site.
- `Base.astro` links the guide's `ui.css`, `theme.js` (in `<head>`, not deferred, so there is no flash) and `reveal.js` from jsDelivr, **pinned to a guide commit** (`site.guideRef`). `@main` was dropped because jsDelivr kept serving a stale `ui.css` for over a day after a guide change (the theme toggle showed as an empty grey square). After any guide change, set `guideRef` to the guide's new `main` commit SHA. Second Read pins the same way in `site/index.html` and `.github/workflows/pages.yml`. Do not copy or edit `ui.css` here.
- Use the guide's components as they are: `.nav`, `.container`, `.btn btn-primary|btn-secondary|btn-ghost`, `.card.hover`, `.tag`, `.eyebrow`, `.lead`, `.reveal`.
- `src/styles/global.css` holds site layout only (hero, stats, project cards, experience rows, product pages) and uses only the guide's tokens (`var(--surface)`, `var(--s5)`, `var(--r)`, ...). No raw colors, other fonts or radii.
- Before pushing, run the guide's check and fix every finding: `node <Style-guide clone>/scripts/check.mjs src` (must print "clean").
- Avoid class names that collide with `ui.css` or with `coverFit` values (`cover`, `contain`): the page cover image is `.page-cover` for that reason. `ui.css` also defines `.num`, `.grid`, `.card`, `.note`, `.tabs`.
- jsDelivr is blocked in cloud sessions. For local screenshots, route `cdn.jsdelivr.net` to a clone of the Style-guide repo in Playwright.

## Images and screenshots
- Screenshots are real captures, cropped to the important region so text is legible (crop with Pillow; keep the full-resolution original out of the repo).
- Card covers are shown 16:9, cropped to top-left. Very wide images get cut off on cards, so set `coverFit: contain` in frontmatter to show the whole image, or crop closer to 16:9.
- Tile images are shown small (about 480px wide on desktop), so capture them at a narrow viewport to keep the text readable.

## Content rules
- Highlights, skills and education use only facts from the public resume: the Google Doc `Shubham_Banthia_Resume` in the owner's Drive (last synced December 2026).
- **Sensitive work details (owner approved, December 2026)**: the website is public and indexed, so it is trimmed more than the resume. No raw incident, ticket or bug counts (use percentages: "incidents fell by over 80%"), no dollar figures ("saves millions a year", not "$2.5M"), no internal team names ("AWS hardware validation", not "AWS Vetting"), no admitted security gaps (the root-scripts story is "moved production scripts to least-privilege access"), and nothing about how Oracle (the current employer) works inside: no SSH, Slack, model names, internal API or process names, usage counts or failure rates. No job locations on the Experience page.
- The Experience page also uses data points from the owner's "Shubham_Body_of_Work" Google Doc (approved December 2026): extra Oracle P99 wins, how the CI build was cut, Vetting security, mentoring, non-root fix, workflow restart script and AI code review adoption, and PIN rollout and planogram details. Rules: no internal tool or system names (Greenlit, Bitbucket, CDS, Conductor, ...), and **state latency and timing wins as percentages, not raw seconds or minutes**. Leave out interview-only material (outage story, peer on a PIP, gaps, soft skills). The doc's Gaffer section is out of date.
- The non-root fix, workflow restart script and AI code review stories are placed under the AWS hardware validation (Vetting) role (the doc says "previous team" and mentions SWF, which Vetting uses); the owner has not confirmed this.
- Do not publish phone number or city.
- Tone is relaxed and plain, not a slogan. Home page intro: headline `site.tagline` ("I ship software by day and get paged by a tiny human at night. I'm also a dogfather.", wording picked by the owner, January 2027), then "10+ years of distributed systems at Amazon, Oracle and Harness. Now building production AI agents." (owner asked for "10+", December 2026; use it on every page and in the preview image), all centered under a round photo of the owner (layout picked by the owner; `src/assets/shubham.jpg`, replaced December 31, 2026: mountain lake photo zoomed in on head and shoulders, cropped only, no location data). No "Staff-level software engineer" in the home page intro (removed on request). The name in the nav is larger and orange (`global.css`), on request.
- **Highlights** are six cards, newest work first (owner asked, December 2026), with a plain title for what was built and at most one number each, two of them from AWS hardware validation (owner asked, December 2026). The owner found the earlier percentage tiles too much.
- No RSS feed (removed on request). Sitemap integration is kept.
- **Articles** (owner asked for a place to list them, December 2026; the older Writing section had been removed on request): in the nav, not on the home page. Article text is the owner's own, so publish it word for word and take the summary from it too.
- No hobbies / "Outside work" section on About (removed on request, December 2026).
- Side projects are labelled **"Personal projects"** everywhere (nav, page title, home section, back link) and work history is **"Professional experience"** (nav, page title, home section). Professional experience comes first, before Personal projects, in the nav and on the home page (owner asked, December 2026). URLs stay `/projects` and `/experience`.

## Projects on the site
Order on the site (owner picked, January 2027): the two MCP projects (fpl-context-mcp, Second Read), Five-a-Side Link, Why Do People Live Here?, The Gaffer.

The Gaffer (`gaffer`), fpl-context-mcp, Second Read (`second-read`, renamed from Review Desk), Why Do People Live Here? (repo made public on request), Five-a-Side Link (`five-a-side-link`, repo `can-you-link-them`). `fpl-context-mcp` is the correct repo name (formerly `sports-context-mcp`).
- **The Gaffer**: the website shut down in January 2027 (the domain shows a static page pointing to fpl-context-mcp). Its page stays as a past project: past tense, last in the list, `status: Shut down`, main button to `/projects/fpl-context-mcp`, no link to the-gaffer.io. When it closed it had no Pinecone, press RAG, sign-in or odds data; don't describe it as text-to-SQL. Screenshots are real captures from version 0.118.
- **fpl-context-mcp**: first in the list. Synced with version 0.13.1 (January 2027): reads the public FPL API directly, no database, fifteen tools, including The Gaffer's three planners (`plan_transfers`, `plan_chips`, `analyse_rivals`) in the "Plan ahead" section (`#planners`, linked from The Gaffer's page). Setup steps follow its README, so re-check them there when it changes. Its two terminal screenshots (from gameweek 8, before the planners) were slate blue and are recolored to black to fit the theme (text unchanged); do the same to new captures.
- **Second Read**: cover is the repo's `docs/demo.gif` (in `public/projects/second-read/`). Its card links straight to its own site, https://shubhambanthia.com/second-read/ (via `href`); the `/projects/second-read` page still exists.
- **Five-a-Side Link**: daily football teammate-chain puzzle; offline, no backend. The rule is 2 or 3 players in between. Phone screens are captures of the game run locally from its repo (`apps/web`, `npx vite`) at a 402x800 viewport, last taken December 22, 2026 (version 1.4 look: front page and pitch), with the clock set to a past day so today's answer isn't shown. The repo's `apps/web/appstore/screenshots/` can lag behind the game. Cover from `apps/web/public/og.png`, logo from `apps/web/public/icons/logo.svg`. Re-copy them if the game's look changes. Live at https://fiveasidelink.com (owner confirmed); the first link is "Play", the second is the iPhone app: https://apps.apple.com/app/five-a-side-link/id6847486384. The "On your iPhone" section lists only features in the version live on the App Store (1.4.1 on December 26, 2026), so leave out the 1.5 smart hint until 1.5 is live.
- **Why Do People Live Here?**: banner is the repo's `assets/banner.png` (dark map with red, orange and yellow dots). The site's copy has the newer subtitle ("One impossible place a day, and why people stay.", December 2026), drawn with the repo's `assets/make_profile_images.py`; the repo's own file still has the old line, so don't copy it back until that is updated. The logo is `assets/profile-picture.png`. Re-copy both if the repo's branding changes. Map cards are drawn with the repo's own `render_map_card`. The Yakutat post and photo are cropped from the owner's phone screenshots (X blocks cloud sessions, so ask for new ones). Posts quoted on the page come from `posts.jsonl` on the repo's `data` branch.
  - The satellite tile (`post-ushant-satellite.webp`) is cropped from the Ushant, France post on X (December 26, 2026). The credit drawn on it ("Contains modified Copernicus Sentinel data 2026") must stay visible, so never crop it out.

## Open items
- Second Read's GIF opens on an almost empty terminal for its first few seconds, so the card looks dark at first.

## Potential next features
Ideas, roughly by value for effort. Move an item to "Structure" above once built, and delete it from here.
1. **Resume page / PDF**: `/resume` page rendered from the experience collection, plus a downloadable PDF. Keep the public-resume-only content rule.
2. **Project detail upgrades**: "Built with" and "What I learned" sections, per-project metrics, and a live demo embed (for example a video).
3. **Contact form**: a form via a static form service, in place of the mailto contact card. No server code.
4. **Search**: client-side search over projects (Pagefind works with static Astro).
5. **Now / Uses pages**: short pages on current focus and tooling; easy to extend later.
6. **Timeline view** for experience, with company logos (only with permission to use them).
7. **Tests and checks**: a CI step for link checking, Lighthouse and accessibility (axe), and a check that pushes touching content also update `CLAUDE.md` (pre-push or CI).
8. **Image workflow**: script to crop and resize screenshots to the right aspect for cards and strip phone status bars.
9. **Project-card polish**: per-project accent color and an optional `coverPosition` field alongside `coverFit`.
10. **Mobile and performance pass**: check all pages at phone width, preload fonts. Consider a self-hosted fallback if jsDelivr is slow or down, since all styling depends on it.

## Commits
Commit messages end with the Co-Authored-By line for Claude. Work directly on `main`; each push deploys.
