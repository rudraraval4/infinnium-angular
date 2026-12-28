/* Made by tools/sync.mjs from the demo. Change the demo, then run: npm run sync */
export default function (page) {
const { document, addEventListener, requestAnimationFrame, cancelAnimationFrame, setTimeout, clearTimeout, setInterval, clearInterval, IntersectionObserver, ResizeObserver } = page;
/* Redaction state. Pure logic: every function returns a new state. */
(function (root) {
  const create = doc => ({ items: doc.filter(p => typeof p !== 'string'), found: false, redacted: new Set() });
  const find = s => ({ ...s, found: true });
  const toggle = (s, id) => {
    if (!s.found || !s.items.some(i => i.id === id)) return s;
    const redacted = new Set(s.redacted);
    if (!redacted.delete(id)) redacted.add(id);
    return { ...s, redacted };
  };
  const setType = (s, type, on) => {
    if (!s.found) return s;
    const redacted = new Set(s.redacted);
    for (const i of s.items) if (i.type === type) on ? redacted.add(i.id) : redacted.delete(i.id);
    return { ...s, redacted };
  };
  const redactAll = s => ({ ...s, found: true, redacted: new Set(s.items.map(i => i.id)) });
  const reset = s => ({ ...s, found: false, redacted: new Set() });
  const typeStatus = (s, type) => {
    const all = s.items.filter(i => i.type === type);
    const done = all.filter(i => s.redacted.has(i.id)).length;
    return done === 0 ? 'none' : done === all.length ? 'all' : 'some';
  };
  const summary = s => s.found ? `${s.redacted.size} of ${s.items.length} items redacted` : 'Not scanned yet';

  const api = { create, find, toggle, setType, redactAll, reset, typeStatus, summary };
  (root.FourIG = root.FourIG || {}).redaction = api;
})(typeof window === 'undefined' ? globalThis : window);
}
