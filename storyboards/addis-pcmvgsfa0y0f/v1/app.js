/* Addis board: renders storyboard.js, plays the reference cut, plays board clips in view. */
(() => {
const B = window.BOARD;
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad = n => String(n).padStart(2, '0');
const fmt = t => { t = Math.max(0, Math.round(t)); return Math.floor(t / 60) + ':' + pad(t % 60); };
const FIT = { match: 'Same content', close: 'Close', motion: 'Motion only' };
const DAYS = ['M', 'T', 'W', 'T'];
const SLOT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 15l5-4 4 3 3-2 6 4"/></svg>';
const SHOTS = B.shots;

SHOTS.forEach((s, i) => {
  s.n = pad(i + 1);
  s.src = 'assets/' + s.n + '.mp4';
  s.poster = 'assets/' + s.n + '.jpg';
  s.say = s.lines.map(l => (l[0] ? l[0] + ': ' : '') + l[1]).join('  ');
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
const web = s => s.web && s.web.length ? `<ul class="web"><li class="lbl">From outside</li>${s.web.map(w => `<li><a href="${esc(w.url)}" target="_blank" rel="noopener noreferrer">${esc(w.t)}</a><span>${esc(w.by)}</span><p>${esc(w.note)}</p></li>`).join('')}</ul>` : '';
const board = s => `<article class="shot" id="shot-${s.n}">
  <div class="shead"><span class="num">${s.n}</span><span class="st ${s.ref.fit}"><i></i>${FIT[s.ref.fit]}</span></div>
  <div class="sgrid">
    <div>
      <div class="lbl">Script</div>
      <div class="lines">${s.lines.map(l => `<p class="line">${l[0] ? `<b>${esc(l[0])}</b>` : ''}${esc(l[1])}</p>`).join('')}</div>
      <div class="lbl">How it moves</div>
      <p class="mv">${esc(s.mv)}</p>
      <figure class="ref">
        <div class="clip"><video src="${s.src}" poster="${s.poster}" muted loop playsinline preload="none"></video><span class="tag">${esc(s.ref.name)}</span></div>
        <p class="what">${esc(s.ref.what)}</p>
        <p class="src">${esc(s.ref.name)} · ${esc(s.ref.scene)} · ${esc(s.ref.win)}</p>
        ${web(s)}
        <button class="from" type="button" data-i="${+s.n - 1}">Play the cut from here</button>
      </figure>
    </div>
    <div class="frames">
      ${['A', 'B'].map(k => `<figure><div class="slot" role="img" aria-label="Frame ${s.n}${k}, to come"><div>${SLOT}<span>Frame ${s.n}${k} · to come</span></div></div><figcaption><b>${s.n}${k}</b>${esc(k === 'A' ? s.fa : s.fb)}</figcaption></figure>`).join('')}
    </div>
  </div>
</article>`;
$('acts').innerHTML = B.acts.map((a, ai) => {
  const days = a.day < 0 ? '' : `<div class="days" aria-hidden="true">${DAYS.map((d, j) => `<i class="${j === a.day ? 'on' : j < a.day ? '' : 'gap'}">${d}</i>`).join('')}</div>`;
  const gap = ai === 1 ? '<div class="gapday">Wednesday. No reply. The film skips it.</div>' : '';
  return `<section class="act" id="act-${ai + 1}"><header class="ahead"><span class="ak">${esc(a.k)}</span><h2>${esc(a.h)}</h2>${days}<p>${esc(a.p)}</p></header>${SHOTS.filter(s => s.a === ai).map(board).join('')}</section>${gap}`;
}).join('');
$('chips').innerHTML = SHOTS.map(s => `<a href="#shot-${s.n}" class="${s.ref.fit === 'motion' ? 'm' : ''}">${s.n}</a>`).join('');
const used = [...new Set(SHOTS.map(s => s.ref.f))];
$('cred').textContent = 'Reference clips, for review only: ' + used.map(f => B.films[f]).join('; ') + '. Outside links open the original films and apps.';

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

/* reference cut: each shot runs for its reading time */
SHOTS.forEach(s => { const words = s.lines.map(l => l[1]).join(' ').split(/\s+/).length; s.dur = Math.max(words / 2.6 + 0.9, s.clip, s.hold || 0, 1.8); s.rate = Math.min(1, Math.max(.6, s.clip / s.dur)); });
let acc = 0; SHOTS.forEach(s => { s.start = acc; acc += s.dur; });
const TOTAL = acc; $('ttot').textContent = fmt(TOTAL);
const track = $('track');
track.innerHTML = SHOTS.map((s, i) => `<button class="tick" type="button" data-i="${i}" style="flex-grow:${s.dur.toFixed(2)}" aria-label="Jump to shot ${s.n}"><i></i></button>`).join('');
const fills = [...track.querySelectorAll('i')];
const vids = [$('va'), $('vb')];
let front = 0, cur = -1, playing = false, t = 0, last = 0, raf = 0;
const setInfo = i => { const s = SHOTS[i]; $('pnum').textContent = 'Shot ' + s.n; $('pvo').textContent = s.say; $('ptag').textContent = s.ref.name + ' · ' + FIT[s.ref.fit]; };
const load = (v, i) => { if (v.dataset.i !== String(i)) { v.src = SHOTS[i].src; v.dataset.i = i; } v.loop = SHOTS[i].clip / SHOTS[i].rate < SHOTS[i].dur - 0.2; v.playbackRate = SHOTS[i].rate; v.defaultPlaybackRate = SHOTS[i].rate; };
function show(i, off) {
  cur = i; setInfo(i);
  const useV = vids[front].dataset.i === String(i) ? vids[front] : vids[1 - front];
  load(useV, i);
  try { useV.currentTime = (off * SHOTS[i].rate) % SHOTS[i].clip; } catch (e) {}
  if (playing) useV.play().catch(() => {});
  useV.classList.add('on');
  (useV === vids[0] ? vids[1] : vids[0]).classList.remove('on');
  front = vids.indexOf(useV);
  if (i + 1 < SHOTS.length) setTimeout(() => { if (cur !== i) return; const pv = vids[1 - front]; pv.pause(); load(pv, i + 1); try { pv.currentTime = 0; } catch (e) {} }, 300);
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
const setBtn = () => { const b = $('big'); b.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor">' + (playing ? PAUSE : PLAY) + '</svg>'; b.classList.toggle('pause', playing); b.setAttribute('aria-label', playing ? 'Pause the reference cut' : 'Play the reference cut'); b.closest('.screen').classList.toggle('playing', playing); };
function play() { if (t >= TOTAL) t = 0; playing = true; setBtn(); const i = idx(t); show(i, t - SHOTS[i].start); last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(loop); if (mus()) { auds.forEach(o => o !== mus() && o.pause()); musAt(t); mus().play().catch(() => {}); } }
function stop() { playing = false; setBtn(); vids.forEach(v => v.pause()); auds.forEach(o => o.pause()); cancelAnimationFrame(raf); paint(); }
function seek(i, go) { t = SHOTS[i].start; show(i, 0); paint(); if (playing) musAt(t); if (!playing && go) play(); }
$('big').onclick = e => { e.stopPropagation(); playing ? stop() : play(); };
document.querySelector('#player .screen').addEventListener('click', () => playing ? stop() : play());
track.onclick = e => { const b = e.target.closest('.tick'); if (b) seek(+b.dataset.i, true); };
document.addEventListener('click', e => { const f = e.target.closest('.from'); if (!f) return; seek(+f.dataset.i, true); $('player').scrollIntoView({ behavior: 'smooth', block: 'center' }); });
setInfo(0); load(vids[0], 0); paint();

/* board clips play while on screen */
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clips = [...document.querySelectorAll('.clip video')];
if (reduce) clips.forEach(v => { v.controls = true; });
else if ('IntersectionObserver' in window) {
  const obs = new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (e.isIntersecting) { v.preload = 'auto'; v.play().catch(() => {}); } else v.pause(); }), { threshold: .3 });
  clips.forEach(v => obs.observe(v));
}

/* the index highlights the shot in view */
const chips = [...document.querySelectorAll('#chips a')];
if ('IntersectionObserver' in window) {
  const obs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { const id = e.target.id; chips.forEach(c => c.classList.toggle('cur', c.getAttribute('href') === '#' + id)); } }), { rootMargin: '-40% 0px -55% 0px' });
  document.querySelectorAll('.shot').forEach(el => obs.observe(el));
}
})();
