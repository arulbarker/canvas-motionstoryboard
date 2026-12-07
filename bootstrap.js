(function () {
  var REPO = "arulbarker/canvas-motionstoryboard";
  var REF_KEY = 'msb_cdn_ref';
  var _add = document.addEventListener;
  document.addEventListener = function (type, fn, opts) {
    if (type === 'DOMContentLoaded' && document.readyState !== 'loading') {
      Promise.resolve().then(function () { try { fn(); } catch (e) { console.error(e); } });
      return;
    }
    return _add.call(this, type, fn, opts);
  };
  function pinned(ref) {
    return ['https://cdn.jsdelivr.net/gh/' + REPO + '@' + ref, 'https://fastly.jsdelivr.net/gh/' + REPO + '@' + ref];
  }
  async function bases() {
    var list = [];
    try {
      var ref = localStorage.getItem(REF_KEY);
      if (ref && /^[A-Za-z0-9._-]{1,40}$/.test(ref)) list = list.concat(pinned(ref));
    } catch (e) {}
    try {
      var r = await fetch('https://api.github.com/repos/' + REPO + '/commits/main', { cache: 'no-store' });
      if (r.ok) { var j = await r.json(); if (j && /^[0-9a-f]{40}$/.test(j.sha)) list = list.concat(pinned(j.sha)); }
    } catch (e) {}
    return list.concat(pinned('main'), ['https://raw.githubusercontent.com/' + REPO + '/main']);
  }
  async function ambil(list, path) {
    var err;
    for (var i = 0; i < list.length; i++) {
      try {
        var res = await fetch(list[i] + '/' + path, { cache: 'no-cache' });
        if (res.ok) return { text: await res.text(), base: list[i] };
        err = new Error(path + ' HTTP ' + res.status);
      } catch (e) { err = e; }
    }
    throw err || new Error(path + ' gagal dimuat');
  }
  function urutDari(list, base) { var i = list.indexOf(base); return i > 0 ? list.slice(i).concat(list.slice(0, i)) : list; }
  function pasangHead(html) {
    var box = document.createElement('div');
    box.innerHTML = html;
    var tunggu = [];
    Array.prototype.forEach.call(box.querySelectorAll('link'), function (l) {
      var n = document.createElement('link');
      Array.prototype.forEach.call(l.attributes, function (a) { n.setAttribute(a.name, a.value); });
      document.head.appendChild(n);
    });
    var chain = Promise.resolve();
    Array.prototype.forEach.call(box.querySelectorAll('script[src]'), function (s) {
      chain = chain.then(function () {
        return new Promise(function (ok) {
          var n = document.createElement('script');
          n.src = s.getAttribute('src');
          n.onload = n.onerror = function () { ok(); };
          document.head.appendChild(n);
        });
      });
    });
    tunggu.push(chain);
    return Promise.all(tunggu);
  }
  function jalankan(code) {
    return new Promise(function (ok, gagal) {
      var url = URL.createObjectURL(new Blob([code], { type: 'text/javascript' }));
      var s = document.createElement('script');
      s.src = url;
      s.onload = function () { ok(); };
      s.onerror = function () { gagal(new Error('app.js gagal dijalankan')); };
      document.body.appendChild(s);
    });
  }
  function gagalMuat(err) {
    console.error('[motion-storyboard] gagal memuat:', err);
    var l = document.getElementById('__loader');
    if (l) l.remove();
    var d = document.createElement('div');
    d.setAttribute('style', 'position:fixed;inset:0;display:flex;align-items:center;justify-content:center;padding:24px;background:#f5f3ff;font-family:system-ui,sans-serif;z-index:9999;');
    d.innerHTML = '<div style="max-width:360px;text-align:center;background:#fff;border:3px solid #0f0a1e;border-radius:16px;padding:24px;box-shadow:6px 6px 0 #06b6d4;">'
      + '<div style="font-size:18px;font-weight:800;color:#0f0a1e;margin-bottom:8px">Aplikasi belum bisa dimuat</div>'
      + '<div style="font-size:14px;color:#475569;line-height:1.6;margin-bottom:16px">Periksa koneksi internet, matikan VPN bila ada, lalu muat ulang. Kalau masih gagal, coba jaringan lain (WiFi / data seluler).</div>'
      + '<button onclick="location.reload()" style="background:#6d28d9;color:#fff;border:2px solid #0f0a1e;border-radius:10px;padding:10px 18px;font-weight:800;font-size:14px;cursor:pointer">Muat Ulang</button></div>';
    document.body.appendChild(d);
  }
  (async function boot() {
    try {
      var list = await bases();
      var first = await ambil(list, 'head.html');
      var urut = urutDari(list, first.base);
      await pasangHead(first.text);
      var css = await ambil(urut, 'styles.css');
      var st = document.createElement('style');
      st.textContent = css.text;
      document.head.appendChild(st);
      var body = await ambil(urut, 'body.html');
      var app = await ambil(urut, 'app.js');
      var l = document.getElementById('__loader');
      if (l) l.remove();
      document.body.insertAdjacentHTML('afterbegin', body.text);
      await jalankan(app.text);
      console.log('[motion-storyboard] dimuat dari', first.base);
    } catch (err) { gagalMuat(err); }
  })();
})();
