import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const distDir = path.resolve('dist');
const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.json': 'application/json',
  '.xml': 'application/xml',
};

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
  let filePath = path.join(distDir, urlPath === '/' ? 'index.html' : urlPath);
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, 'index.html');
  } else if (!fs.existsSync(filePath) && fs.existsSync(filePath + '.html')) {
    filePath += '.html';
  }
  if (!fs.existsSync(filePath)) {
    res.writeHead(404);
    res.end('Not Found');
    return;
  }
  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, { 'Content-Type': mimeTypes[ext] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
});

await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const { port } = server.address();
const baseUrl = `http://127.0.0.1:${port}`;

const widths = [320, 360, 375, 390, 414, 430, 768, 1024, 1280, 1440];
const routes = ['/', '/jichang/', '/compare/', '/ai-tools/', '/ai-tools/chatgpt/', '/reviews/edgenova/', '/reviews/yunjiexian/', '/reviews/shunyun/', '/guides/2026-2027-airport-guide/'];

const browser = await chromium.launch({ headless: true });
const report = { baseUrl, widths, routes, issues: [], checks: [] };

for (const w of widths) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 800 } });
  const page = await ctx.newPage();
  const consoleErrors = [];
  const failedAssets = [];
  page.on('pageerror', (err) => consoleErrors.push(err.message));
  page.on('response', (res) => {
    if (res.url().startsWith(baseUrl) && res.status() >= 400) {
      failedAssets.push(`${res.status()} ${res.url().replace(baseUrl, '')}`);
    }
  });

  for (const r of routes) {
    await page.goto(baseUrl + r, { waitUntil: 'domcontentloaded', timeout: 10000 }).catch(() => {});
    await page.waitForTimeout(200);
    const metrics = await page.evaluate(async () => {
      // Trigger lazy images by scrolling or checking local images
      const imgs = [...document.querySelectorAll('img')];
      for (const img of imgs) img.loading = 'eager';
      await new Promise((res) => setTimeout(res, 150));
      const brokenImgs = imgs.filter((i) => !i.hidden && i.getAttribute('src')?.startsWith('/') && (!i.complete || i.naturalWidth === 0)).map((i) => i.getAttribute('src'));
      const overflow = document.documentElement.scrollWidth - window.innerWidth;
      const h1Count = document.querySelectorAll('h1').length;
      return { overflow, scrollW: document.documentElement.scrollWidth, innerW: window.innerWidth, brokenImgs, h1Count };
    });
    const entry = { width: w, route: r, ...metrics };
    report.checks.push(entry);
    if (metrics.overflow > 1) report.issues.push(`OVERFLOW ${w}px ${r}: ${metrics.scrollW} > ${metrics.innerW}`);
    if (metrics.brokenImgs.length) report.issues.push(`BROKEN_IMG ${w}px ${r}: ${metrics.brokenImgs.join(',')}`);
    if (metrics.h1Count !== 1) report.issues.push(`H1_COUNT ${w}px ${r}: ${metrics.h1Count}`);
  }
  if (consoleErrors.length) report.issues.push(`PAGE_ERROR ${w}px: ${consoleErrors.join('; ')}`);
  if (failedAssets.length) report.issues.push(`FAILED_ASSET ${w}px: ${failedAssets.join('; ')}`);
  await ctx.close();
}

await browser.close();
server.close();
fs.writeFileSync('audit/old-site/responsive-check.json', JSON.stringify(report, null, 2));
console.log(`Checked ${report.checks.length} viewport/route combinations. Issues: ${report.issues.length}`);
if (report.issues.length) console.log(report.issues.join('\n'));
