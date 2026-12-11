/* 夜から朝への背景の切り替えと、章をつなぐ「今」の点。外部の通信・解析なし */
(function () {
  var b = document.body;
  var rm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var has = 'IntersectionObserver' in window;

  /* 動きを減らす設定の人には、章の動画を自動で再生しない（最初のコマの静止画のまま） */
  if (rm) {
    [].forEach.call(document.querySelectorAll('video[autoplay]'), function (v) {
      v.removeAttribute('autoplay'); v.pause();
    });
  }

  /* 章ごとに 1 回だけ、背景の段階を切り替える（transition は CSS。毎フレームの計算はしない） */
  var secs = [].slice.call(document.querySelectorAll('[data-stage]'));
  if (has && secs.length) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) b.setAttribute('data-stage', e.target.getAttribute('data-stage'));
      });
    }, { rootMargin: '-50% 0px -50% 0px' });
    secs.forEach(function (s) { io.observe(s); });
  }

  /* 橙の点が、章から章へ。境目を越えたら、決まった時間で移る（スクロール量には連動しない） */
  var hop = document.getElementById('hop');
  var devs = [].slice.call(document.querySelectorAll('.dev[data-hop]'));
  if (!hop || !has || !devs.length) return;
  devs.forEach(function (d) {
    var ticks = d.querySelectorAll('.scale i');
    var n = parseInt(d.getAttribute('data-hop'), 10) || 1;
    if (ticks.length) ticks[Math.min(n, ticks.length) - 1].className = 'on';
  });
  var cur = null;
  function place(d, instant) {
    var a = d.querySelector('.scale .on');
    if (!a) return;
    var r = a.getBoundingClientRect();
    var x = r.left + window.pageXOffset + r.width / 2;
    var y = r.top + window.pageYOffset + r.height / 2;
    if (instant || rm) hop.style.transition = 'none';
    hop.style.transform = 'translate(' + x + 'px,' + y + 'px)';
    if (instant || rm) { void hop.offsetWidth; hop.style.transition = ''; }
    else { hop.classList.remove('fly'); void hop.offsetWidth; hop.classList.add('fly'); }
    hop.classList.add('show');
    if (cur) cur.classList.remove('here');
    d.classList.add('here');
    cur = d;
  }
  var seen = false;
  var io2 = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting && e.target !== cur) { place(e.target, !seen); seen = true; }
    });
  }, { rootMargin: '-42% 0px -42% 0px' });
  devs.forEach(function (d) { io2.observe(d); });
  var t;
  function again() { clearTimeout(t); t = setTimeout(function () { if (cur) place(cur, true); }, 150); }
  window.addEventListener('resize', again);
  window.addEventListener('load', again);
  [].forEach.call(document.images, function (im) { if (!im.complete) im.addEventListener('load', again); });
})();

/* 表: スマホでは 1 行ずつのカードにするため、各セルに見出しの名前を付ける（.comm は CSS 側で対応済み） */
(function () {
  [].forEach.call(document.querySelectorAll('.doc table'), function (t) {
    if (t.closest && t.closest('.comm')) return;
    var heads = [].map.call(t.querySelectorAll('thead th'), function (th) { return th.textContent.trim(); });
    if (!heads.length) return;
    t.classList.add('cards');
    [].forEach.call(t.querySelectorAll('tbody tr'), function (tr) {
      [].forEach.call(tr.children, function (td, i) { if (i > 0 && heads[i]) td.setAttribute('data-label', heads[i]); });
    });
  });
})();
