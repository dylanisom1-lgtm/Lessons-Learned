// Two small 3D viewers: the original trooper and Outpost One. Plain WebGL, no libraries.
// They draw only when something changes, and nothing moves until someone presses a button.
'use strict';
(() => {
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const bytes = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
const picture = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), rad = Math.PI / 180;

const VERTEX = `#version 300 es
layout(location=0) in vec4 place; layout(location=1) in vec2 paintAt; layout(location=2) in vec2 lightAt; layout(location=3) in vec3 facing;
uniform vec4 bones[192]; uniform mat4 camera; uniform float scale; uniform vec2 tile, lightSize;
out vec2 uv, luv; out vec3 n, at;
void main(){
  int b = int(place.w) * 3; vec4 p = vec4(place.xyz / scale, 1.);
  vec3 w = vec3(dot(bones[b], p), dot(bones[b+1], p), dot(bones[b+2], p));
  n = vec3(dot(bones[b].xyz, facing), dot(bones[b+1].xyz, facing), dot(bones[b+2].xyz, facing));
  uv = paintAt / 8. / tile; luv = lightAt / 16. / lightSize;
  at = w; gl_Position = camera * vec4(w, 1.);
}`;
// look: 0 painted model, 1 painted level, 2 plain shapes, 3 edges
const PIXEL = `#version 300 es
precision highp float;
in vec2 uv, luv; in vec3 n, at; uniform sampler2D paint, light; uniform int look; uniform bool cut; uniform vec3 plain, eye, key; out vec4 color;
void main(){
  if (look == 3) { if (dot(n, eye - at) < 0.) discard; color = vec4(plain, 1.); return; }
  vec4 t = texture(paint, uv); if (cut && t.a < .5) discard;
  vec3 m = normalize(n); float k = max(0., dot(m, key)), up = .5 + .5 * m.z;
  if (look == 2) { color = vec4(plain * (.5 + .16 * up + .42 * k), 1.); return; }
  if (look == 0) { color = vec4(t.rgb * (.74 + .22 * up + .62 * k), 1.); return; }
  vec3 l = pow(texture(light, luv).rgb, vec3(.62));
  color = vec4(t.rgb * (.20 + 1.12 * l), 1.);
}`;

class Stage {
  constructor(box, data, paint, light) {
    this.box = box; this.data = data;
    const c = this.canvas = box.querySelector('canvas'), gl = this.gl = c.getContext('webgl2', { alpha: true, antialias: true });
    if (!gl) throw new Error('No WebGL');
    const prog = this.prog = gl.createProgram();
    for (const [kind, text] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, PIXEL]]) {
      const s = gl.createShader(kind); gl.shaderSource(s, text); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
      gl.attachShader(prog, s);
    }
    gl.linkProgram(prog); if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
    gl.useProgram(prog);
    const at = {}; this.u = n => at[n] ??= gl.getUniformLocation(prog, n);
    // Corners, 20 bytes each
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, bytes(data.v), gl.STATIC_DRAW);
    [[4, gl.SHORT, false, 0], [2, gl.SHORT, false, 8], [2, gl.UNSIGNED_SHORT, false, 12], [3, gl.BYTE, true, 16]].forEach(([n, type, norm, off], i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, type, norm, 20, off); });
    const tri = new Uint16Array(bytes(data.i).buffer), edges = [];
    if (data.lids) { // on the level, only the outline of each flat surface
      const seen = new Map();
      for (let i = 0; i < tri.length; i += 3) for (const [a, b] of [[0, 1], [1, 2], [2, 0]]) { const p = tri[i + a], q = tri[i + b], k = Math.min(p, q) * 65536 + Math.max(p, q); seen.set(k, seen.has(k) ? null : [p, q]); }
      for (const e of seen.values()) if (e) edges.push(...e);
    } else for (let i = 0; i < tri.length; i += 3) edges.push(tri[i], tri[i + 1], tri[i + 1], tri[i + 2], tri[i + 2], tri[i]);
    const store = a => { const b = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, b); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(a), gl.STATIC_DRAW); return b; };
    this.tri = store(tri); this.edges = store(edges); this.edgeCount = edges.length;
    // Every painted surface is cut from one sheet, so it can repeat across a wall
    const soft = gl.getExtension('EXT_texture_filter_anisotropic'), sheet = document.createElement('canvas'), pen = sheet.getContext('2d');
    const load = (img, repeat) => {
      const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      const w = repeat ? gl.REPEAT : gl.CLAMP_TO_EDGE; gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, w); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, w);
      if (repeat) { gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); if (soft) gl.texParameterf(gl.TEXTURE_2D, soft.TEXTURE_MAX_ANISOTROPY_EXT, 8); }
      else gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      return t;
    };
    for (const p of data.parts) {
      const [x, y, w, h] = p.t; sheet.width = w; sheet.height = h; pen.clearRect(0, 0, w, h); pen.drawImage(paint, x, y, w, h, 0, 0, w, h);
      p.tex = load(sheet, true);
    }
    if (light) { gl.activeTexture(gl.TEXTURE1); load(light, false); gl.activeTexture(gl.TEXTURE0); }
    gl.uniform1i(this.u('light'), 1); gl.uniform1f(this.u('scale'), data.q); gl.uniform2fv(this.u('lightSize'), data.light || [1, 1]);
    gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE);
    // The game lists the corners of a model clockwise and those of a level the other way.
    // Get this wrong and you see the inside of the far side instead of the outside of the near one.
    gl.frontFace(data.lids ? gl.CCW : gl.CW); gl.depthFunc(gl.LEQUAL);
    this.bones = new Float32Array(192 * 4); for (let i = 0; i < 64; i++) this.bones.set([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0], i * 12);
    this.shapes = false; this.view = { yaw: 0, pitch: 10, far: 100, at: [0, 0, 0] }; this.limits = { near: 1, far: 1e4, low: -5, high: 85 };
    this.hands(); new ResizeObserver(() => this.draw()).observe(c);
  }
  // Drag, arrow keys, and plus and minus. On a phone, dragging up or down still scrolls the page.
  hands() {
    const c = this.canvas, v = () => this.view, held = new Map();
    const turn = (dx, dy) => { v().yaw -= dx; v().pitch = clamp(v().pitch + dy, this.limits.low, this.limits.high); this.moved(); };
    this.zoom = f => { v().far = clamp(v().far * f, this.limits.near, this.limits.far); this.moved(); };
    c.addEventListener('pointerdown', e => { if (e.button) return; held.set(e.pointerId, [e.clientX, e.clientY]); c.setPointerCapture(e.pointerId); c.classList.add('held'); });
    c.addEventListener('pointermove', e => {
      const was = held.get(e.pointerId); if (!was) return;
      if (held.size === 2) { const [a, b] = [...held.values()], d0 = Math.hypot(a[0] - b[0], a[1] - b[1]); held.set(e.pointerId, [e.clientX, e.clientY]); const [p, q] = [...held.values()]; this.zoom(d0 / Math.max(20, Math.hypot(p[0] - q[0], p[1] - q[1]))); return; }
      turn((e.clientX - was[0]) * .4, (e.clientY - was[1]) * .3); held.set(e.pointerId, [e.clientX, e.clientY]);
    });
    for (const n of ['pointerup', 'pointercancel']) c.addEventListener(n, e => { held.delete(e.pointerId); if (!held.size) c.classList.remove('held'); });
    c.addEventListener('keydown', e => {
      const go = { ArrowLeft: () => turn(-12, 0), ArrowRight: () => turn(12, 0), ArrowUp: () => turn(0, 6), ArrowDown: () => turn(0, -6), '+': () => this.zoom(.85), '=': () => this.zoom(.85), '-': () => this.zoom(1.18) }[e.key];
      if (go) { e.preventDefault(); go(); }
    });
  }
  moved() { cancelAnimationFrame(this.flight); this.draw(); }
  // Glide to a saved camera
  fly(to) {
    cancelAnimationFrame(this.flight); const from = { ...this.view, at: [...this.view.at] }, t0 = performance.now();
    if (calm) { this.view = { ...to, at: [...to.at] }; return this.draw(); }
    const spin = ((to.yaw - from.yaw) % 360 + 540) % 360 - 180;
    const go = now => {
      const k = Math.min(1, (now - t0) / 700), e = k * k * (3 - 2 * k), mix = (a, b) => a + (b - a) * e;
      this.view = { yaw: from.yaw + spin * e, pitch: mix(from.pitch, to.pitch), far: from.far * (to.far / from.far) ** e, at: from.at.map((v, i) => mix(v, to.at[i])) };
      this.draw(); if (k < 1) this.flight = requestAnimationFrame(go);
    };
    this.flight = requestAnimationFrame(go);
  }
  aim() {
    const { yaw, pitch, far, at } = this.view, c = this.canvas, a = c.width / c.height, tall = this.fov || 34;
    const cy = Math.cos(yaw * rad), sy = Math.sin(yaw * rad), cp = Math.cos(pitch * rad), sp = Math.sin(pitch * rad);
    const back = [cy * cp, sy * cp, sp], right = [-sy, cy, 0], up = [-cy * sp, -sy * sp, cp];
    const wide = Math.max(1, (this.shape || 1) / a), eye = at.map((v, i) => v + back[i] * far * wide), f = 1 / Math.tan(tall * rad / 2), near = far * .04, end = far * 6 + (this.deep || 0);
    const dot = u => -(u[0] * eye[0] + u[1] * eye[1] + u[2] * eye[2]), z = (end + near) / (near - end), w = 2 * end * near / (near - end), X = dot(right), Y = dot(up), Z = dot(back);
    this.eye = eye; this.back = back; this.right = right;
    return this.cam = [right[0] * f / a, up[0] * f, back[0] * z, -back[0], right[1] * f / a, up[1] * f, back[1] * z, -back[1], right[2] * f / a, up[2] * f, back[2] * z, -back[2], X * f / a, Y * f, Z * z + w, -Z];
  }
  // Where a point of the scene lands on the canvas, from 0 to 1
  spot(p) { const m = this.cam, r = i => m[i] * p[0] + m[i + 4] * p[1] + m[i + 8] * p[2] + m[i + 12], w = r(3); return w > 0 ? [.5 + r(0) / w / 2, .5 - r(1) / w / 2] : null; }
  draw() {
    const { gl, canvas: c, data } = this, u = this.u, sharp = Math.min(2, devicePixelRatio || 1), w = Math.round(c.clientWidth * sharp), h = Math.round(c.clientHeight * sharp);
    if (!w || !h) return;
    if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
    gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniformMatrix4fv(u('camera'), false, this.aim()); gl.uniform4fv(u('bones'), this.bones); gl.uniform3fv(u('eye'), this.eye);
    const k = this.right.map((v, i) => this.back[i] * .55 - v * .55 + (i === 2 ? .75 : 0)), l = Math.hypot(...k); gl.uniform3fv(u('key'), data.lids ? [-.48, .36, .8] : k.map(v => v / l));
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.tri); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1, 1);
    gl.uniform1i(u('look'), this.shapes ? 2 : data.lids ? 1 : 0); gl.uniform3fv(u('plain'), this.plain);
    for (const p of data.parts) { gl.bindTexture(gl.TEXTURE_2D, p.tex); gl.uniform2f(u('tile'), p.t[2], p.t[3]); gl.uniform1i(u('cut'), p.a); gl.drawElements(gl.TRIANGLES, p.n, gl.UNSIGNED_SHORT, p.i * 2); }
    if (this.shapes) { gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.edges); gl.uniform1i(u('look'), 3); gl.uniform3fv(u('plain'), this.line); gl.drawElements(gl.LINES, this.edgeCount, gl.UNSIGNED_SHORT, 0); }
    this.after?.();
  }
}

