import fs from 'node:fs';
import path from 'node:path';

const currentRoot = process.cwd();
const siblingRoots = [
  ['airportpro.pro', 'C:/Users/Administrator/Desktop/airportpro.pro'],
  ['jichangvalue.blog', 'C:/Users/Administrator/Desktop/总博客/jichangvalue.blog'],
  ['jiedianlab.cc', 'C:/Users/Administrator/Desktop/总博客/jiedianlab.cc'],
  ['tizipro.top', 'C:/Users/Administrator/Desktop/总博客/tizipro.top'],
  ['vpnrank.blog', 'C:/Users/Administrator/Desktop/总博客/vpnrank.blog'],
  ['2027jichangtuijian.blog', 'C:/Users/Administrator/Desktop/总博客/2027jichangtuijian.blog'],
];

function walkHtml(dir) {
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkHtml(full));
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

const strip = (s) => s.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();

function extractSite(distDir) {
  const files = walkHtml(distDir);
  const titles = new Map();
  const h1s = new Map();
  const paras = new Map();
  for (const f of files) {
    const html = fs.readFileSync(f, 'utf8');
    if (/<meta[^>]+http-equiv="refresh"/i.test(html)) continue;
    const url = '/' + path.relative(distDir, f).replaceAll('\\', '/').replace(/index\.html$/, '');
    const t = strip(html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? '');
    const h1 = strip(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1] ?? '');
    if (t) titles.set(t, url);
    if (h1) h1s.set(h1, url);
    for (const m of html.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)) {
      const p = strip(m[1]);
      if (p.length >= 60) paras.set(p, url);
    }
  }
  return { fileCount: files.length, titles, h1s, paras };
}

const selfDist = path.join(currentRoot, 'dist');
const selfData = extractSite(selfDist);
const report = { selfPages: selfData.fileCount, siblings: [] };

for (const [name, root] of siblingRoots) {
  const distDir = path.join(root, 'dist');
  if (!fs.existsSync(distDir)) {
    report.siblings.push({ name, status: 'NOT_SCANNED_NO_DIST', root });
    continue;
  }
  const sib = extractSite(distDir);
  const dupTitles = [];
  const dupH1s = [];
  const dupParas = [];
  for (const [t, u] of selfData.titles) if (sib.titles.has(t)) dupTitles.push({ text: t, selfUrl: u, sibUrl: sib.titles.get(t) });
  for (const [h, u] of selfData.h1s) if (sib.h1s.has(h)) dupH1s.push({ text: h, selfUrl: u, sibUrl: sib.h1s.get(h) });
  for (const [p, u] of selfData.paras) if (sib.paras.has(p)) dupParas.push({ text: p.slice(0, 80), selfUrl: u, sibUrl: sib.paras.get(p) });
  report.siblings.push({
    name,
    status: 'SCANNED',
    pages: sib.fileCount,
    dupTitlesCount: dupTitles.length,
    dupH1sCount: dupH1s.length,
    dupParasCount: dupParas.length,
    dupTitles: dupTitles.slice(0, 10),
    dupH1s: dupH1s.slice(0, 10),
    dupParas: dupParas.slice(0, 10),
  });
  console.log(`${name}: pages=${sib.fileCount} dupTitles=${dupTitles.length} dupH1s=${dupH1s.length} dupParas=${dupParas.length}`);
}

fs.writeFileSync('audit/old-site/cross-site-dedup.json', JSON.stringify(report, null, 2));
