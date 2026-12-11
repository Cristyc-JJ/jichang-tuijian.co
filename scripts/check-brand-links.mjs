// Checks reachability of brand registration entry hosts. Hash fragments are client-side, so we fetch the base URL
// and record the redirect chain + final status. Does not submit any forms.
const urls = {
  'edgenova:new': 'https://cristyc.edgenovaaff.cc/#/register?code=WWiIvxL9',
  'edgenova:old': 'https://vip.edgenovaaff.com/#/?code=2OqZX1IP',
  'jilianyun:new': 'https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5',
  'jilianyun:old': 'https://a1917.jlyvipaff.com/#/?code=vT32Xl9X',
  'guangnianti:new': 'https://Rumors.gntaff.com/#/?code=5bgItxnH',
  'guangnianti:old': 'https://gnt001.gntvipaff.cc/#/?code=yAzo4IqK',
  'speedworld:new': 'https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY',
  'kuaili:new': 'https://yj2081.kuailiaff.com/#/register?code=531W9eSU',
  'kexinyun:new': 'https://shadow_vps.kosingaff.com/#/register?code=R2ekQaIx',
  'kexinyun:old': 'https://shadow_vps.kosingaff.com/#/register?code=UvY3PsfK',
  'yunjiexian:candidate': 'https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT',
  'yunjiexian:old': 'https://youxia01.yunjiexianaff.com/#/?code=Wj8f6Nh4',
  'dalaoyun:new': 'https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf',
  'huanqiuti:new': 'https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF',
  'shandianshu:new': 'https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9',
  'liulianyun:new': 'http://853vip01.liulianyunaff.com/#/?code=cFwn3C3v',
  'shenxingjiasu:new': 'https://fugui0077.shenxingaff.com/#/?code=5L345JjO',
  'shunyun:old': 'https://ddd.jichang.best/#/register?code=M4UujXjz',
  'yuntu:old': 'https://super.ytjcok.org/#/register?code=75w0GoY2',
  'kunpengjiasu:old': 'https://kunpengjiasu.com/#/register?code=ZXXratoj',
};
const out = [];
for (const [k, u] of Object.entries(urls)) {
  const base = u.split('#')[0];
  const chain = [];
  let cur = base, status = '', title = '', err = '';
  try {
    for (let i = 0; i < 8; i++) {
      const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 20000);
      const r = await fetch(cur, { redirect: 'manual', signal: ctl.signal, headers: { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131 Safari/537.36' } });
      clearTimeout(t);
      status = String(r.status);
      chain.push(`${r.status} ${cur}`);
      const loc = r.headers.get('location');
      if (r.status >= 300 && r.status < 400 && loc) { cur = new URL(loc, cur).href; continue; }
      const body = await r.text();
      title = (body.match(/<title>([^<]*)<\/title>/i)?.[1] ?? '').trim();
      const meta = body.match(/http-equiv=["']refresh["'][^>]*url=([^"'>]+)/i)?.[1];
      const jsLoc = body.match(/(?:window\.)?location(?:\.href)?\s*=\s*["']([^"']+)["']/)?.[1];
      if (meta) chain.push(`meta-refresh -> ${meta}`);
      if (jsLoc) chain.push(`js-redirect -> ${jsLoc}`);
      chain.push(`body ${body.length}B umi=${/umi\.js|umi\.\w+\.js/.test(body)} vite=${/type="module"/.test(body)}`);
      break;
    }
  } catch (e) { err = e.cause?.code || e.name || String(e); }
  out.push({ key: k, url: u, status, title, err, chain: chain.join(' | ') });
  console.log(k, status || 'ERR', err, title, '\n   ', chain.join(' | '));
}
import fs from 'node:fs';
fs.writeFileSync(process.argv[2] || 'link-check.json', JSON.stringify({ checkedAt: new Date().toISOString(), results: out }, null, 2));
