/* Smooth synthwave background: the same scene as the pixel version (striped sun, neon mountains,
   perspective grid, color shifts while scrolling) but drawn at full resolution with gradients and glow. */
(() => {
const cv = document.getElementById('bg'), g = cv.getContext('2d');
const RM = matchMedia('(prefers-reduced-motion:reduce)').matches;
let W, H, dpr = 1, stars = [], p = 0, mx = 0, my = 0, tx = 0, ty = 0, last = 0;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v)),
  hex = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)),
  mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t),
  rgba = (c, a) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`,
  rng = s => () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;

/* a = sun top, b = sun bottom / glow, gr = grid, sky = sky near horizon, rim = mountain outline */
const PALS = [
  { a: '#ffd23f', b: '#ff2e93', gr: '#ff2e93', sky: '#2a0a4a', rim: '#2ee6ff' },
  { a: '#7be0ff', b: '#8a5cff', gr: '#2ee6ff', sky: '#0a1a5a', rim: '#ff3cac' },
  { a: '#eaff6a', b: '#00ff88', gr: '#00ff88', sky: '#06301f', rim: '#ffd400' }
].map(o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, hex(v)])));
const pal = () => {
  const f = clamp(p, 0, 1) * 2, i = Math.min(1, f | 0), t = f - i, o = {};
  for (const k in PALS[0]) o[k] = mix(PALS[i][k], PALS[i + 1][k], t);
  return o;
};
const sun = document.createElement('canvas'), sg = sun.getContext('2d');

function draw(t) {
  const c = pal(), hz = H * .62 + my * 10;
  g.setTransform(dpr, 0, 0, dpr, 0, 0); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
  /* sky */
  let q = g.createLinearGradient(0, 0, 0, hz);
  q.addColorStop(0, '#000'); q.addColorStop(.55, rgba(mix([0, 0, 0], c.sky, .35), 1)); q.addColorStop(1, rgba(c.sky, 1));
  g.fillStyle = q; g.fillRect(0, 0, W, hz + 1);
  /* stars */
  g.fillStyle = '#fff';
  for (const s of stars) { g.globalAlpha = s.a * (.5 + .5 * Math.sin(t / 700 * s.f + s.p)); g.beginPath(); g.arc(s.x * W, s.y * hz * .75, s.r, 0, 6.283); g.fill(); }
  g.globalAlpha = 1;
  /* sun: halo, gradient body and slits that slide down */
  const R = Math.min(H * .27, W * .3), cx = W / 2 + mx * 14, cy = hz - R * .3;
  q = g.createRadialGradient(cx, cy, R * .6, cx, cy, R * 2.1);
  q.addColorStop(0, rgba(c.b, .38)); q.addColorStop(1, rgba(c.b, 0));
  g.fillStyle = q; g.fillRect(cx - R * 2.2, cy - R * 2.2, R * 4.4, R * 4.4);
  const D = Math.ceil(R * 2 * dpr);
  if (sun.width !== D) { sun.width = D; sun.height = D; }
  sg.globalCompositeOperation = 'source-over'; sg.clearRect(0, 0, D, D);
  const sgr = sg.createLinearGradient(0, 0, 0, D);
  sgr.addColorStop(0, rgba(c.a, 1)); sgr.addColorStop(1, rgba(c.b, 1));
  sg.fillStyle = sgr; sg.beginPath(); sg.arc(D / 2, D / 2, D / 2, 0, 6.283); sg.fill();
  sg.globalCompositeOperation = 'destination-out';
  const gap = D * .075, off = (t * .012 * dpr) % gap;
  for (let y = D * .45 + off - gap; y < D; y += gap) { const f = (y - D * .45) / (D * .55); sg.fillRect(0, y, D, Math.max(0, gap * (.12 + f * .7))); }
  g.drawImage(sun, 0, 0, D, D, cx - R, cy - R, R * 2, R * 2);
  /* haze above the horizon */
  q = g.createLinearGradient(0, hz - H * .14, 0, hz);
  q.addColorStop(0, rgba(c.b, 0)); q.addColorStop(1, rgba(c.b, .28));
  g.fillStyle = q; g.fillRect(0, hz - H * .14, W, H * .14);
  /* neon mountains */
  const rd = (x, A, fq, ph, m) => hz - A * (1 - Math.abs(Math.sin((x + mx * m) / fq + ph))) - 5 * Math.sin(x / 17 + ph);
  const mt = (A, fq, ph, m, top, bot, al) => {
    const f = g.createLinearGradient(0, hz - A, 0, hz); f.addColorStop(0, top); f.addColorStop(1, bot);
    g.beginPath(); g.moveTo(-4, hz + 2);
    for (let x = -4; x <= W + 4; x += 3) g.lineTo(x, rd(x, A, fq, ph, m));
    g.lineTo(W + 4, hz + 2); g.closePath(); g.fillStyle = f; g.fill();
    g.save(); g.shadowColor = rgba(c.rim, 1); g.shadowBlur = 14; g.strokeStyle = rgba(c.rim, al); g.lineWidth = 1.6; g.lineJoin = 'round';
    g.beginPath();
    for (let x = -4; x <= W + 4; x += 3) { const y = rd(x, A, fq, ph, m); x < 0 ? g.moveTo(x, y) : g.lineTo(x, y); }
    g.stroke(); g.restore();
  };
  mt(H * .15, 120, .5, 8, '#12062a', rgba(mix([18, 6, 42], c.b, .3), 1), .55);
  mt(H * .1, 76, 2, 20, '#08020f', rgba(mix([8, 2, 15], c.b, .12), 1), .9);
  /* ground */
  q = g.createLinearGradient(0, hz, 0, H);
  q.addColorStop(0, rgba(mix([3, 1, 10], c.b, .3), 1)); q.addColorStop(.18, '#03010a'); q.addColorStop(1, '#010005');
  g.fillStyle = q; g.fillRect(0, hz, W, H - hz);
  /* glowing grid */
  g.globalCompositeOperation = 'lighter';
  const vx = W / 2 + mx * W * .12, Hh = H - hz, o2 = (t * .00022 + p * 30) % 1, S = W * .075;
  for (let i = 0; i < 18; i++) {
    const u = (i + o2) / 18, y = hz + Hh * u * u;
    g.beginPath(); g.moveTo(0, y); g.lineTo(W, y);
    g.strokeStyle = rgba(c.gr, .1 + .75 * u); g.lineWidth = .7 + 2.2 * u; g.stroke();
    g.strokeStyle = rgba(c.gr, .02 + .05 * u); g.lineWidth = 6 + 8 * u; g.stroke();
  }
  const vg = g.createLinearGradient(0, hz, 0, H);
  vg.addColorStop(0, rgba(c.gr, 0)); vg.addColorStop(.35, rgba(c.gr, .45)); vg.addColorStop(1, rgba(c.gr, .95));
  g.strokeStyle = vg;
  for (let k = -24; k <= 24; k++) {
    g.beginPath(); g.moveTo(vx, hz); g.lineTo(vx + k * S, H);
    g.globalAlpha = 1; g.lineWidth = 1.4; g.stroke();
    g.globalAlpha = .16; g.lineWidth = 8; g.stroke();
  }
  g.globalAlpha = 1;
  q = g.createLinearGradient(0, 0, W, 0);
  q.addColorStop(0, rgba(c.gr, 0)); q.addColorStop(.5, rgba(c.gr, 1)); q.addColorStop(1, rgba(c.gr, 0));
  g.strokeStyle = q; g.beginPath(); g.moveTo(0, hz); g.lineTo(W, hz);
  g.globalAlpha = .25; g.lineWidth = 14; g.stroke(); g.globalAlpha = 1; g.lineWidth = 2; g.stroke();
  g.globalCompositeOperation = 'source-over';
}

const scr = () => { p = clamp(scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight), 0, 1); if (RM) draw(0); };
function init() {
  dpr = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight;
  cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
  const r = rng(11);
  stars = Array.from({ length: Math.round(W * H / 9000) }, () => ({ x: r(), y: r(), a: .3 + r() * .7, f: .5 + r() * 2, p: r() * 6, r: .4 + r() * 1.1 }));
  scr(); if (RM) draw(0);
}
addEventListener('scroll', scr, { passive: true });
addEventListener('pointermove', e => { tx = e.clientX / innerWidth * 2 - 1; ty = e.clientY / innerHeight * 2 - 1; });
let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(init, 150); });
init();
if (!RM) requestAnimationFrame(function L(t) {
  if (t - last >= 24) { last = t; mx += (tx - mx) * .15; my += (ty - my) * .15; draw(t); }
  requestAnimationFrame(L);
});
})();
