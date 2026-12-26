function route() {
  const h = location.hash.slice(1); scrollTo(0, 0);
  if (h === 'upload') upload(); else if (h === 'admin') admin(); else if (h === 'saved') saved(); else if (h === 'about') about(); else if (h.startsWith('v-')) watch(h.slice(2)); else home();
}
(async () => {
  try {
    await new Promise(ok => { const off = auth.onAuthStateChanged(() => { off(); ok(); }); });
    views = await val('views') || {};
    db.ref('videos').on('value', s => { const first = !window.ready; window.ready = true; videos = s.val() || {}; if (first) route(); else if (!location.hash) list(); });
    onhashchange = route;
  } catch (e) { app.textContent = 'Gagal terhubung. Cek config.js: ' + e.message; }
})();
