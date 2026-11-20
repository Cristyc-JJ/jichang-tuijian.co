import { readdir, writeFile, copyFile } from 'node:fs/promises';
import { resolve, join, relative } from 'node:path';

const root = resolve('dist');

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  return (
    await Promise.all(
      entries.map(entry =>
        entry.isDirectory() ? walk(join(dir, entry.name)) : [join(dir, entry.name)]
      )
    )
  ).flat();
}

const files = (await walk(root)).filter(file => file.endsWith('.html'));
const today = new Date().toISOString().split('T')[0];

const sitemapUrls = [];

for (const file of files) {
  const rel = relative(root, file).replaceAll('\\', '/');
  // Skip 404, redirects and excluded routes (only individual legacy /jichang/:slug/ redirects)
  if (rel === '404.html' || (rel.startsWith('jichang/') && rel !== 'jichang/index.html')) continue;
  
  const path = '/' + rel.replace(/index\.html$/, '');
  const url = `https://jichang-tuijian.co${path === '/' ? '/' : path + (path.endsWith('/') ? '' : '/')}`;
  
  let priority = '0.7';
  let changefreq = 'weekly';
  
  if (path === '/') {
    priority = '1.0';
    changefreq = 'daily';
  } else if (path.startsWith('/jichang-tuijian/') || path === '/compare/') {
    priority = '0.9';
    changefreq = 'daily';
  } else if (path.startsWith('/reviews/') || path.startsWith('/topics/') || path.startsWith('/guides/')) {
    priority = '0.8';
    changefreq = 'weekly';
  } else if (path === '/questions/' || path === '/jichang-faq/') {
    priority = '0.8';
    changefreq = 'weekly';
  } else if (['/about/', '/contact/', '/privacy/', '/terms/', '/disclaimer/', '/affiliate-disclosure/'].includes(path) || path.startsWith('/authors/')) {
    priority = '0.5';
    changefreq = 'monthly';
  }
  
  sitemapUrls.push({ url, priority, changefreq });
}

// Deduplicate and sort
const unique = new Map();
for (const item of sitemapUrls) {
  unique.set(item.url, item);
}
const sorted = [...unique.values()].sort((a, b) => {
  if (b.priority !== a.priority) return Number(b.priority) - Number(a.priority);
  return a.url.localeCompare(b.url);
});

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sorted.map(entry => `  <url>
    <loc>${entry.url}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`).join('\n')}
</urlset>
`;

await writeFile(resolve('public/sitemap.xml'), sitemapXml, 'utf8');
await writeFile(resolve('dist/sitemap.xml'), sitemapXml, 'utf8');
try {
  await copyFile(resolve('public/sitemap.xsl'), resolve('dist/sitemap.xsl'));
} catch {}
console.log(`Successfully generated public/sitemap.xml with ${sorted.length} URLs!`);
