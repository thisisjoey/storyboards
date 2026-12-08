/* Board comments: a box at the bottom of the panel to write in straight away, select text on the board to comment
   on it, reply in threads under each comment, edit and delete your own.
   Comments live in the repo next to this page (comments.json). Posting needs the comments API (/api/comments);
   without it the page shows the saved comments, read-only. */
(() => {
const BOARD = location.pathname.replace(/\/index\.html$/, '').replace(/^\/+|\/+$/g, '');
const API = '/api/comments';
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const strip = s => String(s || '').replace(/\s+/g, '');
const clip = (s, n = 160) => s.length > n ? s.slice(0, n - 3) + '…' : s;
const SKIP = '#cbar, #cpop, #cfab, #loader, script, style, svg, textarea, input, button.mplay';

let comments = [], writable = false, myHash = '', pending = null, pendingRange = null;

/* ---------- a private key in this browser: it lets you edit and delete what you wrote ---------- */
const myKey = () => {
  let k = localStorage.getItem('hfc.key');
  if (!k) { const a = new Uint8Array(16); crypto.getRandomValues(a); k = [...a].map(b => b.toString(16).padStart(2, '0')).join(''); localStorage.setItem('hfc.key', k); }
  return k;
};
const sha256 = async s => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].map(b => b.toString(16).padStart(2, '0')).join('');

/* ---------- panel ---------- */
const SEND = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const bar = document.createElement('aside');
bar.id = 'cbar';
bar.setAttribute('aria-label', 'Comments');
bar.innerHTML = `
  <div class="cb-head">
    <h2>Comments <span class="cb-n" id="cbn">0</span></h2>
    <button class="cb-x" type="button" data-act="close" aria-label="Close comments">×</button>
  </div>
  <div class="cb-list" id="cblist"></div>
  <div class="cb-foot" id="cbfoot" hidden>
    <div class="cb-quote" id="cbquote" hidden></div>
    <div class="cf cf-main">
      <textarea id="cbtext" rows="1" maxlength="5000" placeholder="Write a comment" aria-label="Write a comment"></textarea>
      <button type="button" class="cf-go" data-act="send" aria-label="Post comment">${SEND}</button>
    </div>
    <span class="cf-err" role="alert"></span>
  </div>`;
document.body.appendChild(bar);
const fab = document.createElement('button');
fab.id = 'cfab'; fab.type = 'button';
document.body.appendChild(fab);
const pop = document.createElement('button');
pop.id = 'cpop'; pop.type = 'button'; pop.hidden = true;
pop.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>Comment';
document.body.appendChild(pop);
document.body.classList.add('has-comments');
const $ = id => document.getElementById(id);
const main = $('cbtext');

/* ---------- finding quoted text on the page (whitespace-free, so line breaks and layout don't matter) ---------- */
const textIndex = root => {
  const nodes = []; let s = '';
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement && n.parentElement.closest(SKIP) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
  for (let n; (n = w.nextNode());) {
    const v = n.nodeValue, offs = [];
    for (let i = 0; i < v.length; i++) if (!/\s/.test(v[i])) { offs.push(i); s += v[i]; }
    if (offs.length) nodes.push({ n, offs, start: s.length - offs.length });
  }
  return { s, nodes };
};
const tailMatch = (a, b) => { let k = 0; while (k < a.length && k < b.length && a[a.length - 1 - k] === b[b.length - 1 - k]) k++; return k; };
const headMatch = (a, b) => { let k = 0; while (k < a.length && k < b.length && a[k] === b[k]) k++; return k; };
const scopeEl = a => (a.scope && document.getElementById(a.scope)) || document.querySelector('main') || document.body;

const locate = a => {
  const q = strip(a.quote);
  if (!q) return null;
  for (const root of [scopeEl(a), document.body]) {
    const ix = textIndex(root);
    let best = -1, score = -1;
    for (let i = ix.s.indexOf(q); i >= 0; i = ix.s.indexOf(q, i + 1)) {
      const sc = tailMatch(ix.s.slice(Math.max(0, i - 80), i), strip(a.prefix)) + headMatch(ix.s.slice(i + q.length, i + q.length + 80), strip(a.suffix));
      if (sc > score) { score = sc; best = i; }
    }
    if (best >= 0) return { ix, start: best, end: best + q.length };
  }
  return null;
};

const wrap = (hit, id, cls = 'cmark') => {
  const marks = [];
  for (const t of hit.ix.nodes) {
    const tEnd = t.start + t.offs.length;
    if (tEnd <= hit.start || t.start >= hit.end) continue;
    const a = Math.max(hit.start, t.start) - t.start, b = Math.min(hit.end, tEnd) - t.start;
    const r = document.createRange();
    r.setStart(t.n, t.offs[a]); r.setEnd(t.n, t.offs[b - 1] + 1);
    const m = document.createElement('mark');
    m.className = cls; m.dataset.c = id;
    r.surroundContents(m);
    marks.push(m);
  }
  return marks;
};
const unwrap = sel => document.querySelectorAll(sel).forEach(m => {
  const p = m.parentNode;
  while (m.firstChild) p.insertBefore(m.firstChild, m);
  p.removeChild(m);
  p.normalize();
});

/* the anchor for a selection: its text, a little context either side, and the shot (or section) it sits in */
const anchorFor = range => {
  const el = range.startContainer.nodeType === 1 ? range.startContainer : range.startContainer.parentElement;
  const shot = el.closest('.shot[id]');
  const sc = shot || el.closest('[id]:not(body)');
  const root = sc || document.body;
  const pre = document.createRange(); pre.setStart(root, 0); pre.setEnd(range.startContainer, range.startOffset);
  const post = document.createRange(); post.setStart(range.endContainer, range.endOffset); post.setEnd(root, root.childNodes.length);
  const quote = range.toString().replace(/\s+/g, ' ').trim().slice(0, 1000);
  return {
    quote,
    prefix: strip(pre.toString()).slice(-40),
    suffix: strip(post.toString()).slice(0, 40),
    scope: sc ? sc.id : '',
    label: shot ? 'Shot ' + shot.id.replace(/^shot-/, '') : (el.closest('.hero') ? 'Intro' : 'Board'),
  };
};

/* ---------- time and text ---------- */
const ago = iso => {
  const t = Date.parse(iso), d = (Date.now() - t) / 1000;
  if (d < 60) return 'just now';
  if (d < 3600) return Math.floor(d / 60) + ' min ago';
  if (d < 86400) return Math.floor(d / 3600) + ' h ago';
  return new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
};
const fmt = s => esc(s).replace(/\n/g, '<br>');

/* ---------- render ---------- */
const kids = id => comments.filter(c => c.parent === id).sort((a, b) => a.created.localeCompare(b.created));

const item = (c, depth) => {
  const mine = writable && c.key === myHash;
  const k = kids(c.id);
  return `<div class="ci${mine ? ' mine' : ''}" data-id="${c.id}">
    <div class="ci-h">${mine ? '<b>You</b>' : c.author ? `<b>${esc(c.author)}</b>` : ''}<time datetime="${esc(c.created)}" title="${esc(new Date(c.created).toLocaleString('en-GB'))}">${ago(c.created)}${c.edited ? ' · edited' : ''}</time></div>
    <div class="ci-t">${fmt(c.text)}</div>
    ${writable ? `<div class="ci-a"><button type="button" data-act="reply">Reply</button>${mine ? '<button type="button" data-act="edit">Edit</button><button type="button" data-act="del">Delete</button>' : ''}</div>` : ''}
    <div class="ci-f"></div>
    ${k.length ? `<div class="ci-k${depth >= 3 ? ' flat' : ''}">${k.map(x => item(x, depth + 1)).join('')}</div>` : ''}
  </div>`;
};

const render = () => {
  unwrap('mark.cmark');
  const roots = comments.filter(c => !c.parent);
  const placed = roots.map(c => {
    const hit = c.anchor ? locate(c.anchor) : null;
    const marks = hit ? wrap(hit, c.id) : [];
    return { c, mark: marks[0] || null };
  });
  if (pending) { const hit = locate(pending); if (hit) wrap(hit, 'new', 'cmark pending'); }
  // threads in page order; comments on the whole board, and quotes no longer on the page, at the end
  placed.sort((a, b) => {
    if (a.mark && b.mark) return a.mark.compareDocumentPosition(b.mark) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
    if (a.mark !== b.mark) return a.mark ? -1 : 1;
    return a.c.created.localeCompare(b.c.created);
  });
  $('cbn').textContent = comments.length;
  fab.innerHTML = `Comments<span>${comments.length}</span>`;
  $('cblist').innerHTML = placed.length ? placed.map(({ c, mark }) => `<article class="ct" data-id="${c.id}">
      ${c.anchor ? `<button type="button" class="ct-q${mark ? '' : ' lost'}" data-act="goto"${mark ? '' : ' disabled'}><span>${esc(c.anchor.label || 'Board')}${mark ? '' : ' · text changed'}</span>${esc(clip(c.anchor.quote))}</button>` : ''}
      ${item(c, 0)}
    </article>`).join('')
    : `<p class="cb-empty">${writable ? 'Select any text on the board to comment on it.' : 'No comments yet.'}</p>`;
  $('cbfoot').hidden = !writable;
};

/* the quote the next comment is about, shown above the box */
const showQuote = () => {
  const q = $('cbquote');
  q.hidden = !pending;
  q.innerHTML = pending ? `<div><span>${esc(pending.label)}</span>${esc(clip(pending.quote, 120))}</div><button type="button" data-act="unquote" aria-label="Comment on the whole board instead">×</button>` : '';
};
const setPending = a => { pending = a; showQuote(); render(); };

/* the box grows with what you write */
const grow = ta => { ta.style.height = 'auto'; ta.style.height = Math.min(ta.scrollHeight, innerHeight * 0.4) + 'px'; };
bar.addEventListener('input', e => { if (e.target.tagName === 'TEXTAREA') grow(e.target); });

/* ---------- reply and edit boxes, inside a thread ---------- */
const inlineForm = (mode, value = '') => `<div class="cf cf-in">
    <textarea rows="2" maxlength="5000" placeholder="${mode === 'edit' ? 'Edit your comment' : 'Write a reply'}">${esc(value)}</textarea>
    <div class="cf-b"><button type="button" class="cf-go" data-act="send">${mode === 'edit' ? 'Save' : 'Reply'}</button><button type="button" data-act="cancel">Cancel</button><span class="cf-err" role="alert"></span></div>
  </div>`;
const closeInline = () => bar.querySelectorAll('.ci-f').forEach(f => { f.innerHTML = ''; delete f.dataset.mode; });

const send = async (method, path, body) => {
  const r = await fetch(path, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ board: BOARD, key: myKey(), ...body }) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error || 'Could not save. Is the comments server running?');
  comments = j.comments;
  return j;
};

