/* Made by tools/sync.mjs from the demo. Change the demo, then run: npm run sync */
export default function (page) {
const { document, addEventListener, requestAnimationFrame, cancelAnimationFrame, setTimeout, clearTimeout, setInterval, clearInterval, IntersectionObserver, ResizeObserver } = page;
/* Turns per-source sample data into the totals the Overview screen shows. */
(function (root) {
  /* Share a whole number by weight so the parts always add up to it. */
  const split = (total, weights) => {
    const all = weights.reduce((a, b) => a + b, 0);
    const exact = weights.map(w => total * w / all);
    const parts = exact.map(Math.floor);
    const order = exact.map((e, i) => [e - parts[i], i]).sort((a, b) => b[0] - a[0] || a[1] - b[1]);
    let left = total - parts.reduce((a, b) => a + b, 0);
    for (let k = 0; left > 0; k++, left--) parts[order[k][1]]++;
    return parts;
  };
  const ranked = (sources, key) => {
    const totals = new Map();
    for (const s of sources) {
      const names = Object.keys(s[key]);
      split(s.records, Object.values(s[key])).forEach((v, i) => totals.set(names[i], (totals.get(names[i]) || 0) + v));
    }
    return [...totals].map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value);
  };
  const aggregate = (sources, id) => {
    const used = id ? sources.filter(s => s.id === id) : sources;
    const months = used.map(s => split(s.records, s.months)).reduce((a, b) => a.map((v, i) => v + b[i]));
    const attention = { exposed: 0, expired: 0, hold: 0 };
    for (const s of used) for (const k in attention) attention[k] += s.attention[k];
    return { records: used.reduce((a, s) => a + s.records, 0), owners: ranked(used, 'owners'), types: ranked(used, 'types'), months, attention };
  };
  const api = { split, aggregate };
  (root.FourIG = root.FourIG || {}).aggregate = api;
})(typeof window === 'undefined' ? globalThis : window);
}
