{
const $ = s => document.querySelector(s), pic = n => `img/${n}.webp`;

// ---- Stage scrubber ----
const range = $('#range'), fig = $('#figure'), last = STAGES.length - 1;
range.max = last;
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
fig.innerHTML = STAGES.map((s, i) => s.video ? `<div class="walk" data-i="${i}"><video src="img/${s.img}.mp4" poster="${pic(s.img)}" muted loop playsinline preload="none"></video></div>` : `<img src="${pic(s.img)}" data-i="${i}" alt="" ${i > 2 ? 'loading="eager" fetchpriority="low"' : ''}>`).join('');
$('#ticks').innerHTML = STAGES.map((s, i) => `<li><button type="button" data-i="${i}" aria-label="${s.name}" tabindex="-1">${s.short}</button></li>`).join('');

// ---- Walk: ours and the original are two halves of one video, so they can never drift apart ----
const walk = fig.querySelector('.walk'), film = walk.querySelector('video');
$('.hero header').insertAdjacentHTML('beforeend', `<div class="walk-ui"><button type="button" id="swap"><span>2000 original</span><span>New model</span></button><button type="button" id="pause"><svg viewBox="0 0 24 24"><path/></svg></button></div>`);
const swap = $('#swap'), pause = $('#pause');
let paused = still;
const paint = () => {
  const old = walk.classList.contains('old');
  swap.firstChild.classList.toggle('on', old); swap.lastChild.classList.toggle('on', !old);
  swap.setAttribute('aria-label', old ? 'Showing the 2000 model. Switch to the new one' : 'Showing the new model. Switch to the 2000 one');
  film.setAttribute('aria-label', old ? 'The 2000 trooper walking with his shotgun' : 'The new trooper walking with his shotgun');
  pause.setAttribute('aria-label', paused ? 'Play the walk' : 'Pause the walk');
  pause.querySelector('path').setAttribute('d', paused ? 'M7 4v16l13-8z' : 'M6 4h4v16H6zM14 4h4v16h-4z');
};
swap.addEventListener('click', () => { walk.classList.toggle('old'); paint(); });
pause.addEventListener('click', () => { paused = !paused; paused ? film.pause() : film.play().catch(() => {}); paint(); });
paint();

const show = i => {
  i = Math.max(0, Math.min(last, i));
  const s = STAGES[i], box = $('#stage');
  range.value = i;
  range.style.setProperty('--p', `calc(23px + (100% - 46px) * ${i / last})`);
  range.setAttribute('aria-valuetext', s.name);
  fig.querySelectorAll('[data-i]').forEach(e => {
    const on = +e.dataset.i === i, label = on ? `The trooper at the ${s.name.toLowerCase()} stage` : '';
    e.classList.toggle('on', on);
    if (e === walk) { on && !paused ? film.play().catch(() => {}) : film.pause(); } else e.alt = label;
  });
  $('.hero').classList.toggle('walking', !!s.video);
  box.querySelector('h2').textContent = s.title;
  box.querySelector('.did').textContent = s.did;
  box.querySelector('.why').textContent = s.why;
  document.querySelectorAll('#ticks button').forEach((b, n) => n === i ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'));
  $('#prev').disabled = i === 0; $('#next').disabled = i === last;
};
range.addEventListener('input', () => show(+range.value));
$('#prev').addEventListener('click', () => show(+range.value - 1));
$('#next').addEventListener('click', () => show(+range.value + 1));
$('#ticks').addEventListener('click', e => { const b = e.target.closest('button'); if (b) show(+b.dataset.i); });
show(0);

// ---- Who held which program ----
const lanes = $('#lanes');
lanes.innerHTML = LANES.map((l, y) => {
  let at = 1, h = '';
  l.jobs.forEach((j, x) => {
    if (j.col > at) h += `<span class="idle" style="grid-column:${at + 1}/${j.col + 1}"></span>`;
    h += `<button type="button" class="${j.who}${j.now ? ' now' : ''}" data-k="${y},${x}" aria-pressed="false" style="grid-column:${j.col + 1}/span ${j.span}">${j.t}</button>`;
    at = j.col + j.span;
  });
  if (at <= ROUNDS) h += `<span class="idle" style="grid-column:${at + 1}/${ROUNDS + 2}"></span>`;
  return `<div class="lane"><b>${l.tool}</b>${h}</div>`;
}).join('');
const pickJob = k => {
  const [y, x] = k.split(','), j = LANES[y].jobs[x];
  lanes.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k));
  $('#job').innerHTML = `<b>${j.t}</b>${j.d} <span>(${TEAM[j.who].name}, in ${LANES[y].tool})</span>`;
};
lanes.addEventListener('click', e => { const b = e.target.closest('button'); if (b) pickJob(b.dataset.k); });
pickJob('1,0');
const first = lanes.querySelector('[aria-pressed=true]');
if (first.offsetLeft + first.offsetWidth > lanes.clientWidth) lanes.scrollLeft = first.offsetLeft - 160;