const submit = async (box, ctx) => {
  const ta = box.querySelector('textarea'), err = (box.closest('.cb-foot') || box).querySelector('.cf-err');
  const text = ta.value.trim();
  if (!text) { ta.focus(); return; }
  err.textContent = '';
  box.querySelectorAll('button').forEach(b => b.disabled = true);
  try {
    let focus = null;
    if (ctx.mode === 'new') {
      focus = (await send('POST', API, { parent: null, text, anchor: pending })).id;
      ta.value = ''; grow(ta);
      pending = null; showQuote();
    }
    if (ctx.mode === 'reply') focus = (await send('POST', API, { parent: ctx.id, text })).id;
    if (ctx.mode === 'edit') { await send('PATCH', `${API}/${ctx.id}`, { text }); focus = ctx.id; }
    closeInline();
    render();
    flash(focus);
  } catch (e) {
    err.textContent = e.message;
  }
  box.querySelectorAll('button').forEach(b => b.disabled = false);
};

const flash = id => {
  const el = id && bar.querySelector(`.ci[data-id="${id}"]`);
  if (!el) return;
  const list = $('cblist');
  list.scrollTo({ top: Math.max(0, list.scrollTop + el.getBoundingClientRect().top - list.getBoundingClientRect().top - 16), behavior: 'smooth' });
  el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash');
};

