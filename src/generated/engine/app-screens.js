/* Made by tools/sync.mjs from the demo. Change the demo, then run: npm run sync */
export default function (page) {
const { document, addEventListener, requestAnimationFrame, cancelAnimationFrame, setTimeout, clearTimeout, setInterval, clearInterval, IntersectionObserver, ResizeObserver } = page;
/* The three redesigned 4iG screens. */
(function (root) {
  const { data: D, redaction: R, aggregate: A, renderDoc, renderTypes, esc } = root.FourIG;
  const fmt = n => n.toLocaleString('en-US');
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const ICONS = {
    overview: '<path d="M3 3h6v8H3zM11 3h6v4h-6zM11 9h6v8h-6zM3 13h6v4H3z"/>',
    connections: '<circle cx="5" cy="5" r="2.5"/><circle cx="15" cy="7" r="2.5"/><circle cx="8" cy="15" r="2.5"/><path d="M7.4 5.5l5.2 1M5.7 7.4l1.6 5.2M13.3 8.9l-3.7 4.3"/>',
    review: '<path d="M4 2h8l4 4v12H4z"/><path d="M7 9h6M7 13h3" stroke-width="2.6"/>'
  };
  const NAMES = { overview: 'Overview', connections: 'Connections', review: 'Review & Redact' };

  /* Shared frame. Returns the area each screen draws into. */
  function frame(mount, screen) {
    mount.innerHTML = `<div class="app">
      <div class="app-side" aria-hidden="true"><svg class="app-logo"><use href="#logo-4ig"/></svg><ul>${Object.keys(NAMES).map(k =>
        `<li data-go="${k}"><svg viewBox="0 0 20 20">${ICONS[k]}</svg>${esc(NAMES[k])}</li>`).join('')}</ul></div>
      <div class="app-main">
        <div class="app-bar"><span>Space: <b>HR and Finance archive</b></span><span class="app-search" aria-hidden="true">Quick search<kbd>Ctrl /</kbd></span><span class="demo-tag">Demo data</span></div>
        <div class="app-body"></div>
      </div></div>`;
    mark(mount, screen);
    return mount.querySelector('.app-body');
  }
  const mark = (mount, screen) => mount.querySelectorAll('[data-go]').forEach(li => li.classList.toggle('on', li.dataset.go === screen));

  const bars = rows => {
    const max = rows[0].value;
    return `<ul class="bars">${rows.map(r => `<li><span>${esc(r.name)}</span><b>${fmt(r.value)}</b><i style="--w:${r.value / max * 100}%"></i></li>`).join('')}</ul>`;
  };

  /* Overview */
  function renderOverview(el, { interactive }) {
    let picked = null;
    const max = Math.max(...D.sources.map(s => s.records)), tag = interactive ? 'button' : 'span';
    el.innerHTML = `
      <div class="ov-head"><h3 class="app-h"></h3>${interactive ? '<button type="button" class="clear" hidden>Show all sources</button>' : ''}</div>
      <dl class="alerts" ${interactive ? 'aria-live="polite"' : ''}>
        <div class="risk"><dt>records with exposed personal data</dt><dd data-k="exposed"></dd></div>
        <div><dt>records past their retention date</dt><dd data-k="expired"></dd></div>
        <div><dt>records on legal hold</dt><dd data-k="hold"></dd></div>
      </dl>
      <div class="ov-grid">
        <section class="card"><h4>Records by source</h4>${interactive ? '<p class="card-hint">Choose a source to filter everything</p>' : ''}
          <ul class="bars pick">${D.sources.map(s => `<li><${tag} ${interactive ? `type="button" aria-pressed="false" data-src="${s.id}"` : ''}><span>${esc(s.name)}</span><b>${fmt(s.records)}</b><i style="--w:${s.records / max * 100}%"></i></${tag}></li>`).join('')}</ul></section>
        <section class="card" data-p="owners"><h4>Records by owner</h4><div></div></section>
        <section class="card" data-p="types"><h4>Records by file type</h4><div></div></section>
        <section class="card wide"><h4>Changed in 2026</h4><div class="chart"><svg role="img"></svg><p class="tip" hidden></p></div>
          ${interactive ? '<details><summary>As table</summary><div class="scroll"><table class="mini"></table></div></details>' : ''}</section>
      </div>`;
    const q = s => el.querySelector(s);
    let agg;
    const redraw = () => drawMonths(q('.chart'), agg.months);
    const update = () => {
      agg = A.aggregate(D.sources, picked);
      const name = picked ? D.sources.find(s => s.id === picked).name : null;
      q('.app-h').textContent = `${fmt(agg.records)} records ${name ? 'in ' + name : 'across ' + D.sources.length + ' sources'}`;
      for (const dd of el.querySelectorAll('[data-k]')) dd.textContent = fmt(agg.attention[dd.dataset.k]);
      q('[data-p=owners] div').innerHTML = bars(agg.owners);
      q('[data-p=types] div').innerHTML = bars(agg.types);
      if (interactive) {
        q('.clear').hidden = !picked;
        q('.pick').classList.toggle('has', !!picked);
        el.querySelectorAll('[data-src]').forEach(b => b.setAttribute('aria-pressed', b.dataset.src === picked));
        q('.mini').innerHTML = `<tr>${MONTHS.map(m => `<th scope="col">${m}</th>`).join('')}</tr><tr>${agg.months.map(v => `<td>${fmt(v)}</td>`).join('')}</tr>`;
      }
      redraw();
    };
    if (interactive) {
      el.querySelectorAll('[data-src]').forEach(b => b.addEventListener('click', () => { picked = picked === b.dataset.src ? null : b.dataset.src; update(); }));
      q('.clear').addEventListener('click', () => { const was = picked; picked = null; update(); q(`[data-src=${was}]`).focus(); });
    }
    update();
    const ro = new ResizeObserver(redraw);
    ro.observe(q('.chart'));
    return () => ro.disconnect();
  }

  function drawMonths(box, values) {
    const svg = box.querySelector('svg'), tip = box.querySelector('.tip');
    const w = box.clientWidth, h = w < 460 ? 90 : 170, L = 52, Rr = 14, T = 12, B = 28;
    if (!w) return;
    const raw = Math.max(...values), step = [500, 1000, 2000, 2500, 5000, 10000].find(s => raw / s <= 4) || 20000, top = Math.ceil(raw / step) * step;
    const x = i => L + i * (w - L - Rr) / 11, y = v => T + (1 - v / top) * (h - T - B);
    const line = values.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join('');
    const every = w < 460 ? 3 : 1;
    let grid = '';
    for (let v = 0; v <= top; v += step) grid += `<line x1="${L}" x2="${w - Rr}" y1="${y(v)}" y2="${y(v)}" class="grid"/><text x="${L - 10}" y="${y(v) + 4}" text-anchor="end">${fmt(v)}</text>`;
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    svg.setAttribute('height', h);
    const peak = values.indexOf(raw);
    svg.setAttribute('aria-label', `Line chart. Highest in ${MONTHS[peak]} with ${fmt(raw)} records.`);
    svg.innerHTML = grid + MONTHS.map((m, i) => i % every ? '' : `<text x="${x(i)}" y="${h - 6}" text-anchor="middle">${m}</text>`).join('') +
      `<path d="${line}L${x(11)} ${y(0)}L${x(0)} ${y(0)}Z" class="area"/><path d="${line}" class="line"/><g class="cross" visibility="hidden"><line y1="${T}" y2="${h - B}"/><circle r="5"/></g>`;
    const cross = svg.querySelector('.cross');
    box.onpointermove = e => {
      const i = Math.max(0, Math.min(11, Math.round((e.clientX - box.getBoundingClientRect().left - L) / ((w - L - Rr) / 11))));
      cross.setAttribute('visibility', 'visible');
      cross.setAttribute('transform', `translate(${x(i)} 0)`);
      cross.querySelector('circle').setAttribute('cy', y(values[i]));
      tip.hidden = false;
      tip.textContent = `${MONTHS[i]}: ${fmt(values[i])} records`;
      tip.style.left = Math.max(0, Math.min(w - tip.offsetWidth, x(i) - tip.offsetWidth / 2)) + 'px';
    };
    box.onpointerleave = () => { cross.setAttribute('visibility', 'hidden'); tip.hidden = true; };
    tip.hidden = true;
  }

  /* Connections */
  function renderConnections(el) {
    const total = id => D.links.filter(l => l.a === id || l.b === id).reduce((a, l) => a + l.n, 0);
    const rows = D.nodes.map(n => ({ ...n, total: total(n.id) })).sort((a, b) => b.total - a.total);
    const byId = Object.fromEntries(rows.map(n => [n.id, n])), biggest = Math.max(...D.links.map(l => l.n));
    let picked = 'freemail';
    el.innerHTML = `<div class="ov-head"><h3 class="app-h">Who your data is shared with</h3></div>
      <div class="cx-grid">
        <section class="card"><table class="cx-table"><thead><tr><th scope="col">Domain</th><th scope="col">Messages</th></tr></thead><tbody>${rows.map(n =>
          `<tr data-id="${n.id}"><td><button type="button" aria-pressed="false">${n.id}.example<small class="${n.risk ? 'risk' : ''}">${n.risk ? 'Risk: ' : ''}${esc(n.label)}</small></button></td><td>${fmt(n.total)}</td></tr>`).join('')}</tbody></table></section>
        <section class="card cx-right"><h4>The 12 strongest links</h4><div class="graph"><svg aria-hidden="true"></svg></div><div class="cx-note" aria-live="polite"></div></section>
      </div>`;
    const box = el.querySelector('.graph'), svg = box.querySelector('svg');
    const draw = () => {
      const w = box.clientWidth, h = Math.max(300, Math.min(400, w * .72));
      if (!w) return;
      const pad = w < 460 ? 30 : 20, X = n => pad + n.x * (w - 2 * pad), Y = n => 18 + n.y * (h - 56);
      const near = id => id === picked || D.links.some(l => (l.a === picked && l.b === id) || (l.b === picked && l.a === id));
      svg.setAttribute('viewBox', `0 0 ${w} ${h}`); svg.setAttribute('height', h);
      svg.innerHTML = D.links.map(l => {
        const a = byId[l.a], b = byId[l.b], on = l.a === picked || l.b === picked;
        return `<line x1="${X(a)}" y1="${Y(a)}" x2="${X(b)}" y2="${Y(b)}" stroke-width="${1.5 + l.n / biggest * 8}" class="${on ? 'on' : ''}"/>`;
      }).join('') + rows.map(n => {
        const r = n.home ? 20 : 9 + Math.sqrt(n.total / biggest) * 7;
        return `<g data-id="${n.id}" class="node ${n.id === picked ? 'sel' : ''} ${near(n.id) ? '' : 'far'} ${n.risk ? 'risk' : ''}"><circle class="hit" cx="${X(n)}" cy="${Y(n)}" r="28"/><circle cx="${X(n)}" cy="${Y(n)}" r="${r}"/><text x="${X(n)}" y="${Y(n) + r + 17}" text-anchor="middle">${n.id}</text></g>`;
      }).join('');
    };
    const update = () => {
      el.querySelectorAll('tr[data-id]').forEach(tr => {
        tr.classList.toggle('on', tr.dataset.id === picked);
        tr.querySelector('button').setAttribute('aria-pressed', tr.dataset.id === picked);
      });
      const n = byId[picked], mine = D.links.filter(l => l.a === picked || l.b === picked).sort((a, b) => b.n - a.n);
      const other = l => byId[l.a === picked ? l.b : l.a];
      el.querySelector('.cx-note').innerHTML = `<p><b>${n.id}.example</b> exchanged ${fmt(n.total)} messages, most with ${other(mine[0]).id}.example (${fmt(mine[0].n)}).</p>` +
        (n.risk ? '<p class="risk-line">Risk: company data is going to personal email accounts.</p>' : '');
      draw();
    };
    const pick = e => { const t = e.target.closest('[data-id]'); if (t) { picked = t.dataset.id; update(); } };
    el.querySelector('tbody').addEventListener('click', pick);
    svg.addEventListener('click', pick);
    update();
    const ro = new ResizeObserver(draw);
    ro.observe(box);
    return () => ro.disconnect();
  }

  /* Review & Redact. Work is kept when you switch screens. */
  const states = Object.fromEntries(D.files.map(f => [f.id, R.find(R.create(f.doc))]));
  let openFile = D.files[0].id;
  function renderReview(el) {
    el.innerHTML = `<div class="ov-head"><h3 class="app-h">Files waiting for review</h3></div>
      <div class="rv-grid">
        <ul class="rv-files" aria-label="Files">${D.files.map(f => `<li><button type="button" data-f="${f.id}">${esc(f.name).replace(/_/g, "_<wbr>")}<small></small></button></li>`).join('')}</ul>
        <section class="card"><h4 class="rv-name"></h4><p class="card-hint rv-where"></p><div class="doc"></div></section>
        <section class="card rv-side"><h4>Personal data found</h4><p class="rv-count" aria-live="polite"></p><ul class="types"></ul><button type="button" class="btn">Redact all</button></section>
      </div>`;
    const q = s => el.querySelector(s);
    const set = next => { states[openFile] = next; update(); };
    const update = () => {
      const f = D.files.find(x => x.id === openFile), s = states[openFile];
      el.querySelectorAll('[data-f]').forEach(b => {
        const st = states[b.dataset.f], left = st.items.length - st.redacted.size;
        b.setAttribute('aria-pressed', b.dataset.f === openFile);
        b.querySelector('small').textContent = left ? `${left} still visible` : 'All redacted';
      });
      q('.rv-name').textContent = f.name;
      q('.rv-where').textContent = f.where;
      renderDoc(q('.doc'), f.doc, s, id => set(R.toggle(states[openFile], id)));
      q('.rv-count').textContent = R.summary(s);
      renderTypes(q('.types'), s, (t, on) => set(R.setType(states[openFile], t, on)));
      q('.rv-side .btn').setAttribute('aria-disabled', s.redacted.size === s.items.length);
    };
    q('.rv-files').addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (b) { openFile = b.dataset.f; update(); } });
    q('.rv-side .btn').addEventListener('click', () => set(R.redactAll(states[openFile])));
    update();
    return () => {};
  }


  const mount = document.getElementById('app-mount'), tabs = [...document.querySelectorAll('.tabs [role=tab]')];
  const screens = { overview: el => renderOverview(el, { interactive: true }), connections: renderConnections, review: renderReview };
  const body = frame(mount, 'overview');
  let stop = null;
  function open(name) {
    if (stop) stop();
    tabs.forEach(t => { const on = t.dataset.screen === name; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; if (on) mount.setAttribute('aria-labelledby', t.id); });
    mark(mount, name);
    stop = screens[name](body);
  }
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => open(t.dataset.screen));
    t.addEventListener('keydown', e => {
      const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (to === undefined) return;
      e.preventDefault();
      const next = tabs[(to + tabs.length) % tabs.length];
      next.focus(); open(next.dataset.screen);
    });
  });
  /* Mouse shortcut only: keyboard and screen reader users have the tabs. */
  mount.addEventListener('click', e => { const li = e.target.closest('[data-go]'); if (li) open(li.dataset.go); });
  open('overview');
})(window);
}
