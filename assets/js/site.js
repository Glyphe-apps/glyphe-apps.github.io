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

  /* 「今ここ」: 章に入ったら、その端末の目盛りの上を、橙の点が上から章の位置へ滑って止まる。
     点は章をまたいで飛ばない。決まった時間で動き、スクロール量には連動しない */
  var devs = [].slice.call(document.querySelectorAll('.dev[data-hop]'));
  if (!has || !devs.length) return;
  devs.forEach(function (d) {
    var sc = d.querySelector('.scale');
    var ticks = d.querySelectorAll('.scale i');
    if (!sc || !ticks.length) return;
    var n = parseInt(d.getAttribute('data-hop'), 10) || 1;
    ticks[Math.min(n, ticks.length) - 1].className = 'on';
    var pin = document.createElement('b');
    pin.className = 'pin';
    sc.appendChild(pin);
  });
  function setY() {
    devs.forEach(function (d) {
      var t = d.querySelector('.scale .on');
      if (t) d.style.setProperty('--y', (t.offsetTop + t.offsetHeight / 2) + 'px');
    });
  }
  setY();
  window.addEventListener('resize', setY);
  window.addEventListener('load', setY);
  var io2 = new IntersectionObserver(function (es) {
    es.forEach(function (e) { e.target.classList.toggle('here', e.isIntersecting && !rm); });
  }, { rootMargin: '-42% 0px -42% 0px' });
  devs.forEach(function (d) { io2.observe(d); });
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

/* スクロール連動の演出（CSS の scroll-driven animations が使えないブラウザ用）。
   画面の近くの章だけ、1 フレームに 1 回、進み具合を 3 つの値で渡す。動かすのは CSS 側の transform と opacity だけ */
(function () {
  if (!(window.matchMedia && matchMedia('(prefers-reduced-motion: no-preference)').matches)) return;
  if (window.CSS && CSS.supports && CSS.supports('animation-timeline: view()')) return;
  var chs = [].slice.call(document.querySelectorAll('.appx .chapter'));
  if (!chs.length) return;
  document.documentElement.classList.add('sc-js');
  var busy = false;
  function c01(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function run() {
    busy = false;
    var vh = window.innerHeight;
    chs.forEach(function (c) {
      var r = c.getBoundingClientRect();
      if (r.bottom < -vh * 0.5 || r.top > vh * 1.5) return;
      c.style.setProperty('--pi', c01((vh - r.top) / (vh * 0.7)).toFixed(3));
      c.style.setProperty('--po', c01((vh * 0.95 - r.bottom) / (vh * 0.7)).toFixed(3));
      var t = c.querySelector('.text');
      if (t) { var tr = t.getBoundingClientRect(); c.style.setProperty('--pt', c01((vh - tr.top) / (vh * 0.6)).toFixed(3)); }
    });
  }
  function req() { if (!busy) { busy = true; requestAnimationFrame(run); } }
  window.addEventListener('scroll', req, { passive: true });
  window.addEventListener('resize', req);
  run();
})();
