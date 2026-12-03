(function () {
  var sb = window.STORYBOARD || { frames: [] };
  var $ = function (id) { return document.getElementById(id); };

  function setText(id, value) {
    var el = $(id);
    if (!el) return;
    if (value) { el.textContent = value; } else { el.remove(); }
  }

  setText('client', sb.client);
  setText('version', sb.version ? sb.version.toUpperCase() : '');
  setText('title', sb.title);
  setText('summary', sb.summary);
  if (sb.title) document.title = sb.title + (sb.client ? ' · ' + sb.client : '') + ' · Holly Films';

  var isVideo = function (src) { return /\.(mp4|webm|mov|m4v)(\?|$)/i.test(src); };

  function mediaEl(src, label) {
    var wrap = document.createElement('div');
    wrap.className = 'media';
    if (!src) { wrap.classList.add('empty'); return wrap; }

    var el;
    if (isVideo(src)) {
      el = document.createElement('video');
      el.src = src;
      el.muted = true; el.loop = true; el.playsInline = true; el.autoplay = true;
      el.preload = 'metadata';
      el.setAttribute('muted', ''); el.setAttribute('playsinline', '');
      // click a frame to toggle play, double click for fullscreen
      el.addEventListener('click', function () { el.paused ? el.play() : el.pause(); });
      el.addEventListener('dblclick', function () { if (el.requestFullscreen) el.requestFullscreen(); });
    } else {
      el = document.createElement('img');
      el.src = src; el.alt = label || ''; el.loading = 'lazy';
    }
    el.addEventListener('error', function () { wrap.classList.add('empty'); el.remove(); });
    wrap.appendChild(el);
    return wrap;
  }

  var root = $('frames');
  (sb.frames || []).forEach(function (f, i) {
    var card = document.createElement('article');
    card.className = 'frame';

    card.appendChild(mediaEl(f.media, f.title));

    var body = document.createElement('div');
    body.className = 'body';

    var head = document.createElement('div');
    head.className = 'head';
    var num = document.createElement('span');
    num.className = 'num';
    num.textContent = String(i + 1).padStart(2, '0');
    head.appendChild(num);
    if (f.time) {
      var t = document.createElement('span');
      t.className = 'time'; t.textContent = f.time;
      head.appendChild(t);
    }
    body.appendChild(head);

    if (f.title) { var h = document.createElement('h2'); h.textContent = f.title; body.appendChild(h); }
    if (f.text) { var p = document.createElement('p'); p.className = 'text'; p.textContent = f.text; body.appendChild(p); }
    if (f.vo) { var vo = document.createElement('p'); vo.className = 'vo'; vo.textContent = f.vo; body.appendChild(vo); }

    card.appendChild(body);
    root.appendChild(card);
  });

  // pause videos that scroll out of view, to keep things smooth with many frames
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var v = e.target;
        if (e.isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
        else { v.pause(); }
      });
    }, { threshold: 0.25 });
    document.querySelectorAll('video').forEach(function (v) { io.observe(v); });
  }
})();
