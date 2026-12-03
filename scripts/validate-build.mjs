import { readFile, readdir } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../dist/', import.meta.url));
const origin = 'https://www.forfactor.com';
const expected = ['/', '/about/', '/products/', '/products/keenout/', '/products/heela/', '/products/pronovo/', '/contact/', '/privacy/'];
const files = new Set();

async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) await walk(path);
    else files.add(relative(root, path));
  }
}

await walk(root);
const htmlFiles = [...files].filter((file) => file.endsWith('.html'));
const found = new Set();
const errors = [];

for (const file of htmlFiles) {
  const html = await readFile(join(root, file), 'utf8');
  const route = `/${file.replace(/index\.html$/, '')}`;
  found.add(route);

  if (file !== '404.html' && !html.includes(`rel="canonical" href="${origin}${route}"`)) {
    errors.push(`${route}: missing or incorrect canonical`);
  }
  if (!html.includes(`property="og:url" content="${origin}${route}"`)) {
    errors.push(`${route}: incorrect social preview URL`);
  }

  const social = html.match(/property="og:image" content="([^"]+)"/)?.[1];
  if (
    !social?.startsWith(`${origin}/`) ||
    !/\.(jpg|jpeg|png)$/.test(social) ||
    !files.has(new URL(social).pathname.slice(1)) ||
    !html.includes(`name="twitter:image" content="${social}"`)
  ) {
    errors.push(`${route}: missing or incorrect social preview image`);
  }

  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) {
    try { JSON.parse(json); } catch { errors.push(`${route}: invalid JSON-LD`); }
  }
  for (const [, path] of html.matchAll(/(?:href|src)="\/(?!\/)([^"#?]*)/g)) {
    const destination = path.endsWith('/') || !path ? `${path}index.html` : path;
    if (!files.has(destination)) errors.push(`${route}: broken internal URL /${path}`);
  }
}

for (const route of expected) {
  if (!found.has(route)) errors.push(`Missing generated route ${route}`);
}

const robots = await readFile(join(root, 'robots.txt'), 'utf8');
const indexUrl = `${origin}/sitemap-index.xml`;
if (!robots.split(/\r?\n/).includes(`Sitemap: ${indexUrl}`)) {
  errors.push('robots.txt: sitemap index URL incorrect');
}

const sitemapRoutes = new Set();
const readLocations = (xml) => Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/g), ([, url]) => url);
if (files.has('sitemap-index.xml')) {
  const index = await readFile(join(root, 'sitemap-index.xml'), 'utf8');
  for (const url of readLocations(index)) {
    const file = new URL(url).pathname.slice(1);
    if (!url.startsWith(`${origin}/`) || !files.has(file)) {
      errors.push(`Sitemap index: broken entry ${url}`);
      continue;
    }
    const sitemap = await readFile(join(root, file), 'utf8');
    for (const location of readLocations(sitemap)) sitemapRoutes.add(location);
  }
} else {
  errors.push('Sitemap index missing');
}
for (const route of expected) {
  if (!sitemapRoutes.has(`${origin}${route}`)) errors.push(`Sitemap missing ${route}`);
}
for (const location of sitemapRoutes) {
  if (!expected.some((route) => location === `${origin}${route}`)) {
    errors.push(`Sitemap contains unexpected URL ${location}`);
  }
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`Validated ${htmlFiles.length} HTML files, assets and internal links, canonical URLs, social metadata and sitemap index.`);
