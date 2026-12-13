import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const htmlFiles = fs.readdirSync(root).filter(name => name.endsWith('.html'));
const errors = [];
const allowedLayers = new Set(['borders', 'capitals', 'terrain']);

if (!htmlFiles.length) errors.push('No HTML pages found.');

for (const file of htmlFiles) {
  const source = fs.readFileSync(path.join(root, file), 'utf8');
  if (!/<title>[^<]+<\/title>/i.test(source)) errors.push(`${file}: missing document title`);
  if (!/<body[^>]+data-page=/i.test(source)) errors.push(`${file}: missing data-page marker`);
  if (/WorldAtlas/i.test(source)) errors.push(`${file}: legacy WorldAtlas branding remains`);
  if (!source.includes('Atlas.io')) errors.push(`${file}: Atlas.io branding missing`);

  for (const match of source.matchAll(/(?:href|src)="([^"]+)"/gi)) {
    const value = match[1].trim();
    if (!value || value.startsWith('#') || /^(?:https?:|mailto:|tel:|data:|javascript:)/i.test(value)) continue;
    const pathname = decodeURIComponent(value.split(/[?#]/)[0]);
    if (!pathname) continue;
    const target = path.resolve(root, pathname.startsWith('/') ? pathname.slice(1) : pathname);
    if (!target.startsWith(root + path.sep) && target !== root) {
      errors.push(`${file}: unsafe local path ${value}`);
      continue;
    }
    if (!fs.existsSync(target)) errors.push(`${file}: missing local asset or page ${value}`);
  }
}

const maps = fs.readFileSync(path.join(root, 'maps.html'), 'utf8');
if (!/<option value="satellite">/i.test(maps)) errors.push('maps.html: satellite basemap option missing');

const explore = fs.readFileSync(path.join(root, 'explore.html'), 'utf8');
for (const match of explore.matchAll(/data-layer="([^"]+)"/g)) {
  if (!allowedLayers.has(match[1])) errors.push(`explore.html: unsupported active layer ${match[1]} must be marked planned/disabled`);
}
if (!/data-layer="borders"[^>]*checked/i.test(explore)) errors.push('explore.html: country boundaries should be enabled by default');

const app = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
const enhancements = fs.readFileSync(path.join(root, 'atlas-enhancements.js'), 'utf8');
if (!app.includes("j.src='atlas-enhancements.js'")) errors.push('app.js: enhancement bundle loader missing');
if (!app.includes("window.dispatchEvent(new Event('atlas:content-ready'))")) errors.push('app.js: dynamic content-ready event missing');
if (!enhancements.includes('atlas:content-ready')) errors.push('atlas-enhancements.js: dynamic content hook missing');

if (errors.length) {
  console.error('Atlas.io smoke checks failed:');
  for (const error of errors) console.error(' - ' + error);
  process.exit(1);
}

console.log(`Atlas.io smoke checks passed: ${htmlFiles.length} HTML pages, local references, branding, satellite selector and active globe layers.`);
