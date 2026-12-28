/* Made by tools/sync.mjs from the demo. Change the demo, then run: npm run sync */
export default function (page) {
const { document, addEventListener, requestAnimationFrame, cancelAnimationFrame, setTimeout, clearTimeout, setInterval, clearInterval, IntersectionObserver, ResizeObserver } = page;
/* Small rules behind two demos: what ObscurePI can do to a value, and who goes on a breach notification list. */
(function (root) {
  const NAMES = { name: 'Person', id: 'ID', bank: 'Account', email: 'Email' };
  /* seen keeps the same stand-in for the same value, so an anonymized letter still makes sense */
  const change = (item, mode, seen) => {
    if (mode === 'show') return item.text;
    if (mode === 'delete') return '';
    if (mode === 'redact') return NAMES[item.type];
    if (mode === 'anonymize') { const k = item.type + item.text; if (!(k in seen)) { seen.n = seen.n || {}; seen.n[item.type] = (seen.n[item.type] || 0) + 1; seen[k] = `${NAMES[item.type]} ${String.fromCharCode(64 + seen.n[item.type])}`; } return seen[k]; }
    if (mode === 'encrypt') { let h = 2166136261, out = ''; while (out.length < Math.min(18, Math.max(8, item.text.length))) { for (const c of item.text + out) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0; out += h.toString(16).padStart(8, '0'); } return out.slice(0, Math.min(18, Math.max(8, item.text.length))); }
    throw new Error('unknown mode ' + mode);
  };
  /* a person must be told when any chosen kind of data was exposed */
  const notify = (people, kinds) => people.filter(p => p.found.some(k => kinds.includes(k)));
  const byPlace = list => { const m = new Map(); for (const p of list) m.set(p.place, (m.get(p.place) || 0) + 1); return [...m].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])); };
  const api = { change, notify, byPlace };
  (root.FourIG = root.FourIG || {}).modes = api;
})(typeof window === 'undefined' ? globalThis : window);
}
