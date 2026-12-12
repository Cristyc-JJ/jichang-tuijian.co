import { chromium } from 'playwright';
import fs from 'node:fs';

const targets = [
  { num: '01', brand: '边缘节点 EdgeNova', slug: 'edgenova', url: 'https://cristyc.edgenovaaff.cc/#/register?code=WWiIvxL9' },
  { num: '02', brand: '极连云', slug: 'jilianyun', url: 'https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5' },
  { num: '03', brand: '光年梯', slug: 'guangnianti', url: 'https://gnt001.gntvipaff.cc/#/?code=5bgItxnH' },
  { num: '04', brand: '速界', slug: 'speedworld', url: 'https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY' },
  { num: '05', brand: '快狸', slug: 'kuaili', url: 'https://yj2081.kuailiaff.com/#/register?code=531W9eSU' },
  { num: '06', brand: '可信云', slug: 'kexinyun', url: 'https://shadow_vps.kosingaff.com/#/register?code=R2ekQaIx' },
  { num: '07', brand: '云界线', slug: 'yunjiexian', url: 'https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT' },
  { num: '08', brand: '大佬云', slug: 'dalaoyun', url: 'https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf' },
  { num: '09', brand: '环球梯', slug: 'huanqiuti', url: 'https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF' },
  { num: '10', brand: '闪电鼠', slug: 'shandianshu', url: 'https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9' },
  { num: '11', brand: '榴莲云', slug: 'liulianyun', url: 'http://853vip01.liulianyunaff.com/#/?code=cFwn3C3v' },
  { num: '12', brand: '神行加速', slug: 'shenxingjiasu', url: 'https://fugui0077.shenxingaff.com/#/?code=5L345JjO' },
];

const browser = await chromium.launch({ headless: true });
const results = [];

for (const item of targets) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: false, viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  const failedReqs = [];
  const apiErrors = [];
  page.on('requestfailed', (req) => failedReqs.push(`${req.url()} (${req.failure()?.errorText || 'failed'})`));
  page.on('response', (res) => {
    if (res.status() >= 400 && !res.url().includes('favicon')) {
      apiErrors.push(`${res.status()} ${res.url()}`);
    }
  });

  let finalUrl = '';
  let title = '';
  let bodySnippet = '';
  let hasRegisterForm = false;
  let hasErrorBanner = false;
  let errorMsg = '';

  try {
    await page.goto(item.url, { waitUntil: 'networkidle', timeout: 25000 }).catch(async () => {
      await page.goto(item.url, { waitUntil: 'domcontentloaded', timeout: 15000 });
    });
    await page.waitForTimeout(3500);
    finalUrl = page.url();
    title = await page.title();
    const text = (await page.evaluate(() => document.body?.innerText || '')).replace(/\s+/g, ' ').trim();
    bodySnippet = text.slice(0, 200);
    hasRegisterForm = await page.evaluate(() => {
      const inputs = document.querySelectorAll('input');
      const txt = document.body?.innerText || '';
      return inputs.length >= 2 && /注册|邮箱|密码|验证码|邀请码|Register|Sign/i.test(txt);
    });
    hasErrorBanner = /404|error|异常|失效|无法连接|network error|failed/i.test(text);
  } catch (e) {
    errorMsg = String(e.message || e).split('\n')[0];
  }

  const row = {
    ...item,
    finalUrl,
    title,
    hasRegisterForm,
    hasErrorBanner,
    apiErrors: apiErrors.slice(0, 5),
    failedReqs: failedReqs.slice(0, 5),
    errorMsg,
    bodySnippet,
  };
  results.push(row);
  console.log(`${item.num} ${item.slug}: final=${finalUrl || 'ERR'} | regForm=${hasRegisterForm} | apiErr=${apiErrors.length} | err=${errorMsg}`);
  if (apiErrors.length) console.log('   apiErrors:', apiErrors.slice(0, 3).join('; '));
  if (bodySnippet) console.log('   text:', bodySnippet.slice(0, 120));
  await ctx.close();
}

await browser.close();
fs.writeFileSync('audit/old-site/browser-link-verify.json', JSON.stringify(results, null, 2));
