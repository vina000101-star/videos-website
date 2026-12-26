async function admin() {
  if (!auth.currentUser?.email) {
    app.innerHTML = '<div class="card"><h2>Admin</h2><input id="e" type="email" placeholder="Email"><input id="p" type="password" placeholder="Password"><button class="on" id="in">Masuk</button></div>';
    return app.querySelector('#in').onclick = () => auth.signInWithEmailAndPassword(app.querySelector('#e').value, app.querySelector('#p').value).then(admin, e => alert(e.message));
  }
  try {
    const pend = await val('pending') || {}, reports = await val('reports') || {};
    const row = (id, v, isNew) => `<div class="card"><h3>${esc(v.title)}</h3><p>${esc(v.desc)}<br>${esc(v.url)}</p><div class="row"><button data-see="${esc(id)}">Tonton</button>${isNew ? `<button class="on" data-yes="${esc(id)}">Setujui</button>` : ''}<button data-no="${esc(id)}">Hapus</button></div><div id="p-${esc(id)}"></div></div>`;
    app.innerHTML = '<h2>Menunggu persetujuan</h2>' + Object.entries(pend).map(([i, v]) => row(i, v, true)).join('') + '<h2>Dilaporkan</h2>' + Object.keys(reports).filter(i => videos[i]).map(i => row(i, videos[i])).join('');
    app.querySelectorAll('[data-see]').forEach(b => b.onclick = async () => {
      const id = b.dataset.see, v = pend[id] || videos[id], box = document.getElementById('p-' + id);
      if (yt(v.url)) return box.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${yt(v.url)}"></iframe>`;
      const src = v.url || (v.st ? await disk(id).getDownloadURL() : await val('files/' + id)); box.innerHTML = '<video controls></video>';
      if (/^(https:|data:video\/)/.test(src)) box.firstChild.src = src;
    });
    app.querySelectorAll('[data-yes]').forEach(b => b.onclick = async () => { const id = b.dataset.yes; const item = pend[id].st ? { ...pend[id], url: await disk(id).getDownloadURL() } : pend[id];
      await db.ref().update({ ['videos/' + id]: item, ['pending/' + id]: null }); admin(); });
    app.querySelectorAll('[data-no]').forEach(b => b.onclick = async () => {
      if (!confirm('Hapus video ini?')) return;
      const up = {}; ['videos', 'pending', 'files', 'reports', 'comments', 'likes', 'views'].forEach(p => up[`${p}/${b.dataset.no}`] = null);
      if ((pend[b.dataset.no] || videos[b.dataset.no])?.st) await disk(b.dataset.no).delete().catch(() => alert('File di Storage gagal dihapus, hapus lewat console.'));
      await db.ref().update(up); admin();
    });
  } catch { app.innerHTML = '<p>Akun ini bukan admin.</p>'; }
}
