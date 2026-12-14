/* Assiduous board v1: renders storyboard.js.
   Left: the reference move. Right: our animation of the shot. Below: our four key frames. */
(() => {
const B = window.BOARD;
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad = n => String(n).padStart(2, '0');
const SHOTS = B.shots;

SHOTS.forEach((s, i) => {
  s.dur = Math.max(s.hold || 0, (s.moves || []).reduce((x, m) => Math.max(x, m[1]), 0), 1);
  s.n = pad(i + 1);
});
const sec = x => (Math.round(x * 10) / 10) + ' s';
const actDur = ai => SHOTS.filter(s => s.a === ai).reduce((x, s) => x + s.dur, 0);
let acc = 0; SHOTS.forEach(s => { s.t0 = acc; acc += s.dur; });
const clock = x => { const m = Math.floor(x / 60), r = x - m * 60; return m + ':' + (r < 10 ? '0' : '') + r.toFixed(1); };

/* hero */
document.title = B.client + ': ' + B.title + ', Holly Films';
$('ldtitle').textContent = B.title;
$('title').textContent = B.title;
$('lede').textContent = B.lede;
$('about').textContent = B.about;
$('meta').textContent = 'Storyboard, ' + B.date;
$('music').innerHTML = '<h3>Music and voiceover</h3>' + `<p class="mnote">${esc(B.music.note)}</p>`;

/* boards */
const refClip = s => `<figure><div class="fwrap"><video class="fimg" src="${esc(s.rv)}" muted loop playsinline preload="none" aria-label="Reference move for shot ${s.n}: ${esc(s.ref.win)}"></video><span class="rtag">Reference</span></div><figcaption><b>Ref</b>${esc(s.ref.win)}, ${esc(s.ref.name)}</figcaption></figure>`;
const ours = s => `<figure><div class="fwrap"><video class="fimg" src="${esc(s.mv)}" poster="${esc(s.ma)}" muted loop playsinline preload="none" aria-label="Our animation of shot ${s.n}: ${esc(s.fa)}, then ${esc(s.fb)}"></video><span class="rtag ours">Ours</span></div><figcaption><b>${s.n}</b>${esc(s.fb)}</figcaption></figure>`;
const keys = s => `<div class="more">${s.more.map((m, j) => `<figure><img src="${esc(m)}" alt="Shot ${s.n}, frame ${'ABCD'[j]}" loading="lazy" width="1600" height="900"><figcaption><b>${s.n}${'ABCD'[j]}</b>${clock(s.t0 + s.keys[j])}</figcaption></figure>`).join('')}</div>`;
const line = l => `<p class="line">${l[0] ? `<b>${esc(l[0])}</b>` : ''}${esc(l[1])}</p>`;
const tsec = x => String(Math.round(x * 100) / 100);
const isHold = m => /^Holds\b/.test(m[2]);
const timeline = s => `<div class="tl" aria-hidden="true">${(s.moves || []).map(m => `<i class="${isHold(m) ? 'hold' : ''}" style="left:${(m[0] / s.dur * 100).toFixed(2)}%;width:${((m[1] - m[0]) / s.dur * 100).toFixed(2)}%"></i>`).join('')}</div>`;
const source = s => s.src ? `<figure class="feel">
      <div class="lbl"><span>From Assiduous</span></div>
      <div class="srcs n${s.src.length}">${s.src.map(x => `<figure><img src="${esc(x.img)}" alt="${esc(x.cap)}" loading="lazy"><figcaption>${esc(x.cap)}</figcaption></figure>`).join('')}</div>
    </figure>` : '';
const board = s => `<article class="shot" id="shot-${s.n}">
  <header class="shead">
    <span class="num">${s.n}</span>
    <div class="lines">${s.lines.map(line).join('')}</div>
  </header>
  <div class="frames">${refClip(s)}${ours(s)}</div>
  ${keys(s)}
  <div class="sfoot${s.src ? '' : ' solo'}">
    <div class="how">
      <div class="lbl"><span>How it moves</span><span class="mono">${clock(s.t0)}, ${sec(s.dur)}</span></div>
      ${timeline(s)}
      <ol class="moves">${s.moves.map(m => `<li class="${isHold(m) ? 'hold' : ''}"><span class="t">${tsec(m[0])} to ${tsec(m[1])} s</span><span>${esc(m[2])}</span></li>`).join('')}</ol>
    </div>
    ${source(s)}
  </div>
</article>`;
$('acts').innerHTML = B.acts.map((a, ai) => `<section class="act" id="act-${ai + 1}">
    <header class="ahead">
      <div class="ahl"><span class="ak">${esc(a.k)}<span class="adur">${sec(actDur(ai))}</span></span><h2>${esc(a.h)}</h2></div>
      <div class="ahr"><p>${esc(a.p)}</p></div>
    </header>
    ${SHOTS.filter(s => s.a === ai).map(board).join('')}
  </section>`).join('');

/* the index: shots grouped by beat */
$('chips').innerHTML = B.acts.map((a, ai) => `<span class="grp" data-a="${ai}">${SHOTS.filter(s => s.a === ai).map(s => `<a href="#shot-${s.n}" data-a="${ai}">${s.n}</a>`).join('')}</span>`).join('');
const now = $('now'), grps = [...document.querySelectorAll('#chips .grp')], chips = [...document.querySelectorAll('#chips a')];
let curA = -1;
const setAct = ai => {
  if (ai === curA) return; curA = ai;
  const a = B.acts[ai];
  now.href = '#act-' + (ai + 1);
  now.innerHTML = `<span class="ak">${esc(a.k)}</span><b>${esc(a.h)}</b>`;
  grps.forEach((g, k) => g.classList.toggle('cur', k === ai));
};
setAct(0);

/* load the first shots before revealing the page, then warm the rest */
{
  const first = [SHOTS[0].rv, SHOTS[0].mv, SHOTS[0].ma, ...SHOTS[0].more, SHOTS[1].rv, SHOTS[1].mv], total = first.length;
  let done = 0;
  const tick = () => { done++; const p = Math.round(done / total * 100); $('ldbar').style.width = p + '%'; $('ldpct').textContent = p + '%'; $('ldtxt').textContent = 'Shots ' + Math.min(done, total) + ' of ' + total; };
  const grab = async u => { try { const r = await fetch(u); await r.blob(); } catch (e) {} tick(); };
  let shown = false;
  const finish = () => { if (shown) return; shown = true; document.body.classList.add('ready'); $('loader').classList.add('done'); };
  Promise.all(first.map(grab)).then(finish);
  setTimeout(finish, 12000);
}

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const vids = [...document.querySelectorAll('.frames video')];
if (reduce) vids.forEach(v => { v.controls = true; v.preload = 'metadata'; });
else if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (e.isIntersecting) { v.preload = 'auto'; v.play().catch(() => {}); } else v.pause(); }), { threshold: .25 });
  vids.forEach(v => io.observe(v));
} else vids.forEach(v => { v.autoplay = true; v.preload = 'auto'; });

/* the index follows the shot in view */
if ('IntersectionObserver' in window) {
  const obs = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const id = e.target.id, s = SHOTS.find(x => 'shot-' + x.n === id);
    chips.forEach(c => c.classList.toggle('cur', c.getAttribute('href') === '#' + id));
    if (s) setAct(s.a);
  }), { rootMargin: '-40% 0px -55% 0px' });
  document.querySelectorAll('.shot').forEach(el => obs.observe(el));
}
})();
