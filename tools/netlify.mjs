/* Copies the finished website into netlify-upload, ready to drag onto Netlify. Run through: npm run netlify */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), from = path.join(root, 'dist/infinnium-angular/browser'), to = path.join(root, 'netlify-upload');
fs.rmSync(to, { recursive: true, force: true });
fs.cpSync(from, to, { recursive: true });
const all = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? all(path.join(d, e.name)) : [path.join(d, e.name)]), files = all(to);
console.log(`netlify-upload is ready: ${files.length} files, ${(files.reduce((n, f) => n + fs.statSync(f).size, 0) / 1e6).toFixed(1)} MB`);
