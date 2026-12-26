function list() {
  const items = Object.entries(videos).filter(([, v]) => v.title.toLowerCase().includes(q))
    .sort(([a, x], [b, y]) => tab === 'hot' ? (views[b] || 0) - (views[a] || 0) : tab === 'old' ? x.ts - y.ts : y.ts - x.ts);
  document.getElementById('grid').innerHTML = items.map(card).join('') || '<p>Belum ada video.</p>';
  document.querySelectorAll('[data-t]').forEach(b => b.className = b.dataset.t === tab ? 'on' : '');
}
function home() {
  const top = Object.keys(videos).sort((a, b) => (views[b] || 0) - (views[a] || 0))[0];
  app.innerHTML = `<div class="card hero"><small>✦ KOLEKSI PILIHAN</small><h1>Temukan tontonan <em>istimewa</em> berikutnya.</h1><p>Jelajahi video terbaru dan yang sedang ramai, lalu bagikan karyamu.</p><div class="row"><a class="btn on" href="#upload">Upload video →</a>${top ? `<a class="btn" href="#v-${esc(top)}">▶ Paling ramai</a>` : ''}</div></div>
  <div class="stats"><div><small>TOTAL</small><b>${Object.keys(videos).length}</b></div><div><small>DITONTON</small><b>${Object.values(views).reduce((a, b) => a + b, 0)}</b></div><div><small>STATUS</small><b>Online</b></div></div>
  <input id="q" placeholder="Cari video…"><div class="row card" style="padding:8px"><button data-t="new">✦ Terbaru</button><button data-t="hot">↗ Trending</button><button data-t="old">◷ Terlama</button></div><div class="grid" id="grid"></div>`;
  const s = document.getElementById('q'); s.value = q; s.oninput = () => { q = s.value.toLowerCase(); list(); };
  document.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { tab = b.dataset.t; list(); });
  list();
}
