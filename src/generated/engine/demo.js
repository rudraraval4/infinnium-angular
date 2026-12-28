/* Made by tools/sync.mjs from the demo. Change the demo, then run: npm run sync */
export default function (page) {
const { document, addEventListener, requestAnimationFrame, cancelAnimationFrame, setTimeout, clearTimeout, setInterval, clearInterval, IntersectionObserver, ResizeObserver } = page;
/* Redaction views, shared by "Try it yourself" and the Review screen. */
(function (root) {
  const { redaction: R, data: D } = root.FourIG;
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* Builds the document once per state of "found", then updates in place so focus is kept. */
  function renderDoc(el, doc, state, onToggle) {
    if (el._doc !== doc || el._found !== state.found) {
      el._doc = doc; el._found = state.found;
      el.replaceChildren(...doc.map(part => {
        if (typeof part === 'string' || !state.found) return document.createTextNode(typeof part === 'string' ? part : part.text);
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'pii'; b.dataset.id = part.id; b.textContent = part.text;
        b.onclick = () => el._toggle(part.id);
        return b;
      }));
    }
    el._toggle = onToggle;
    for (const b of el.querySelectorAll('.pii')) {
      const item = state.items.find(i => i.id === b.dataset.id), on = state.redacted.has(item.id), one = D.typeOne[item.type];
      if ((b.getAttribute('aria-pressed') === 'true') !== on || !b.hasAttribute('aria-pressed')) {
        /* The text itself is replaced, so a redacted value cannot be selected or copied. */
        if (on) b.style.minWidth = b.offsetWidth + 'px'; else b.style.minWidth = '';
        b.textContent = on ? one : item.text;
        b.setAttribute('aria-pressed', on);
        b.setAttribute('aria-label', on ? `${one}, redacted` : `${one}: ${item.text}, redact`);
      }
    }
  }

  const typesOf = state => Object.keys(D.typeNames).filter(t => state.items.some(i => i.type === t));
  function renderTypes(ul, state, onType) {
    const types = typesOf(state), key = types.join();
    if (ul._key !== key) {
      ul._key = key;
      ul.innerHTML = types.map(t => `<li><button type="button" class="sw" role="switch" data-t="${t}">${esc(D.typeNames[t])}<small></small></button></li>`).join('');
      ul.onclick = e => { const b = e.target.closest('.sw'); if (b) ul._on(b.dataset.t, b.getAttribute('aria-checked') !== 'true'); };
    }
    ul._on = onType;
    for (const b of ul.querySelectorAll('.sw')) {
      const items = state.items.filter(i => i.type === b.dataset.t), n = items.filter(i => state.redacted.has(i.id)).length;
      b.setAttribute('aria-checked', R.typeStatus(state, b.dataset.t) === 'all');
      b.querySelector('small').textContent = `${n} of ${items.length} hidden`;
    }
  }
  Object.assign(root.FourIG, { renderDoc, renderTypes, esc });

  const docEl = document.getElementById('try-doc'), panel = document.getElementById('try-panel');
  panel.innerHTML = `<p class="count" aria-live="polite"></p><div class="meter" aria-hidden="true"><i></i></div>
    <p class="hint"></p><ul class="types" aria-label="Hide by type"></ul>
    <p class="panel-btns"><button type="button" class="btn" data-do="main"></button><button type="button" class="btn quiet" data-do="reset">Reset</button></p>`;
  const $ = s => panel.querySelector(s);
  let state = R.create(D.letter);
  const set = next => { state = next; draw(); };
  function draw() {
    const all = state.redacted.size === state.items.length;
    renderDoc(docEl, D.letter, state, id => set(R.toggle(state, id)));
    $('.count').textContent = state.found ? R.summary(state) : 'Not scanned yet';
    $('.meter i').style.width = state.redacted.size / state.items.length * 100 + '%';
    $('.hint').textContent = !state.found ? 'Start by finding the personal data in the letter.'
      : all ? 'Safe to share. Click any black bar to show it again.' : 'Click a highlight in the letter, or hide a whole type here.';
    $('.types').hidden = !state.found;
    if (state.found) renderTypes($('.types'), state, (t, on) => set(R.setType(state, t, on)));
    $('[data-do=main]').textContent = state.found ? 'Redact all' : 'Find personal data';
    $('[data-do=main]').setAttribute('aria-disabled', all);
    $('[data-do=reset]').hidden = !state.found;
  }
  panel.addEventListener('click', e => {
    const act = e.target.closest('[data-do]')?.dataset.do;
    if (act === 'main') {
      const first = !state.found; set(first ? R.find(state) : R.redactAll(state));
      if (first) { const sheet = docEl.closest('.paper'), box = docEl.getBoundingClientRect(); for (const b of docEl.querySelectorAll('.pii')) b.style.setProperty('--d', ((b.getBoundingClientRect().left - box.left) / box.width * 1.1).toFixed(2) + 's'); sheet.classList.remove('scan'); void sheet.offsetWidth; sheet.classList.add('scan'); }
    }
    if (act === 'reset') { docEl.closest('.paper').classList.remove('scan'); set(R.reset(state)); $('[data-do=main]').focus(); }
  });
  draw();
})(window);
}