// ---- Small tests ----
$('#tests-list').innerHTML = TESTS.map(t => `<div><img src="${pic(t.img)}" alt="${t.small}" loading="lazy"><h3>${t.small} <span>before ${t.big}</span></h3><p>${t.r}</p></div>`).join('');

// ---- Before and after ----
document.querySelectorAll('.ba').forEach(el => {
  const d = el.dataset;
  el.style.setProperty('--r', d.ratio); el.style.setProperty('--x', '50%');
  el.innerHTML = `<img src="${pic(d.b)}" alt="${d.alt}, after" loading="lazy"><img class="top" src="${pic(d.a)}" alt="${d.alt}, before" loading="lazy"><i></i><span class="la">${d.la}</span><span class="lb">${d.lb}</span><input type="range" min="0" max="100" value="50" aria-label="Compare before and after: ${d.alt}">`;
  const r = el.querySelector('input'), set = v => { r.value = v; el.style.setProperty('--x', r.value + '%'); };
  r.addEventListener('input', () => set(r.value));
  const at = e => { const b = el.getBoundingClientRect(); set((e.clientX - b.left) / b.width * 100); };
  el.addEventListener('pointerdown', at);
  el.addEventListener('pointermove', e => { if (e.buttons || e.pointerType === 'mouse') at(e); });
});

// ---- Faces, always beside the target ----
const faces = $('#faces'), order = [0, 2, 3, 4, 5];
faces.innerHTML = `<div><figure><img src="${pic('f1')}" alt="The target face"><figcaption>The target</figcaption></figure><figure><img id="face" alt=""><figcaption id="face-t"></figcaption></figure></div>` +
  order.map(i => `<button type="button" data-i="${i}" aria-pressed="false"><img src="${pic(FACES[i].img)}" alt="">${FACES[i].t}</button>`).join('') + '<p id="face-d" aria-live="polite"></p>';
const pickFace = i => {
  const f = FACES[i];
  $('#face').src = pic(f.img); $('#face').alt = f.t; $('#face-t').textContent = f.t; $('#face-d').textContent = f.d;
  faces.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.i === i));
};
faces.addEventListener('click', e => { const b = e.target.closest('button'); if (b) pickFace(+b.dataset.i); });
pickFace(2);

// ---- Prompt anatomy ----
const parts = $('#parts'), page = $('#page');
parts.innerHTML = REAL_PROMPT.map((p, i) => `<button type="button" role="tab" data-i="${i}" aria-controls="page">${p.k}</button>`).join('');
page.innerHTML = '<em aria-live="polite"></em>' + REAL_PROMPT.map((p, i) => `<p data-i="${i}">${p.t}</p>`).join('');
const pickPart = i => {
  parts.querySelectorAll('button').forEach((b, n) => b.setAttribute('aria-selected', n === i));
  page.querySelectorAll('p').forEach((b, n) => b.classList.toggle('on', n === i));
  page.querySelector('em').textContent = REAL_PROMPT[i].n;
};
[parts, page].forEach(n => n.addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) pickPart(+b.dataset.i); }));
pickPart(0);

$('#ideas').innerHTML = IDEAS.map(i => `<li><b>${i.t}</b>${i.d}${i.s ? `<i>${i.s}</i>` : ''}</li>`).join('');

// ---- Short loops play only while they can be seen ----
document.querySelectorAll('.film video').forEach(v => {
  if (still) { v.controls = true; return; }
  const flip = () => { v.paused ? v.play() : v.pause(); };
  v.tabIndex = 0;
  v.addEventListener('click', flip);
  v.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flip(); } });
  new IntersectionObserver(([e]) => e.isIntersecting ? v.play().catch(() => {}) : v.pause(), { threshold: .3 }).observe(v);
});
$('#updated').textContent = UPDATED;
}
