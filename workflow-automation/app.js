{
const $ = s => document.querySelector(s), pic = n => `img/${n}.webp`;
const pics = $('#pics'), belt = $('#belt'), told = $('#told'), ghost = $('#ghost');

// ---- Pictures: all loaded into one frame, so switching never jumps ----
pics.innerHTML = RUNS.map((r, i) => r.img ? `<img src="${pic(r.img)}" data-i="${i}" class="${r.photo ? 'photo' : r.wide ? 'chart' : ''}" alt="">` : '').join('') + `<img src="${pic('r0')}" class="over" alt="">`;

// ---- The track. One link is one minute of agent work ----
belt.innerHTML = '<div class="links">' + RUNS.map((r, i) =>
  `<button type="button" data-i="${i}" class="${r.min ? 'run' : 'prep'}" style="${r.min ? `--m:${Math.round(r.min)}` : ''}"><span>${r.short}</span></button>`).join('') + '</div>';

let at = -1;
const show = (i, move) => {
  const r = RUNS[i]; at = i;
  pics.querySelectorAll('[data-i]').forEach(e => { const on = +e.dataset.i === i; e.classList.toggle('on', on); e.alt = on ? `The tank: ${r.name}` : ''; });
  $('#blank').hidden = !!r.img;
  ghost.hidden = !r.aligned;
  if (!r.aligned) over(false);
  belt.querySelectorAll('button').forEach((b, n) => { n === i ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'); b.classList.toggle('past', n < i); });
  told.querySelector('h2').textContent = r.title;
  told.querySelector('.did').textContent = r.did;
  told.querySelector('.next').textContent = r.next;
  told.querySelector('h3').textContent = r.min ? 'What happened next' : 'What it’s for';
  const f = [['Step', r.name], ...(r.min ? [['Agent time', `${r.min} minutes`]] : []), ...(r.facts || [])];
  told.querySelector('dl').innerHTML = f.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
  if (move) { const b = belt.querySelector('[aria-current]'), l = belt; l.scrollTo({ left: b.offsetLeft - (l.clientWidth - b.offsetWidth) / 2, behavior: 'smooth' }); }
};
const over = on => { ghost.setAttribute('aria-pressed', on); pics.classList.toggle('ghosted', on); ghost.textContent = on ? 'Take the 2000 tank off' : 'Lay the 2000 tank over it'; };
ghost.addEventListener('click', () => over(ghost.getAttribute('aria-pressed') !== 'true'));
belt.addEventListener('click', e => { const b = e.target.closest('button'); if (b) show(+b.dataset.i, true); });
belt.addEventListener('keydown', e => {
  const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return;
  e.preventDefault(); const n = Math.max(0, Math.min(RUNS.length - 1, at + d)); show(n, true); belt.querySelector(`[data-i="${n}"]`).focus({ preventScroll: true });
});
show(RUNS.length - 1);
belt.scrollLeft = belt.scrollWidth;

// ---- Tables ----
const rows = a => a.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('');
$('#rules').innerHTML = rows(RULES);
$('#limits').innerHTML = rows(LIMITS);
const paid = RUNS.filter(r => r.min), sum = k => paid.reduce((n, r) => n + r[k], 0);
$('#cost-rows').innerHTML = paid.map(r => `<tr><th scope="row">${r.name}${r.img ? '' : ' (stopped)'}</th><td>${r.min.toFixed(1)}</td><td>${r.tokens.toFixed(1)}</td><td>${r.share}%</td></tr>`).join('') +
  `<tr class="sum"><th scope="row">So far</th><td>${sum('min').toFixed(0)}</td><td>${sum('tokens').toFixed(1)}</td><td>about 3%</td></tr>`;
$('#updated').textContent = UPDATED;
}
