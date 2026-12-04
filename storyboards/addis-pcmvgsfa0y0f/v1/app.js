/* Addis board: renders storyboard.js, plays the music tracks, plays board clips in view. */
(() => {
const B = window.BOARD;
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad = n => String(n).padStart(2, '0');
const FIT = { match: 'Same content', close: 'Close', motion: 'Motion only' };
const DAYS = ['M', 'T', 'W', 'T'];
const SLOT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 15l5-4 4 3 3-2 6 4"/></svg>';
const SHOTS = B.shots;

SHOTS.forEach((s, i) => {
  s.n = pad(i + 1);
  s.src = 'assets/' + s.n + '.mp4';
  s.poster = 'assets/' + s.n + '.jpg';
});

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
const web = s => s.web && s.web.length ? `<ul class="web"><li class="lbl"><span>From outside</span></li>${s.web.map(w => `<li><a href="${esc(w.url)}" target="_blank" rel="noopener noreferrer">${esc(w.t)}</a><span>${esc(w.by)}</span><p>${esc(w.note)}</p></li>`).join('')}</ul>` : '';
const line = l => `<p class="line">${l[0] ? `<b>${esc(l[0])}</b>` : ''}${esc(l[1])}</p>`;
const board = s => `<article class="shot" id="shot-${s.n}">
  <header class="shead">
    <span class="num">${s.n}</span>
    <div class="lines">${s.lines.map(line).join('')}</div>
  </header>
  <div class="frames">${['A', 'B'].map(k => `<figure><div class="slot" role="img" aria-label="Frame ${s.n}${k}, to come"><div>${SLOT}<span>Frame ${s.n}${k} · to come</span></div></div><figcaption><b>${s.n}${k}</b>${esc(k === 'A' ? s.fa : s.fb)}</figcaption></figure>`).join('')}</div>
  <div class="sfoot">
    <div class="how">
      <div class="lbl"><span>How it moves</span></div>
      <p class="mv">${esc(s.mv)}</p>
      ${web(s)}
    </div>
    <figure class="ref">
      <div class="lbl"><span>Reference</span><span class="st ${s.ref.fit}"><i></i>${FIT[s.ref.fit]}</span></div>
      <div class="clip"><video src="${s.src}" poster="${s.poster}" muted loop playsinline preload="none" aria-label="${esc(s.ref.what)}"></video><span class="tag">${esc(s.ref.name)}</span></div>
      <figcaption>${esc(s.ref.what)}<span class="src">${esc(s.ref.name)} · ${esc(s.ref.scene)} · ${esc(s.ref.win)}</span></figcaption>
    </figure>
  </div>
</article>`;
$('acts').innerHTML = B.acts.map((a, ai) => {
  const days = a.day < 0 ? '' : `<div class="days" aria-hidden="true">${DAYS.map((d, j) => `<i class="${j === a.day ? 'on' : j < a.day ? '' : 'gap'}">${d}</i>`).join('')}</div>`;
  const gap = ai === 1 ? '<div class="gapday">Wednesday. No reply. The film skips it.</div>' : '';
  return `<section class="act" id="act-${ai + 1}">
    <header class="ahead">
      <div class="ahl"><span class="ak">${esc(a.k)}</span><h2>${esc(a.h)}</h2></div>
      <div class="ahr"><p>${esc(a.p)}</p>${days}</div>
    </header>
    ${SHOTS.filter(s => s.a === ai).map(board).join('')}
  </section>${gap}`;
}).join('');
const used = [...new Set(SHOTS.map(s => s.ref.f))];
$('cred').textContent = 'Reference clips, for review only: ' + used.map(f => B.films[f]).join('; ') + '. Outside links open the original films and apps.';

/* the index: shots grouped by part */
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

/* load every clip before revealing the page */
{
  const list = [...new Set(SHOTS.flatMap(s => [s.src, s.poster]))], total = list.length;
  let done = 0, i = 0;
  const tick = () => { done++; const p = Math.round(done / total * 100); $('ldbar').style.width = p + '%'; $('ldpct').textContent = p + '%'; $('ldtxt').textContent = 'Clips ' + done + ' of ' + total; };
  const finish = () => { document.body.classList.add('ready'); $('loader').classList.add('done'); };
  const worker = async () => { while (i < list.length) { const u = list[i++]; try { const r = await fetch(u); await r.blob(); } catch (e) {} tick(); } };
  Promise.all(Array.from({ length: 6 }, worker)).then(finish);
  setTimeout(finish, 15000);
}

/* board clips play while on screen */
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clips = [...document.querySelectorAll('.clip video')];
if (reduce) clips.forEach(v => { v.controls = true; });
else if ('IntersectionObserver' in window) {
  const obs = new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (e.isIntersecting) { v.preload = 'auto'; v.play().catch(() => {}); } else v.pause(); }), { threshold: .3 });
  clips.forEach(v => obs.observe(v));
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
