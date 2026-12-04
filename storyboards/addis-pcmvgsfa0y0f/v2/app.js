/* Addis board v2: renders storyboard.js, plays the scene cut with the music, plays board scenes in view. */
(() => {
const B = window.BOARD;
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad = n => String(n).padStart(2, '0');
const fmt = t => { t = Math.max(0, Math.round(t)); return Math.floor(t / 60) + ':' + pad(t % 60); };
const DAYS = ['M', 'T', 'W', 'T'];
const SLOT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 15l5-4 4 3 3-2 6 4"/></svg>';
const SHOTS = B.shots;

/* scene cut: each shot runs for its voiceover, read at its beat's pace, plus the script's pauses */
SHOTS.forEach(s => {
  const said = s.lines.filter(Array.isArray).map(l => l[1]).join(' ');
  const words = said.split(/\s+/).filter(Boolean).length;
  const wpm = s.wpm || B.acts[s.a].wpm || 150;
  const pauses = s.lines.reduce((x, l) => x + (l.pause || 0), 0) + (said.match(/…/g) || []).length * 0.4;
  s.dur = Math.max(words ? words / wpm * 60 + 0.25 : 0, s.hold || 0) + pauses;
  s.dur = Math.max(s.dur, (s.moves || []).reduce((x, m) => Math.max(x, m[1]), 0), 1);
});
SHOTS.forEach((s, i) => {
  s.n = pad(i + 1);
  const said = s.lines.filter(Array.isArray).map(l => l[1]).join(' ');
  s.say = said || s.lines.map(l => l.k ? l.k + (l.t ? '. ' + l.t : '') : '').join(' ').trim();
  s.lottie = (B.lotties || {})[s.n];
});

/* hero */
document.title = B.client + ' · ' + B.title + ' · Holly Films';
$('ldtitle').textContent = B.title;
$('title').textContent = B.title;
$('lede').textContent = B.lede;
$('meta').textContent = 'Script and reference board · ' + B.version + ' · ' + B.date;
/* music: every track plays on its own; the last one picked plays with the cut */
const TR = B.music.tracks || [];
const auds = TR.map(m => { const x = new Audio(m.file); x.preload = 'auto'; return x; });
let sel = 0;
const MP = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L7.5 3.64A1 1 0 0 0 6 4.5z"/></svg>';
const MS = '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4.5" width="4" height="15" rx="1"/><rect x="14" y="4.5" width="4" height="15" rx="1"/></svg>';
$('music').innerHTML = '<b>Music</b>' + TR.map((m, i) => `<div class="mtrack"><button class="mplay" type="button" data-i="${i}"></button><span class="mname">${esc(m.name)}</span><span class="mono">${esc(m.by)} · ${m.bpm} BPM</span></div>`).join('') + `<p class="mnote">${esc(B.music.note)}</p>`;
const mrows = [...document.querySelectorAll('.mtrack')], mbtns = mrows.map(r => r.querySelector('.mplay'));
const msync = () => auds.forEach((x, i) => { const on = !x.paused; mbtns[i].innerHTML = on ? MS : MP; mbtns[i].classList.toggle('on', on); mrows[i].classList.toggle('sel', i === sel); mbtns[i].setAttribute('aria-label', (on ? 'Pause ' : 'Play ') + TR[i].name); });
auds.forEach(x => ['play', 'pause', 'ended'].forEach(ev => x.addEventListener(ev, msync)));
const mus = () => auds[sel];
const musAt = x => { const m = mus(); if (m) try { m.currentTime = x; } catch (e) {} };
mbtns.forEach((b, i) => b.onclick = () => { const x = auds[i]; if (!x.paused) { x.pause(); return; } auds.forEach(o => o !== x && o.pause()); sel = i; if (playing) musAt(t); x.play().catch(() => {}); msync(); });
msync();

/* boards */
const scene = s => `<figure class="ref scene">
        <div class="lbox"><div class="lanim" data-src="${esc(s.lottie.file)}" role="img" aria-label="${esc(s.lottie.feel)}"></div><span class="tag">Scene</span></div>
        <p class="what">${esc(s.lottie.feel)}</p>
        <button class="from" type="button" data-i="${+s.n - 1}">Play the cut from here</button>
      </figure>`;
const frame = (s, k) => {
  const cap = k === 'A' ? s.fa : s.fb, m = k === 'A' ? s.ma : s.mb;
  const pic = !m ? `<div class="slot" role="img" aria-label="Frame ${s.n}${k}, to come"><div>${SLOT}<span>Frame ${s.n}${k} · to come</span></div></div>`
    : /\.(mp4|webm|mov|m4v)$/i.test(m) ? `<video class="fimg" src="${esc(m)}" muted loop playsinline autoplay aria-label="Frame ${s.n}${k}: ${esc(cap)}"></video>`
    : `<img class="fimg" src="${esc(m)}" alt="Frame ${s.n}${k}: ${esc(cap)}" loading="lazy" width="1600" height="900">`;
  return `<figure>${pic}<figcaption><b>${s.n}${k}</b>${esc(cap)}</figcaption></figure>`;
};
const sec = x => x.toFixed(1) + 's';
const line = l => Array.isArray(l)
  ? `<p class="line">${l[0] ? `<b>${esc(l[0])}</b>` : ''}${esc(l[1])}</p>`
  : `<p class="line pause">${esc(l.k || 'Pause')} · ${l.pause}s${l.t ? ' · ' + esc(l.t) : ''}</p>`;
const board = s => `<article class="shot" id="shot-${s.n}">
  <div class="shead"><span class="num">${s.n}</span></div>
  <div class="sgrid">
    <div>
      <div class="lbl">Script</div>
      <div class="lines">${s.lines.map(line).join('')}</div>
      <div class="lbl">How it moves · ${sec(s.dur)}</div>
      <ol class="moves">${(s.moves || []).map(m => `<li><span class="t">${m[0].toFixed(2).replace(/0$/, '')}–${m[1].toFixed(2).replace(/0$/, '')}s</span><span>${esc(m[2])}</span></li>`).join('')}</ol>
      <div class="lbl">The feeling</div>
      ${scene(s)}
    </div>
    <div class="frames">
      ${['A', 'B'].map(k => frame(s, k)).join('')}
    </div>
  </div>
</article>`;
$('acts').innerHTML = B.acts.map((a, ai) => {
  const days = a.day < 0 ? '' : `<div class="days" aria-hidden="true">${DAYS.map((d, j) => `<i class="${j === a.day ? 'on' : j < a.day ? '' : 'gap'}">${d}</i>`).join('')}</div>`;
  const gap = a.gap ? `<div class="gapday">${esc(a.gap)}</div>` : '';
  return `<section class="act" id="act-${ai + 1}"><header class="ahead"><span class="ak">${esc(a.k)} · ${sec(SHOTS.filter(s => s.a === ai).reduce((x, s) => x + s.dur, 0))}</span><h2>${esc(a.h)}</h2>${days}<p>${esc(a.p)}</p></header>${SHOTS.filter(s => s.a === ai).map(board).join('')}</section>${gap}`;
}).join('');
$('chips').innerHTML = SHOTS.map(s => `<a href="#shot-${s.n}">${s.n}</a>`).join('');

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

let acc = 0; SHOTS.forEach(s => { s.start = acc; acc += s.dur; });
const TOTAL = acc; $('ttot').textContent = fmt(TOTAL);
const track = $('track');
track.innerHTML = SHOTS.map((s, i) => `<button class="tick" type="button" data-i="${i}" style="flex-grow:${s.dur.toFixed(2)}" aria-label="Jump to shot ${s.n}"><i></i></button>`).join('');
const fills = [...track.querySelectorAll('i')];
const stage = $('stage');
stage.innerHTML = SHOTS.map(s => `<div class="scn" role="img" aria-label="${esc(s.lottie.feel)}"></div>`).join('');
const scn = [...stage.children], pan = [];
let cur = -1, playing = false, t = 0, last = 0, raf = 0;
const CUT = SHOTS.findIndex(s => s.cut);
const musFor = (i, force) => { const m = mus(); if (!m) return; if (CUT >= 0 && i >= CUT) { m.pause(); return; } if (force || m.paused) { musAt(t); m.play().catch(() => {}); } };
const setInfo = i => { const s = SHOTS[i]; $('pnum').textContent = 'Shot ' + s.n; $('pvo').textContent = s.say; };
const pget = i => { if (!pan[i] && window.lottie) pan[i] = lottie.loadAnimation({ container: scn[i], renderer: 'svg', loop: true, autoplay: false, path: SHOTS[i].lottie.file }); return pan[i]; };
function show(i, off) {
  cur = i; setInfo(i);
  if (playing) musFor(i);
  scn.forEach((el, k) => el.classList.toggle('on', k === i));
  pan.forEach((x, k) => { if (x && k !== i) x.pause(); });
  const a = pget(i); if (!a) return;
  let done = false;
  const go = () => { if (done || cur !== i) return; done = true; const len = Math.max(1, a.getDuration(false) * 1000), ms = (off * 1000) % len; playing ? a.goToAndPlay(ms, false) : a.goToAndStop(ms, false); };
  a.isLoaded ? go() : a.addEventListener('DOMLoaded', go);
  if (i + 1 < SHOTS.length) pget(i + 1);
}
const idx = x => { const i = SHOTS.findIndex(s => x < s.start + s.dur); return i < 0 ? SHOTS.length - 1 : i; };
const paint = () => { SHOTS.forEach((s, i) => { fills[i].style.width = (t >= s.start + s.dur ? 100 : t <= s.start ? 0 : (t - s.start) / s.dur * 100) + '%'; }); $('tnow').textContent = fmt(t); };
function loop(now) {
  if (!playing) return;
  t += (now - last) / 1000; last = now;
  if (t >= TOTAL) { t = TOTAL; paint(); stop(); return; }
  const i = idx(t); if (i !== cur) show(i, t - SHOTS[i].start);
  paint(); raf = requestAnimationFrame(loop);
}
const PLAY = '<path d="M6 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L7.5 3.64A1 1 0 0 0 6 4.5z"/>', PAUSE = '<rect x="6" y="4.5" width="4" height="15" rx="1"/><rect x="14" y="4.5" width="4" height="15" rx="1"/>';
const setBtn = () => { const b = $('big'); b.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor">' + (playing ? PAUSE : PLAY) + '</svg>'; b.classList.toggle('pause', playing); b.setAttribute('aria-label', playing ? 'Pause the scene cut' : 'Play the scene cut'); b.closest('.screen').classList.toggle('playing', playing); };
function play() { if (t >= TOTAL) t = 0; playing = true; setBtn(); const i = idx(t); show(i, t - SHOTS[i].start); last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(loop); auds.forEach(o => o !== mus() && o.pause()); musFor(i, true); }
function stop() { playing = false; setBtn(); pan.forEach(x => x && x.pause()); auds.forEach(o => o.pause()); cancelAnimationFrame(raf); paint(); }
function seek(i, go) { t = SHOTS[i].start; show(i, 0); paint(); if (playing) musAt(t); if (!playing && go) play(); }
$('big').onclick = e => { e.stopPropagation(); playing ? stop() : play(); };
document.querySelector('#player .screen').addEventListener('click', () => playing ? stop() : play());
track.onclick = e => { const b = e.target.closest('.tick'); if (b) seek(+b.dataset.i, true); };
document.addEventListener('click', e => { const f = e.target.closest('.from'); if (!f) return; seek(+f.dataset.i, true); $('player').scrollIntoView({ behavior: 'smooth', block: 'center' }); });
show(0, 0); paint();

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

/* the index highlights the shot in view */
const chips = [...document.querySelectorAll('#chips a')];
if ('IntersectionObserver' in window) {
  const obs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { const id = e.target.id; chips.forEach(c => c.classList.toggle('cur', c.getAttribute('href') === '#' + id)); } }), { rootMargin: '-40% 0px -55% 0px' });
  document.querySelectorAll('.shot').forEach(el => obs.observe(el));
}
})();
