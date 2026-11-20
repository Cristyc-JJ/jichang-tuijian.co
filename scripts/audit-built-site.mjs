import { readdir, readFile, stat } from 'node:fs/promises';
import { resolve, join, relative } from 'node:path';
const root = resolve('dist');
async function walk(dir) { const entries = await readdir(dir, { withFileTypes:true }); return (await Promise.all(entries.map(entry => entry.isDirectory() ? walk(join(dir,entry.name)) : [join(dir,entry.name)]))).flat(); }
const files = (await walk(root)).filter(file => file.endsWith('.html'));
const issues = [];
const titles = new Map(); const descriptions = new Map();
const plain = value => value.replace(/<[^>]*>/g,'').replace(/&amp;/g,'&').replace(/&#39;/g,"'").replace(/&quot;/g,'"').replace(/\s+/g,' ').trim();
const duplicates = new Map();
let articles = 0; let topicCount = 0; let faqCount = 0; let faqLibraryCount = 0;
for (const file of files) {
  const path = '/' + relative(root,file).replaceAll('\\','/').replace(/index\.html$/,'');
  const html = await readFile(file,'utf8');
  const fail = message => issues.push(`${path}: ${message}`);
  // Astro static redirects are transport pages, not indexable content articles.
  if (/<meta[^>]+http-equiv="refresh"/i.test(html)) {
    const target = html.match(/<link rel="canonical" href="https:\/\/jichang-tuijian\.co(\/[^"]*)"/)?.[1];
    if (!target) fail('redirect missing destination canonical');
    else { try { await stat(join(root, target, 'index.html')); } catch { fail(`broken redirect ${target}`); } }
    continue;
  }
  const title = plain(html.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? '');
  const description = html.match(/<meta\s+name="description"\s+content="([^"]*)"/)?.[1] ?? '';
  for (const [name,value,map] of [['title',title,titles],['description',description,descriptions]]) {
    if (!value) fail(`missing ${name}`);
    else if (map.has(value)) fail(`duplicate ${name} with ${map.get(value)}`);
    else map.set(value,path);
  }
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  if (new Set(ids).size !== ids.length) fail('duplicate element IDs');
  if ((html.match(/<h1\b/g) ?? []).length !== 1) fail('expected exactly one H1');
  if (!/<link rel="canonical" href="https:\/\/jichang-tuijian\.co\//.test(html)) fail('missing production canonical');
  const json = [];
  for (const match of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try { const data = JSON.parse(match[1]); json.push(...(Array.isArray(data) ? data : [data])); } catch { fail('invalid JSON-LD'); }
  }
  const body = html.match(/<div class="reading-body[^>]*>([\s\S]*?)<aside class="article-toc-sidebar"/)?.[1];
  if (body) {
    articles++;
    if (path.startsWith('/topics/')) topicCount++;
    const headings = [...body.matchAll(/<h2\s+id="([^"]+)"/g)].map(match => match[1]);
    const toc = html.match(/<nav class="article-toc-nav"[^>]*>([\s\S]*?)<\/nav>/)?.[1] ?? '';
    const targets = [...toc.matchAll(/href="#([^"]+)"/g)].map(match => match[1]);
    if (headings.length !== targets.length || headings.some(id => !targets.includes(id))) fail('TOC differs from article headings');
    const faq = json.find(schema => schema['@type'] === 'FAQPage');
    const visibleFaq = [...body.matchAll(/<section class="reading-faq"[\s\S]*?<\/section>/g)].map(match => match[0]).join('');
    const questions = [...visibleFaq.matchAll(/<summary[^>]*>([\s\S]*?)<\/summary>/g)].map(match => plain(match[1]));
    const answers = [...visibleFaq.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)].map(match => plain(match[1]));
    if (!faq || !questions.length) fail('missing topic FAQ');
    else {
      faqCount += questions.length;
      if (faq.mainEntity.length !== questions.length || faq.mainEntity.some((item,index) => plain(item.name) !== questions[index] || plain(item.acceptedAnswer.text) !== answers[index])) fail('FAQ schema differs from visible FAQ');
    }
    for (const paragraph of body.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)) {
      const text = plain(paragraph[1]);
      if (text.length < 90) continue;
      const locations = duplicates.get(text) ?? new Set(); locations.add(path); duplicates.set(text,locations);
    }
  }
  if (path === '/questions/') {
    const faq = json.find(schema => schema['@type'] === 'FAQPage');
    const blocks = [...html.matchAll(/<details[^>]*data-faq-item[^>]*>([\s\S]*?)<\/details>/g)].map(match => match[1]);
    const questions = blocks.map(block => plain(block.match(/<summary[^>]*>[\s\S]*?<b[^>]*>([\s\S]*?)<\/b>[\s\S]*?<\/summary>/)?.[1] ?? ''));
    const answers = blocks.map(block => plain(block.match(/<p[^>]*>([\s\S]*?)<\/p>/)?.[1] ?? ''));
    faqLibraryCount = questions.length;
    if (questions.length < 150) fail(`expected at least 150 FAQ entries, found ${questions.length}`);
    if (new Set(questions).size !== questions.length) fail('duplicate FAQ questions');
    if (questions.some(question => !question) || answers.some(answer => !answer)) fail('empty visible FAQ content');
    if (!faq) fail('missing FAQPage schema');
    else if (faq.mainEntity.length !== questions.length || faq.mainEntity.some((item,index) => plain(item.name) !== questions[index] || plain(item.acceptedAnswer.text) !== answers[index])) fail('FAQ schema differs from visible FAQ');
  }
  for (const link of html.matchAll(/href="(\/(?!\/)[^"?#]*)(#[^"]*)?(?:\?[^"]*)?"/g)) {
    const target = decodeURIComponent(link[1]);
    const dest = resolve(root, '.'+target);
    try {
      const info = await stat(dest);
      const linked = info.isDirectory() ? join(dest,'index.html') : dest;
      await stat(linked);
      if (link[2] && linked.endsWith('.html')) {
        const targetHtml = linked === file ? html : await readFile(linked,'utf8');
        if (!targetHtml.includes(`id="${decodeURIComponent(link[2].slice(1))}"`)) fail(`missing target ${target}${link[2]}`);
      }
    } catch { fail(`broken internal link ${target}`); }
  }
}
if (topicCount !== 30) issues.push(`Expected 30 topic pages, found ${topicCount}`);
const sitemap = await readFile(join(root,'sitemap-0.xml'),'utf8');
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
for (const url of sitemapUrls) {
  if (/\/404(?:\.html|\/)$/.test(url) || /\/jichang\/[^/]+\/$/.test(url)) issues.push(`Non-indexable URL in sitemap: ${url}`);
}
for (const file of files.filter(file => relative(root,file).replaceAll('\\','/').startsWith('topics/') && !relative(root,file).replaceAll('\\','/').endsWith('topics/index.html'))) {
  const url = 'https://jichang-tuijian.co/' + relative(root,file).replaceAll('\\','/').replace(/index\.html$/,'');
  if (!sitemapUrls.includes(url)) issues.push(`Topic missing from sitemap: ${url}`);
}
const repeated = [...duplicates].filter(([,paths]) => paths.size > 1);
for (const [paragraph,paths] of repeated) issues.push(`Repeated article paragraph in ${[...paths].join(', ')}: ${paragraph.slice(0,55)}…`);
const uniqueIssues = [...new Set(issues)];
console.log(JSON.stringify({ pages:files.length, sitemapUrls:sitemapUrls.length, articles, topicPages:topicCount, articleFaqQuestions:faqCount, faqLibraryQuestions:faqLibraryCount, duplicateLongParagraphs:repeated.length, issues:uniqueIssues },null,2));
process.exitCode = uniqueIssues.length ? 1 : 0;