/* ---------- open / close on small screens ---------- */
const openBar = () => document.body.classList.add('cbar-open');
const closeBar = () => document.body.classList.remove('cbar-open');
fab.onclick = () => { document.body.classList.toggle('cbar-open'); if (document.body.classList.contains('cbar-open') && writable) main.focus(); };

/* ---------- clicks in the panel ---------- */
bar.addEventListener('click', async e => {
  const btn = e.target.closest('[data-act]');
  if (!btn) return;
  const act = btn.dataset.act, ci = btn.closest('.ci'), ct = btn.closest('.ct'), id = ci && ci.dataset.id;
  if (act === 'close') return closeBar();
  if (act === 'unquote') { setPending(null); main.focus(); return; }
  if (act === 'cancel') { closeInline(); return; }
  if (act === 'goto' && ct) {
    const m = document.querySelector(`mark.cmark[data-c="${ct.dataset.id}"]`);
    if (m) { if (matchMedia('(max-width:1099px)').matches) closeBar(); m.scrollIntoView({ block: 'center', behavior: 'smooth' }); pulse(ct.dataset.id); }
    return;
  }
  if (act === 'reply' || act === 'edit') {
    closeInline();
    const slot = bar.querySelector(`.ci[data-id="${id}"] > .ci-f`);
    const c = comments.find(x => x.id === id);
    slot.innerHTML = inlineForm(act, act === 'edit' ? c.text : '');
    slot.dataset.mode = act; slot.dataset.id = id;
    const ta = slot.querySelector('textarea');
    grow(ta); ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length);
    return;
  }
  if (act === 'del') {
    const n = (function count(x) { return kids(x).reduce((s, k) => s + 1 + count(k.id), 0); })(id);
    if (!confirm(n ? `Delete this comment and its ${n} ${n === 1 ? 'reply' : 'replies'}?` : 'Delete this comment?')) return;
    try { await send('DELETE', `${API}/${id}`, {}); render(); } catch (err) { alert(err.message); }
    return;
  }
  if (act === 'send') {
    const box = btn.closest('.cf'), slot = box.parentElement;
    submit(box, box.classList.contains('cf-main') ? { mode: 'new' } : { mode: slot.dataset.mode, id: slot.dataset.id });
  }
});
// Enter posts, Shift+Enter starts a new line, Esc closes a reply box (or drops the quote from the main box)
bar.addEventListener('keydown', e => {
  if (e.target.tagName !== 'TEXTAREA' || e.isComposing) return;
  if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); e.target.closest('.cf').querySelector('.cf-go').click(); }
  if (e.key === 'Escape') { if (e.target === main) setPending(null); else closeInline(); }
});

