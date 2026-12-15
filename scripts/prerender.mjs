/**
 * After `vite build`, render every page to its own static HTML file, then
 * write sitemap.xml and robots.txt. Each page arrives with its full content,
 * title, description and structured data — what Google reads first.
 */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const server = await import(pathToFileURL(path.join(root, 'dist-server', 'entry-server.js')).href);
const {SITE_URL} = server;
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');

const page = (p) => {
  const {html, head} = server.render(p);
  return template.replace('<!--head-->', head).replace('<!--app-->', html);
};

for (const r of server.routes) {
  const dir = path.join(dist, ...r.path.split('/').filter(Boolean));
  fs.mkdirSync(dir, {recursive: true});
  fs.writeFileSync(path.join(dir, 'index.html'), page(r.path));
  console.log(`✓ ${r.path}`);
}
fs.writeFileSync(path.join(dist, '404.html'), page('/404/'));
console.log('✓ 404.html');

const today = new Date().toISOString().slice(0, 10);
const priority = (p) => (p === '/' ? '1.0' : p.split('/').filter(Boolean).length === 1 ? '0.8' : '0.7');
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${server.routes.map((r) => `  <url><loc>${SITE_URL}${r.path}</loc><lastmod>${today}</lastmod><priority>${priority(r.path)}</priority></url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap);
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
console.log(`✓ sitemap.xml (${server.routes.length} pages) and robots.txt`);
