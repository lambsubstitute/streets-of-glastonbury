// Puts a version on every script URL in index.html, so a new deploy never runs
// alongside old cached scripts. Run before each commit that goes live: npm run stamp
import { readFileSync, writeFileSync } from 'node:fs';
const file = new URL('../index.html', import.meta.url), d = new Date(), p = n => String(n).padStart(2, '0');
const v = `${d.getFullYear() % 100}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}`;
const html = readFileSync(file, 'utf8')
  .replace(/src="js\/([\w]+\.js)[^"]*"/g, `src="js/$1?v=${v}"`)
  .replace(/data-version="[^"]*"/, `data-version="v${v}"`);
writeFileSync(file, html); console.log('stamped', v);
