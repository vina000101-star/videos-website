async function watch(id) {
  const v = videos[id]; if (!v) return app.innerHTML = '<p>Video tidak ditemukan.</p>';
  const u = await user();
  const player = yt(v.url) ? `<iframe allowfullscreen src="https://www.youtube-nocookie.com/embed/${yt(v.url)}"></iframe>` : '<video controls playsinline></video>';
  app.innerHTML = `<div class="card">${player}<h2>${esc(v.title)}</h2><p>👁 ${(views[id] || 0) + 1} views</p><div class="row"><button id="like">👍 <span></span></button><button id="fav">♡ Simpan</button><button id="copy">🔗 Salin link</button><button id="rep">🚩 Laporkan</button></div><p>${esc(v.desc)}</p></div>
  <div class="card"><h3>Komentar</h3><textarea id="c" maxlength="300" placeholder="Tulis komentar (tanpa link)…"></textarea><button class="on" id="send">Kirim</button><div id="cm"></div></div><div class="grid">${Object.entries(videos).filter(([k]) => k !== id).slice(0, 6).map(card).join('')}</div>`;
  const el = s => app.querySelector(s);
  if (!yt(v.url)) { const src = v.url || await val('files/' + id); if (/^(https:|data:video\/)/.test(src)) el('video').src = src; }
  db.ref('views/' + id).transaction(n => (n || 0) + 1);
  const likes = async () => el('#like span').textContent = Object.keys(await val('likes/' + id) || {}).length;
  const comments = async () => el('#cm').innerHTML = Object.values(await val('comments/' + id) || {}).reverse().map(c => `<p style="margin-top:12px"><em>${esc(c.name)}</em><br>${esc(c.text)}</p>`).join('');
  likes(); comments();
  const mark = () => el('#fav').textContent = favs().includes(id) ? '♥ Tersimpan' : '♡ Simpan';
  mark(); el('#fav').onclick = () => { toggleFav(id); mark(); };
  el('#like').onclick = async () => { await db.ref(`likes/${id}/${u.uid}`).set(true); likes(); };
  el('#copy').onclick = () => navigator.clipboard.writeText(location.href).then(() => alert('Link disalin'));
  el('#rep').onclick = () => db.ref(`reports/${id}/${u.uid}`).set(true).then(() => alert('Laporan terkirim'));
  el('#send').onclick = async () => {
    const text = el('#c').value.trim(); if (!text) return;
    try { await db.ref('comments/' + id).push({ uid: u.uid, name: 'Pengguna' + u.uid.slice(0, 4), text }); el('#c').value = ''; comments(); }
    catch { alert('Komentar ditolak. Link tidak diperbolehkan.'); }
  };
}
