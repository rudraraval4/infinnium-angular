/* Brings the latest demo into this Angular project. Run: npm run sync
   Reads ../infinnium-makeover (or the folder in DEMO) and rewrites src/generated, src/styles and public/assets. Never edit those by hand. */
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const here = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const demo = path.resolve(here, process.env.DEMO || '../infinnium-makeover');
const need = createRequire(import.meta.url);
if (!fs.existsSync(path.join(demo, 'site', 'build.js'))) { console.error('Demo not found at ' + demo); process.exit(1); }
const read = f => fs.readFileSync(path.join(demo, f), 'utf8');
const fresh = dir => { const d = path.join(here, dir); fs.rmSync(d, { recursive: true, force: true }); fs.mkdirSync(d, { recursive: true }); return d; };
const NOTE = 'Made by tools/sync.mjs from the demo. Change the demo, then run: npm run sync';

/* ---------- addresses: the same ones the current website uses ---------- */
const FIXED = { index: '/', '4ig': '/products/4ig', breachprofiler: '/products/breach-profiler', obscurepi: '/products/obscure-pi', solutions: '/solutions', partner: '/partner', news: '/resources/news-and-events', about: '/aboutUs', contact: '/contactUs' };
const route = file => { const n = file.replace(/\.html$/, ''); if (FIXED[n]) return FIXED[n]; if (n.startsWith('solution-')) return '/solutions/' + n.slice(9).replace(/^ediscovery$/, 'eDiscovery'); if (n.startsWith('news-')) return '/resources/news-and-events/' + n.slice(5); throw new Error('No address for ' + file); };

/* ---------- a piece of a demo page becomes an Angular template ---------- */
const template = html => html
  .replace(/<script[\s\S]*?<\/script>/g, '')
  .replace(/[{}@]/g, c => ({ '{': '&#123;', '}': '&#125;', '@': '&#64;' })[c])
  .replace(/(src|href)="assets\//g, '$1="/assets/').replace(/url\(\.\.\/assets\//g, 'url(/assets/')
  .replace(/<a\b([^>]*?)href="([^"]*)"/g, (all, before, url) => {
    if (/^(https?:|mailto:|tel:)/.test(url)) return all;
    const [file, id] = url.split('#');
    return `<a${before}${file ? `routerLink="${route(file)}"` : '[routerLink]="[]"'}${id ? ` fragment="${id}"` : ''}`;
  })
  .replace(/<form id="contact-form"[\s\S]*?<button class="btn" type="submit">([^<]*)<\/button>[\s\S]*?<\/form>/g, '<app-contact-form submitLabel="$1" />');
