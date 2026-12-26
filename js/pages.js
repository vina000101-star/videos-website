function favs() { try { return JSON.parse(localStorage.getItem('favs')) || []; } catch { return []; } }
function toggleFav(id) { const f = favs(); try { localStorage.setItem('favs', JSON.stringify(f.includes(id) ? f.filter(x => x !== id) : [...f, id])); } catch {} }
function saved() {
  const items = favs().filter(id => videos[id]).map(id => [id, videos[id]]);
  app.innerHTML = `<h2>♥ Favorit</h2><div class="row"></div><div class="grid">${items.map(card).join('') || '<p>Belum ada video tersimpan.</p>'}</div>`;
}
function about() {
  app.innerHTML = `<div class="card hero"><h1>Tentang <em>Videos Web</em></h1><p>Tempat menonton dan berbagi video pilihan.</p></div>
  <div class="card"><h3>Aturan unggah</h3><p>Hanya video milikmu atau yang kamu berhak bagikan.<br>Tanpa konten dewasa, kekerasan, penipuan, atau rekaman orang tanpa izin.<br>Video yang diunggah langsung tampil setelah berhasil disimpan.</p></div>
  <div class="card"><h3>Pusat bantuan</h3><div class="row"><a class="btn on" href="https://t.me/TryleHost" target="_blank" rel="noopener">Telegram @TryleHost</a></div></div>`;
}
