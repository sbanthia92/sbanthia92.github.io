// Draws the link preview images (public/og/*.png, 1200x630) and the PNG icons from public/favicon.svg.
// Run by hand after changing the headline, a cover or the icon: node scripts/og-images.mjs
// Needs Playwright with Chromium and the Space Grotesk font installed; it is not part of the site build.
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
const { chromium } = createRequire(import.meta.url)('playwright');

const root = new URL('../', import.meta.url);
const read = (p) => readFileSync(new URL(p, root));
const mime = { svg: 'svg+xml', png: 'png', webp: 'webp' };
const uri = (p) => `data:image/${mime[p.split('.').pop()]};base64,${read(p).toString('base64')}`;
const asset = (p) => uri(`src/assets/projects/${p}`);
const icon = read('public/favicon.svg').toString();

const css = `
* { box-sizing: border-box; margin: 0; }
body { width: 1200px; height: 630px; overflow: hidden; position: relative; background: #0a0a0a; color: #f5f5f5; font-family: "Space Grotesk"; }
p { color: #a3a3a3; }
.home { height: 630px; padding: 72px 80px; display: flex; flex-direction: column; }
.home .role { font-size: 30px; font-weight: 500; }
.home h1 { margin-top: 14px; font-size: 104px; line-height: 1.05; letter-spacing: -.035em; }
.home .headline { margin-top: 34px; font-size: 44px; font-weight: 500; line-height: 1.25; letter-spacing: -.015em; }
.home .headline b { display: block; color: #ff8a3d; font-weight: 600; }
.home .foot { margin-top: auto; display: flex; align-items: center; gap: 20px; font-size: 28px; color: #a3a3a3; }
.home .foot svg { width: 60px; height: 60px; }
.frame { position: absolute; border: 2px solid #3a3a3a; border-radius: 20px; overflow: hidden; }
img { display: block; }
`;

const pages = {
  // Used by every page without its own image. Keep in step with the hero in src/pages/index.astro.
  home: `<div class="home"><p class="role">Staff-level software engineer</p><h1>Shubham Banthia</h1>
    <div class="headline">10+ years of distributed systems at Amazon, Oracle and Harness.<b>Now building production AI agents.</b></div>
    <div class="foot">${icon}shubhambanthia.com</div></div>`,
  // The rest are named after the project file, e.g. gaffer.png for /projects/gaffer.
  gaffer: `<div style="padding-left:64px;width:640px;height:630px;display:flex;flex-direction:column;justify-content:center">
      <img src="${asset('gaffer/logo.png')}" style="width:96px;border-radius:20px"><h2 style="font-size:62px;letter-spacing:-.03em;line-height:1.1;margin-top:28px">The Gaffer</h2>
      <p style="font-size:36px;line-height:1.3;margin-top:20px">The website has closed.<br>Its planners live on in<br>fpl-context-mcp.</p></div>
    <div class="frame" style="left:640px;top:40px;width:510px;height:550px;background:#161616"><img style="height:550px;width:510px;object-fit:cover;object-position:left top" src="${asset('gaffer/answer.webp')}"></div>`,
  'fpl-context-mcp': `<div style="padding-left:64px;width:640px;height:630px;display:flex;flex-direction:column;justify-content:center">
      <h2 style="font-size:62px;letter-spacing:-.03em;line-height:1.1">fpl-context-mcp</h2>
      <p style="font-size:40px;line-height:1.3;margin-top:20px">Live FPL data<br>and planners for<br>any AI agent.</p></div>
    <div class="frame" style="left:640px;top:40px;width:510px;height:550px;background:#161616"><img style="width:1180px;margin:8px 0 0 -14px" src="${asset('fpl-context-mcp/fixtures.webp')}"></div>`,
  'second-read': `<div style="height:200px;padding:0 56px;display:flex;align-items:center;gap:28px"><img style="width:96px" src="${asset('second-read/logo.svg')}">
      <div><h2 style="font-size:56px;letter-spacing:-.025em;line-height:1.1">Second Read</h2><p style="font-size:31px;margin-top:8px">A second read for your draft, with sources.</p></div></div>
    <div class="frame" style="left:56px;right:56px;top:200px;bottom:-20px;background:#000"><img style="width:1110px;margin:-132px 0 0 8px" src="${asset('second-read/demo-findings.webp')}"></div>`,
  'five-a-side-link': `<img src="${asset('five-a-side-link/cover.png')}" style="width:1200px">`,
  'why-do-people-live-here': `<img src="${asset('why-do-people-live-here/banner.png')}" style="width:1200px">
    <div style="height:230px;padding:0 64px;display:flex;align-items:center;gap:32px"><img src="${asset('why-do-people-live-here/logo.png')}" style="width:124px;border-radius:20px">
      <div><h2 style="font-size:46px;font-weight:650;letter-spacing:-.02em">One impossible place a day,<br>and why people stay.</h2><p style="font-size:30px;margin-top:8px">A new place every day on X</p></div></div>`,
  // Articles are named after the article file.
  'why-i-want-you-to-fail': `<img src="${uri('src/assets/articles/why-i-want-you-to-fail.png')}" style="width:1200px">
    <div style="height:150px;display:grid;place-items:center"><h2 style="font-size:50px;font-weight:650;letter-spacing:-.025em">Why I want you to fail at my game sometimes</h2></div>`,
};

mkdirSync(new URL('public/og/', root), { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const [name, html] of Object.entries(pages)) {
  await page.setContent(`<style>${css}</style>${html}`);
  await page.evaluate(() => document.fonts.ready);
  writeFileSync(new URL(`public/og/${name}.png`, root), await page.screenshot());
}
// iOS rounds the corners itself, so the touch icon sits on a full black square. favicon.png is the fallback for browsers without SVG icons.
for (const [file, size, bg] of [['favicon.png', 48, 'transparent'], ['apple-touch-icon.png', 180, '#0a0a0a']]) {
  await page.setViewportSize({ width: size, height: size });
  const svg = file.startsWith('apple') ? icon.replace('stroke="#3a3a3a"', 'stroke="#0a0a0a"') : icon;
  await page.setContent(`<style>* { margin: 0; } html { background: ${bg}; } svg { display: block; width: ${size}px; }</style>${svg}`);
  writeFileSync(new URL(`public/${file}`, root), await page.screenshot({ omitBackground: true }));
}
await browser.close();