const between = (html, tag) => { const m = html.match(new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*)</${tag}>`)); if (!m) throw new Error('No <' + tag + '>'); return m; };

const pages = fresh('src/generated/pages'), save = (f, t) => fs.writeFileSync(path.join(pages, f), `<!-- ${NOTE} -->\n${t.trim()}\n`), meta = {};
for (const file of fs.readdirSync(demo).filter(f => f.endsWith('.html'))) {
  const h = read(file), name = file.replace('.html', ''), body = h.match(/<body([^>]*)>/)[1];
  const all = [...h.matchAll(/<script src="js\/([\w-]+)\.js"/g)].map(m => m[1]);
  meta[route(file)] = { title: h.match(/<title>([^<]*)/)[1], description: h.match(/name="description" content="([^"]*)"/)[1], bodyClass: name === '4ig' ? 'four-ig' : (body.match(/class="([^"]*)"/)?.[1] || '').trim(), scripts: all.filter(s => !['nav', 'form', 'form-rules'].includes(s)) };
  if (/^(solution-|news-)/.test(name)) continue; // these share one component each and take their words from content.ts
  save(name + '.html', template(between(h, 'main')[1]));
}
/* step-by-step sections of three solutions */
for (const s of ['automated-redaction', 'unified-information-governance', 'ediscovery']) { const m = read(`solution-${s}.html`).match(/<section class="flow [\s\S]*?<\/section>/); save(`flow-${s}.html`, template(m[0])); }
/* shared menu, footer and logos */
const home = read('index.html');
save('header.html', template(between(home, 'header')[0])
  .replace(/(<button type="button" aria-expanded="false" aria-controls="m-(products|solutions|resources)")/g, `$1 [class.here]="section() === '$2'"`)
  .replace(/<a (routerLink="\/(?:partner|aboutUs)")/g, '<a $1 routerLinkActive ariaCurrentWhenActive="page"'));
save('footer.html', template(between(home, 'footer')[0]).replace('data-dialog="cookies"', '(click)="cookies.showModal()"').replace('<dialog id="cookies"', '<dialog #cookies id="cookies"').replace('class="btn close"', 'class="btn close" (click)="cookies.close()"'));
save('sprite.html', home.match(/<svg width="0" height="0"[\s\S]*?<\/svg>/)[0].replace(/[{}@]/g, ''));

/* ---------- words used by the shared components ---------- */
const { solutions, products, figures, team, news } = need(path.join(demo, 'site', 'content.js'));
const data = (name, type, v) => `export const ${name}: ${type} = ${JSON.stringify(v, null, 2)};\n`;
fs.writeFileSync(path.join(here, 'src/generated/content.ts'), `/* ${NOTE} */
export interface FlowSteps { kind: 'redact' | 'govern' | 'search'; title: string; steps: [string, string][]; }
export interface Solution { slug: string; name: string; full?: string; look: string; side?: string; product: string; line: string; intro: string; feats: [string, string][]; more: [string, string][]; flow?: FlowSteps; path: string; }
export interface Product { name: string; href: string; line: string; path: string; }
export interface Article { slug: string; date: string; title: string; brief: string; body: string[]; path: string; }
export interface PageMeta { title: string; description: string; bodyClass: string; scripts: string[]; }
` + data('solutions', 'Solution[]', solutions.map(s => ({ ...s, path: route(`solution-${s.slug}.html`) }))) + data('products', 'Record<string, Product>', Object.fromEntries(Object.entries(products).map(([k, p]) => [k, { ...p, path: route(p.href) }]))) + data('news', 'Article[]', news.map(a => ({ ...a, path: route(`news-${a.slug}.html`) })))
  + data('pageMeta', 'Record<string, PageMeta>', meta) + data('dayLooks', 'string[]', JSON.parse(read('site/build.js').match(/const DAY = (\[[^\]]*\])/)[1].replace(/'/g, '"'))));

/* ---------- scenes and behaviour: the same code, wrapped so it can be stopped when the visitor leaves the page ---------- */
const engine = fresh('src/generated/engine'), HOOKS = 'document, addEventListener, requestAnimationFrame, cancelAnimationFrame, setTimeout, clearTimeout, setInterval, clearInterval, IntersectionObserver, ResizeObserver', used = [...new Set(['nav', ...Object.values(meta).flatMap(m => m.scripts)])];
for (const s of used) fs.writeFileSync(path.join(engine, s + '.js'), `/* ${NOTE} */\nexport default function (page) {\nconst { ${HOOKS} } = page;\n${read(`js/${s}.js`).replace(/if \(typeof module !== 'undefined'\) module\.exports = api;\s*else /, '').replace(/location\.search (===|!==) '\?still'/g, "document.documentElement.dataset.still $1 '1'").trim()}\n}\n`);
fs.writeFileSync(path.join(engine, 'index.ts'), `/* ${NOTE} */\n// each file is fetched only by the pages that use it\nexport const engine: Record<string, () => Promise<{ default: (page: unknown) => void }>> = {\n${used.map(s => `  '${s}': () => import('./${s}.js'),`).join('\n')}\n};\n`);

/* ---------- styles and pictures ---------- */
const styles = fresh('src/styles'); for (const f of ['tokens', 'page', 'app', 'site']) {
  let css = read(`css/${f}.css`).replace(/url\((["']?)\.\.\/assets\//g, 'url($1/assets/');
  /* the 4iG app preview keeps its styles to its own page */
  if (f === 'app') { const frames = []; css = css.replace(/@keyframes[^{]+\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}/g, k => { frames.push(k); return ''; }); css = `:where(body.four-ig){\n${css}\n}\n${frames.join('\n')}\n`; }
  fs.writeFileSync(path.join(styles, f + '.css'), `/* ${NOTE} */\n` + css);
}
fs.cpSync(path.join(demo, 'assets'), fresh('public/assets'), { recursive: true });
console.log(`Synced ${Object.keys(meta).length} pages, ${used.length} scripts, ${solutions.length} solutions, ${news.length} articles.`);
