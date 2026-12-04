/* Addis board v2: renders storyboard.js, plays the music tracks, plays board scenes in view. */
(() => {
const B = window.BOARD;
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad = n => String(n).padStart(2, '0');
const DAYS = ['M', 'T', 'W', 'T'];
const SLOT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 15l5-4 4 3 3-2 6 4"/></svg>';
const SHOTS = B.shots;

/* each shot runs for its voiceover, read at its beat's pace, plus the script's pauses */
SHOTS.forEach((s, i) => {
  const said = s.lines.filter(Array.isArray).map(l => l[1]).join(' ');
  const words = said.split(/\s+/).filter(Boolean).length;
  const wpm = s.wpm || B.acts[s.a].wpm || 150;
  const pauses = s.lines.reduce((x, l) => x + (l.pause || 0), 0) + (said.match(/…/g) || []).length * 0.4;
  s.dur = Math.max(words ? words / wpm * 60 + 0.25 : 0, s.hold || 0) + pauses;
  s.dur = Math.max(s.dur, (s.moves || []).reduce((x, m) => Math.max(x, m[1]), 0), 1);
  s.n = pad(i + 1);
  s.lottie = (B.lotties || {})[s.n];
});
const sec = x => x.toFixed(1) + 's';
const actDur = ai => SHOTS.filter(s => s.a === ai).reduce((x, s) => x + s.dur, 0);
const mood = a => a.k.split(' · ').slice(1).join(' · ');

/* hero */
document.title = B.client + ' · ' + B.title + ' · Holly Films';
$('ldtitle').textContent = B.title;
$('title').textContent = B.title;
$('lede').textContent = B.lede;
$('meta').textContent = 'Script and reference board · ' + B.version + ' · ' + B.date;

/* music: one track plays at a time */
const TR = B.music.tracks || [];
const auds = TR.map(m => { const x = new Audio(m.file); x.preload = 'none'; return x; });
const MP = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L7.5 3.64A1 1 0 0 0 6 4.5z"/></svg>';
const MS = '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4.5" width="4" height="15" rx="1"/><rect x="14" y="4.5" width="4" height="15" rx="1"/></svg>';
$('music').innerHTML = '<h3>Music</h3>' + TR.map((m, i) => `<div class="mtrack"><button class="mplay" type="button" data-i="${i}"></button><span class="mname">${esc(m.name)}</span><span class="mono">${esc(m.by)} · ${m.bpm} BPM</span></div>`).join('') + `<p class="mnote">${esc(B.music.note)}</p>`;
const mrows = [...document.querySelectorAll('.mtrack')], mbtns = mrows.map(r => r.querySelector('.mplay'));
const msync = () => auds.forEach((x, i) => { const on = !x.paused; mbtns[i].innerHTML = on ? MS : MP; mbtns[i].classList.toggle('on', on); mrows[i].classList.toggle('sel', on); mbtns[i].setAttribute('aria-label', (on ? 'Pause ' : 'Play ') + TR[i].name); });
auds.forEach(x => ['play', 'pause', 'ended'].forEach(ev => x.addEventListener(ev, msync)));
mbtns.forEach((b, i) => b.onclick = () => { const x = auds[i]; if (!x.paused) { x.pause(); return; } auds.forEach(o => o !== x && o.pause()); x.play().catch(() => {}); });
msync();

/* boards */
const frame = (s, k) => {
  const cap = k === 'A' ? s.fa : s.fb, m = k === 'A' ? s.ma : s.mb;
  const pic = !m ? `<div class="slot" role="img" aria-label="Frame ${s.n}${k}, to come"><div>${SLOT}<span>Frame ${s.n}${k} · to come</span></div></div>`
    : /\.(mp4|webm|mov|m4v)$/i.test(m) ? `<video class="fimg" src="${esc(m)}" muted loop playsinline autoplay aria-label="Frame ${s.n}${k}: ${esc(cap)}"></video>`
    : `<img class="fimg" src="${esc(m)}" alt="Frame ${s.n}${k}: ${esc(cap)}" loading="lazy" width="1600" height="900">`;
  return `<figure>${pic}<figcaption><b>${s.n}${k}</b>${esc(cap)}</figcaption></figure>`;
};
const line = l => Array.isArray(l)
  ? `<p class="line">${l[0] ? `<b>${esc(l[0])}</b>` : ''}${esc(l[1])}</p>`
  : `<p class="line pause">${esc(l.k || 'Pause')} · ${l.pause}s${l.t ? ' · ' + esc(l.t) : ''}</p>`;
const tsec = x => x.toFixed(2).replace(/0$/, '');
const isHold = m => /^Holds\b/.test(m[2]);
const timeline = s => `<div class="tl" aria-hidden="true">${(s.moves || []).map(m => `<i class="${isHold(m) ? 'hold' : ''}" style="left:${(m[0] / s.dur * 100).toFixed(2)}%;width:${((m[1] - m[0]) / s.dur * 100).toFixed(2)}%"></i>`).join('')}</div>`;
const board = s => `<article class="shot" id="shot-${s.n}">
  <header class="shead">
    <span class="num">${s.n}</span>
    <div class="lines">${s.lines.map(line).join('')}</div>
  </header>
  <div class="frames">${['A', 'B'].map(k => frame(s, k)).join('')}</div>
  <div class="sfoot">
    <div class="how">
      <div class="lbl"><span>How it moves</span><span class="mono">${sec(s.dur)}</span></div>
      ${timeline(s)}
      <ol class="moves">${(s.moves || []).map(m => `<li class="${isHold(m) ? 'hold' : ''}"><span class="t">${tsec(m[0])}–${tsec(m[1])}s</span><span>${esc(m[2])}</span></li>`).join('')}</ol>
    </div>
    <figure class="feel">
      <div class="lbl"><span>The feeling</span></div>
      <div class="lbox"><div class="lanim" data-src="${esc(s.lottie.file)}" role="img" aria-label="${esc(s.lottie.feel)}"></div></div>
      <figcaption>${esc(s.lottie.feel)}</figcaption>
    </figure>
  </div>
</article>`;
$('acts').innerHTML = B.acts.map((a, ai) => {
  const days = a.day < 0 ? '' : `<div class="days" aria-hidden="true">${DAYS.map((d, j) => `<i class="${j === a.day ? 'on' : j < a.day ? '' : 'gap'}">${d}</i>`).join('')}</div>`;
  const gap = a.gap ? `<div class="gapday">${esc(a.gap)}</div>` : '';
  return `<section class="act" id="act-${ai + 1}">
    <header class="ahead">
      <div class="ahl"><span class="ak">${esc(a.k)} · ${sec(actDur(ai))}</span><h2>${esc(a.h)}</h2></div>
      <div class="ahr"><p>${esc(a.p)}</p>${days}</div>
    </header>
    ${SHOTS.filter(s => s.a === ai).map(board).join('')}
  </section>${gap}`;
}).join('');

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

/* load every scene before revealing the page */
{
  const list = SHOTS.map(s => s.lottie.file), total = list.length;
  let done = 0, i = 0;
  const tick = () => { done++; const p = Math.round(done / total * 100); $('ldbar').style.width = p + '%'; $('ldpct').textContent = p + '%'; $('ldtxt').textContent = 'Scenes ' + done + ' of ' + total; };
  const finish = () => { document.body.classList.add('ready'); $('loader').classList.add('done'); };
  const worker = async () => { while (i < list.length) { const u = list[i++]; try { const r = await fetch(u); await r.blob(); } catch (e) {} tick(); } };
  Promise.all(Array.from({ length: 6 }, worker)).then(finish);
  setTimeout(finish, 15000);
}

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* board scenes load and play while on screen */
const lots = [...document.querySelectorAll('.lanim')];
if (window.lottie && lots.length) {
  const anims = new Map();
  const start = el => { let a = anims.get(el); if (!a) { a = lottie.loadAnimation({ container: el, renderer: 'svg', loop: true, autoplay: !reduce, path: el.dataset.src }); anims.set(el, a); } else if (!reduce) a.play(); };
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) start(e.target); else { const a = anims.get(e.target); if (a) a.pause(); } }), { threshold: .2 });
    lots.forEach(el => obs.observe(el));
  } else lots.forEach(start);
}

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
