{
const $ = s => document.querySelector(s), pic = n => `img/${n}.webp`;
const bar = $('#stages'), pics = $('#pics'), picks = $('#picks');
const runsOf = s => RUNS.filter(r => r.stage === s.id), minutes = l => Math.round(l.reduce((n, r) => n + r.min, 0));
const WORD = { done: 'Approved', now: 'In progress', later: 'Not reached yet' };

// ---- The bar: one block per stage ----
bar.innerHTML = STAGES.map((s, i) => {
  const l = runsOf(s);
  return `<button type="button" role="tab" id="tab-${s.id}" aria-controls="panel" data-i="${i}" class="${s.state}"><b>${s.name}</b><span>${WORD[s.state]}${l.length ? `<br>${l.length} ${l.length > 1 ? 'rounds' : 'round'}, ${minutes(l)} min` : ''}</span></button>`;
}).join('');

// ---- Pictures share one frame, so switching never jumps ----
pics.innerHTML = RUNS.filter(r => r.img).map(r => `<img data-k="${r.img}" class="aligned" alt="" ${r.img === 'r0' ? '' : 'loading="lazy"'} src="${pic(r.img)}">`).join('') + '<img data-k="tank" class="icon" alt="" src="img/tank.svg">' + `<img src="${pic('r0')}" class="aligned over" alt="">`;

let at = -1;
const over = on => { const g = $('#ghost'); pics.classList.toggle('ghosted', on); if (g) { g.setAttribute('aria-pressed', on); g.textContent = on ? 'Take the 2000 tank off' : 'Lay the 2000 tank over it'; } };
const showRun = (s, r) => {
  const k = r ? r.img : 'tank', alt = r ? r.img === 'r0' ? 'The original tank from 2000, with its camouflage painted on' : `The tank: ${r.name}` : 'A plain icon of a tank';
  pics.querySelectorAll('[data-k]').forEach(e => { const on = e.dataset.k === k; e.classList.toggle('on', on); e.alt = on ? alt : ''; });
  $('#blank').hidden = !!k;
  $('#run-t').textContent = r ? 'On the tank' + (r.name.match(/, round \d/)?.[0] || '') : 'The tank isn’t here yet';
  $('#run-d').textContent = r ? r.did : 'A picture will go here when it is.';
  $('#run-n').textContent = r ? r.next : ''; $('#run-n').hidden = !r;
  picks.querySelectorAll('[data-r]').forEach(b => b.setAttribute('aria-pressed', RUNS[b.dataset.r] === r));
  const g = $('#ghost'); if (g) g.hidden = !r?.aligned;
  if (!r?.aligned) over(false);
};
const show = (i, move) => {
  const s = STAGES[i], l = runsOf(s); at = i;
  bar.querySelectorAll('button').forEach((b, n) => { b.setAttribute('aria-selected', n === i); b.tabIndex = n === i ? 0 : -1; });
  $('#panel').setAttribute('aria-labelledby', `tab-${s.id}`);
  $('#st-t').textContent = s.title; $('#st-why').textContent = s.why; $('#st-who').textContent = s.who; $('#st-look').textContent = s.look; $('#st-skip').textContent = s.skip;
  picks.innerHTML = (l.length > 1 ? `<div role="group" aria-label="Rounds">${l.map((r, n) => `<button type="button" data-r="${RUNS.indexOf(r)}">Round ${n + 1}</button>`).join('')}</div>` : '') +
    (l.some(r => r.aligned) ? '<button type="button" id="ghost" aria-pressed="false">Lay the 2000 tank over it</button>' : '');
  showRun(s, l[l.length - 1]);
  if (move) { const b = bar.children[i], w = $('#belt'); w.scrollTo({ left: b.offsetLeft - (w.clientWidth - b.offsetWidth) / 2, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); }
};
bar.addEventListener('click', e => { const b = e.target.closest('button'); if (b) show(+b.dataset.i, true); });
bar.addEventListener('keydown', e => {
  const n = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: STAGES.length - 1 }[e.key]; if (n === undefined) return;
  e.preventDefault(); const to = Math.max(0, Math.min(STAGES.length - 1, n)); show(to, true); bar.children[to].focus({ preventScroll: true });
});
picks.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.id === 'ghost') over(b.getAttribute('aria-pressed') !== 'true'); else showRun(STAGES[at], RUNS[b.dataset.r]);
});
show(0);

// ---- Lists and tables ----
const rows = a => a.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('');
$('#checks').innerHTML = CHECKS.map(([q, w]) => `<li><b>${q}</b>${w}</li>`).join('');
$('#say').innerHTML = rows(SAY.map(([a, b]) => [`“${a}”`, b]));
$('#files').innerHTML = rows(FILES.map(([a, b]) => [`<code>${a}</code>`, b]));
$('#limits').innerHTML = rows(LIMITS);
$('#lv-head').innerHTML = '<th scope="col">Level</th>' + STAGES.map(s => `<th scope="col">${s.name}</th>`).join('') + '<th scope="col">What it means</th>';
$('#levels').innerHTML = LEVELS.map(([n, k, d]) => `<tr><th scope="row">${n}</th>${[...k].map(c => `<td class="${c}"><i>${c === 'y' ? 'You' : 'Director'}</i></td>`).join('')}<td>${d}</td></tr>`).join('');
const sum = k => RUNS.reduce((n, r) => n + r[k], 0);
$('#track').innerHTML = RUNS.map(r => `<div style="--m:${Math.round(r.min)}"${r.img ? '' : ' class="short"'}><span>${r.img ? r.name.replace(', round', '') : '2'}</span></div>`).join('');
$('#cost-rows').innerHTML = RUNS.map(r => `<tr><th scope="row">${r.name}${r.img ? '' : ' (stopped)'}</th><td>${r.min.toFixed(1)}</td><td>${r.tokens.toFixed(1)}</td><td>${r.share}%</td></tr>`).join('') +
  `<tr class="sum"><th scope="row">So far</th><td>${sum('min').toFixed(0)}</td><td>${sum('tokens').toFixed(1)}</td><td>about 3%</td></tr>`;
$('#updated').textContent = UPDATED;

// ---- Templates: the page shows the same files it offers to download ----
document.querySelectorAll('[data-file]').forEach(async box => {
  const pre = box.querySelector('pre'), b = box.querySelector('button');
  try {
    const r = await fetch(box.dataset.file); if (!r.ok) throw r;
    const text = (await r.text()).trim(); pre.firstChild.textContent = text; b.hidden = !navigator.clipboard;
    b.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(text); b.textContent = 'Copied'; } catch { b.textContent = 'Couldn’t copy. Use Download'; }
      setTimeout(() => { b.textContent = 'Copy'; }, 2500);
    });
  } catch { pre.hidden = true; } // the download link still works
});
}