const press = (group, on) => group.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b === on));
const choose = (box, name, then) => { const g = box.querySelector(`[data-pick="${name}"]`); g.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { press(g, b); then(b.value); } }); };
const common = (box, stage) => {
  choose(box, 'look', v => { stage.shapes = v === 'shapes'; stage.draw(); });
  box.querySelector('[data-zoom="in"]').addEventListener('click', () => stage.zoom(.8));
  box.querySelector('[data-zoom="out"]').addEventListener('click', () => stage.zoom(1.25));
};

// ---- The trooper ----
async function gunman(box) {
  const d = window.STUDY.gunman, s = new Stage(box, d, await picture(box.dataset.paint));
  s.plain = [.70, .69, .66]; s.line = [.16, .15, .15]; s.shape = .8; s.fov = 26;
  s.limits = { near: 60, far: 330, low: -12, high: 80 }; s.view = { yaw: -32, pitch: 6, far: 184, at: [0, 0, 36.5] };
  for (const c of Object.values(d.clips)) c.n = new Int16Array(bytes(c.m).buffer);
  let clip = d.clips.Stand, t = 0, last = 0, run = 0;
  const pose = () => {
    const at = t % clip.frames, f = Math.floor(at), g = (f + 1) % clip.frames, k = at - f, size = d.bones * 12;
    for (let i = 0; i < size; i++) s.bones[i] = (clip.n[f * size + i] * (1 - k) + clip.n[g * size + i] * k) / (i % 4 === 3 ? 256 : 16384);
  };
  const step = now => { t += Math.min(.1, (now - last) / 1000) * clip.fps; last = now; if (clip === d.clips.Salute && t >= clip.frames - 1) { t = clip.frames - 1.001; stop(); } pose(); s.draw(); if (run) run = requestAnimationFrame(step); };
  const stop = () => { cancelAnimationFrame(run); run = 0; };
  choose(box, 'move', v => { stop(); clip = d.clips[v]; t = 0; pose(); s.draw(); if (v !== 'Stand') { last = performance.now(); run = requestAnimationFrame(step); } });
  new IntersectionObserver(([e]) => { if (!e.isIntersecting && run) { stop(); press(box.querySelector('[data-pick="move"]'), box.querySelector('[value="Stand"]')); clip = d.clips.Stand; t = 0; pose(); } }).observe(box);
  common(box, s); pose(); s.draw(); return s;
}

