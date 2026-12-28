/* Made by tools/sync.mjs from the demo. Change the demo, then run: npm run sync */
export default function (page) {
const { document, addEventListener, requestAnimationFrame, cancelAnimationFrame, setTimeout, clearTimeout, setInterval, clearInterval, IntersectionObserver, ResizeObserver } = page;
/* Build a notification list from invented people. */
(function (root) {
  const { notify, byPlace } = root.FourIG.modes, KINDS = { id: 'National ID', bank: 'Bank details', health: 'Health data', login: 'Passwords', email: 'Email only' };
  const P = [['Amara Osei', 'Virginia', 'id bank'], ['Daniel Brandt', 'Germany', 'email'], ['Lucia Ferrante', 'Italy', 'health email'], ['Jonas Weller', 'Germany', 'bank'], ['Mina Sato', 'California', 'login email'], ['Priya Nair', 'India', 'id email'], ['Oskar Lund', 'Virginia', 'email'], ['Elena Petrova', 'California', 'health id'], ['Tomas Rivera', 'Texas', 'bank login'], ['Grace Okafor', 'Texas', 'email'], ['Yusuf Demir', 'Germany', 'id'], ['Hannah Cole', 'Virginia', 'health']].map(([name, place, f]) => ({ name, place, found: f.split(' ') }));
  let on = ['id', 'bank', 'health', 'login'];
  const kinds = document.querySelector('.kinds'), list = document.querySelector('.people'), count = document.querySelector('.list-count'), places = document.querySelector('.places');
  kinds.innerHTML = Object.entries(KINDS).map(([k, n]) => `<button type="button" role="switch" data-k="${k}">${n}<small>${P.filter(p => p.found.includes(k)).length} people</small></button>`).join('');
  list.innerHTML = P.map((p, i) => `<li data-i="${i}"><b>${p.name}</b><span>${p.place}</span><em>${p.found.map(k => KINDS[k]).join(', ')}</em><strong></strong></li>`).join('');
  function draw() {
    const told = notify(P, on), by = byPlace(told);
    for (const b of kinds.children) b.setAttribute('aria-checked', on.includes(b.dataset.k));
    for (const li of list.children) { const yes = told.includes(P[li.dataset.i]); li.classList.toggle('yes', yes); li.lastElementChild.textContent = yes ? 'Notify' : 'Not needed'; }
    count.textContent = told.length ? `${told.length} of ${P.length} people to notify, in ${by.length} ${by.length === 1 ? 'place' : 'places'}` : 'Nobody to notify yet. Choose at least one kind of data.';
    places.innerHTML = by.map(([n, c]) => `<span style="--n:${c}">${n} ${c}</span>`).join('');
  }
  kinds.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (!b) return; const k = b.dataset.k; on = on.includes(k) ? on.filter(x => x !== k) : [...on, k]; draw(); });
  draw();
})(window);
}