/* hover a thread to light its text, click highlighted text to find its thread */
const pulse = id => document.querySelectorAll(`mark.cmark[data-c="${id}"]`).forEach(m => { m.classList.remove('pulse'); void m.offsetWidth; m.classList.add('pulse'); });
bar.addEventListener('mouseover', e => { const ct = e.target.closest('.ct'); document.querySelectorAll('mark.cmark.on').forEach(m => m.classList.remove('on')); if (ct) document.querySelectorAll(`mark.cmark[data-c="${ct.dataset.id}"]`).forEach(m => m.classList.add('on')); });
bar.addEventListener('mouseleave', () => document.querySelectorAll('mark.cmark.on').forEach(m => m.classList.remove('on')));
document.addEventListener('click', e => {
  const m = e.target.closest('mark.cmark:not(.pending)');
  if (!m || getSelection().toString()) return;
  openBar();
  flash(m.dataset.c);
});

/* ---------- select text to comment on it ---------- */
const placePop = () => {
  if (!pendingRange) return;
  const rects = pendingRange.getClientRects(), r = rects[rects.length - 1] || pendingRange.getBoundingClientRect();
  const w = pop.offsetWidth || 120, right = innerWidth >= 1100 ? bar.offsetWidth : 0;
  pop.style.left = Math.max(8, Math.min(innerWidth - right - w - 8, r.right - w / 2)) + 'px';
  pop.style.top = Math.min(innerHeight - 52, r.bottom + 10) + 'px';
};
const hidePop = () => { pop.hidden = true; pendingRange = null; };
let selT = 0;
document.addEventListener('selectionchange', () => {
  clearTimeout(selT);
  selT = setTimeout(() => {
    const sel = getSelection();
    if (!writable || !sel.rangeCount || sel.isCollapsed) return hidePop();
    const r = sel.getRangeAt(0), c = r.commonAncestorContainer, el = c.nodeType === 1 ? c : c.parentElement;
    if (!el || el.closest(SKIP) || el.closest('.hf-nav') || !strip(sel.toString())) return hidePop();
    pendingRange = r.cloneRange();
    pop.hidden = false;
    placePop();
  }, 140);
});
addEventListener('scroll', placePop, { passive: true });
addEventListener('resize', placePop);
pop.addEventListener('mousedown', e => e.preventDefault()); // keep the selection while clicking
pop.addEventListener('click', () => {
  if (!pendingRange) return;
  const a = anchorFor(pendingRange);
  getSelection().removeAllRanges();
  hidePop();
  if (!strip(a.quote)) return;
  setPending(a);
  openBar();
  main.focus();
});

/* ---------- load: the API if it answers, otherwise the saved file, read-only ---------- */
const load = async () => {
  try {
    const r = await fetch(`${API}?board=${encodeURIComponent(BOARD)}`, { cache: 'no-store' });
    if (!r.ok) throw new Error();
    comments = (await r.json()).comments;
    writable = true;
  } catch {
    writable = false;
    try { const r = await fetch('comments.json', { cache: 'no-store' }); comments = r.ok ? ((await r.json()).comments || []) : []; } catch { comments = []; }
  }
  if (writable) { try { myHash = await sha256(myKey()); } catch { myHash = ''; } } // no crypto.subtle off https/localhost: no edit buttons
  render();
};
// pick up other people's comments when you come back to the tab, unless a reply or edit box is open
addEventListener('focus', () => { if (!bar.querySelector('.ci-f .cf')) load(); });
load();
})();