// ---- Outpost One ----
async function outpost(box) {
  const d = window.STUDY.map, [paint, light] = await Promise.all([picture(box.dataset.paint), picture(box.dataset.light)]), s = new Stage(box, d, paint, light);
  s.plain = [.80, .71, .60]; s.line = [.36, .27, .20]; s.shape = 1.2; s.fov = 34;
  s.limits = { near: 500, far: 6000, low: 4, high: 89 };
  const places = window.PLACES; s.view = { ...places.all, at: [...places.all.at] };
  const row = box.querySelector('.clock'), slide = row.querySelector('input'), said = row.querySelector('output'), play = row.querySelector('button'), pins = [...box.querySelectorAll('.pin')];
  let ambush = false, run = 0;
  const time = v => {
    slide.value = v; const t = +slide.value; said.textContent = t.toFixed(2) + ' s';
    d.lids.forEach((l, i) => { // each lid turns around its own hinge
      const a = clamp((t - l.signal) * l.speed, 0, l.turn) * rad * (l.flags & 2 ? -1 : 1), c = Math.cos(a), n = Math.sin(a), [x, y, z] = l.at;
      s.bones.set([1, 0, 0, x, 0, c, -n, y, 0, n, c, z], (i + 1) * 12); pins[i].classList.toggle('up', t >= l.man);
    });
  };
  s.after = () => pins.forEach((p, i) => { const at = ambush && s.spot([d.lids[i].manAt[0], d.lids[i].manAt[1], d.lids[i].manAt[2] + 190]); p.hidden = !at; if (at) { p.style.left = at[0] * 100 + '%'; p.style.top = at[1] * 100 + '%'; } });
  const stop = () => { cancelAnimationFrame(run); run = 0; play.textContent = 'Play at quarter speed'; };
  play.addEventListener('click', () => {
    if (run) return stop();
    let from = +slide.value >= +slide.max ? 0 : +slide.value, t0 = performance.now(); play.textContent = 'Pause';
    const go = now => { const t = from + (now - t0) / 4000; time(Math.min(t, +slide.max)); s.draw(); if (t < +slide.max) run = requestAnimationFrame(go); else stop(); };
    run = requestAnimationFrame(go);
  });
  slide.addEventListener('input', () => { stop(); time(+slide.value); s.draw(); });
  choose(box, 'place', v => { ambush = v === 'ambush'; row.hidden = !ambush; stop(); if (!ambush) time(0); s.fly(places[v]); });
  common(box, s); time(0); s.draw(); return s;
}

