import { chromium } from 'playwright';
import fs from 'node:fs';

const targets = [
  { slug: 'yunjiexian', url: 'https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT' },
  { slug: 'liulianyun', url: 'http://853vip01.liulianyunaff.com/#/?code=cFwn3C3v' },
  { slug: 'edgenova', url: 'https://cristyc.edgenovaaff.cc/#/register?code=WWiIvxL9' },
  { slug: 'jilianyun', url: 'https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5' },
];

const browser = await chromium.launch({ headless: true });
const results = [];

for (const item of targets) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: false, viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  const apiErrors = [];
  page.on('response', (res) => {
    if (res.status() >= 400 && !res.url().includes('favicon')) apiErrors.push(`${res.status()} ${res.url()}`);
  });
  try {
    await page.goto(item.url, { waitUntil: 'domcontentloaded', timeout: 25000 });
    await page.waitForTimeout(4500);
    // Click "立即前往" or "继续" if present, or wait for auto-redirect
    const btn = page.locator('a:has-text("立即前往"), button:has-text("立即前往"), a:has-text("继续"), button:has-text("继续"), a:has-text("访问")').first();
    if (await btn.count()) {
      const [popup] = await Promise.all([
        page.waitForEvent('popup', { timeout: 4000 }).catch(() => null),
        btn.click().catch(() => {}),
      ]);
      const targetPage = popup || page;
      await targetPage.waitForLoadState('domcontentloaded', { timeout: 20000 }).catch(() => {});
      await targetPage.waitForTimeout(5000);
      const finalUrl = targetPage.url();
      const title = await targetPage.title();
      const text = (await targetPage.evaluate(() => document.body?.innerText || '')).replace(/\s+/g, ' ').trim();
      const inputs = await targetPage.evaluate(() => [...document.querySelectorAll('input')].map(i => `${i.type}:${i.placeholder || i.name}`).join(', '));
      results.push({ slug: item.slug, startUrl: item.url, finalUrl, title, inputs, apiErrors: apiErrors.slice(0, 6), text: text.slice(0, 260) });
      console.log(item.slug, '->', finalUrl, '| inputs:', inputs, '| apiErr:', apiErrors.length);
      console.log('   text:', text.slice(0, 160));
    } else {
      await page.waitForTimeout(12000);
      const finalUrl = page.url();
      const text = (await page.evaluate(() => document.body?.innerText || '')).replace(/\s+/g, ' ').trim();
      results.push({ slug: item.slug, startUrl: item.url, finalUrl, title: await page.title(), inputs: '', apiErrors: apiErrors.slice(0, 6), text: text.slice(0, 260) });
      console.log(item.slug, 'no btn ->', finalUrl, '| text:', text.slice(0, 160));
    }
  } catch (e) {
    results.push({ slug: item.slug, startUrl: item.url, error: String(e.message || e).split('\n')[0], apiErrors });
    console.log(item.slug, 'ERR:', String(e.message || e).split('\n')[0]);
  }
  await ctx.close();
}
await browser.close();
fs.writeFileSync('audit/old-site/browser-deep-verify.json', JSON.stringify(results, null, 2));