// Saved cameras: which way, how high, how far and what they look at
window.PLACES = {
  all: { yaw: 45, pitch: 34, far: 3150, at: [-2420, -1130, 190] },
  ambush: { yaw: 52, pitch: 47, far: 1560, at: [-2700, -1170, 170] }
};

// ---- Before and after: one divider, six scenes ----
document.querySelectorAll('.compare').forEach(box => {
  const wipe = box.querySelector('.wipe'), [after, before] = wipe.querySelectorAll('img'), slide = wipe.querySelector('input'), title = box.querySelector('h3'), scenes = box.querySelector('.scenes');
  const set = v => {
    slide.value = v; const n = +slide.value; wipe.style.setProperty('--x', n + '%');
    wipe.classList.toggle('most', n > 80); wipe.classList.toggle('least', n < 20);
    slide.setAttribute('aria-valuetext', `${n}% original, ${100 - n}% concept art`);
  };
  const to = e => { const r = wipe.getBoundingClientRect(); set((e.clientX - r.left) / r.width * 100); };
  slide.addEventListener('input', () => set(slide.value));
  wipe.addEventListener('pointerdown', to);
  wipe.addEventListener('pointermove', e => { if (e.buttons) to(e); });
  let asked = 0;
  scenes.addEventListener('click', async e => {
    const b = e.target.closest('button'); if (!b) return;
    const name = b.value === 'robot' ? 'shot' : b.value, turn = ++asked, files = ['concept', 'original'].map(t => `img/${name}_${t}.webp`);
    press(scenes, b);
    await Promise.all(files.map(picture)).catch(() => {}); // swap both at once, so two scenes never mix
    if (turn !== asked) return;
    after.src = files[0]; before.src = files[1]; title.textContent = b.dataset.title;
    after.alt = `${b.dataset.title}: the concept art`; before.alt = `${b.dataset.title}: a screenshot of the original game`; set(50);
  });
  set(50);
});

// Nothing is loaded until a viewer is nearly on screen. Without WebGL, its still picture stays.
const start = { gunman, outpost };
const near = new IntersectionObserver(all => all.forEach(e => {
  if (!e.isIntersecting) return;
  near.unobserve(e.target);
  start[e.target.dataset.viewer](e.target).then(s => { e.target.classList.add('ready'); (window.stages ??= {})[e.target.dataset.viewer] = s; s.draw(); }).catch(() => e.target.classList.add('still'));
}), { rootMargin: '600px' });
document.querySelectorAll('[data-viewer]').forEach(v => near.observe(v));
})();
