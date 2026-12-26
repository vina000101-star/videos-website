const readFile = f => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; r.readAsDataURL(f); });
const preview = f => new Promise(ok => {
  const v = document.createElement('video'); v.muted = true; v.preload = 'auto'; v.playsInline = true;
  const end = (t = '') => { const d = Math.floor(v.duration || 0); ok({ thumb: t, dur: d ? `${Math.floor(d / 60)}:${String(d % 60).padStart(2, '0')}` : '' }); };
  v.onloadeddata = () => v.currentTime = Math.min(1, v.duration / 2);
  v.onseeked = () => { const c = document.createElement('canvas'); c.width = 320; c.height = 200; c.getContext('2d').drawImage(v, 0, 0, 320, 200); end(c.toDataURL('image/jpeg', .6)); };
  v.onerror = () => end(); setTimeout(end, 8000); v.src = URL.createObjectURL(f);
});
function upload() {
  app.innerHTML = `<div class="card"><h2>Upload video</h2><input id="t" maxlength="80" placeholder="Judul"><textarea id="d" maxlength="500" placeholder="Deskripsi"></textarea>
  <input id="u" placeholder="Link YouTube / .mp4 (https://…)"><p>atau pilih file, maksimal 150 MB</p><input id="f" type="file" accept="video/*">
  <label class="row"><input type="checkbox" id="ok" style="width:auto"> Video ini milik saya / saya berhak, dan sesuai aturan.</label><button class="on" id="go">Kirim untuk ditinjau</button></div>`;
  const el = s => app.querySelector(s);
  el('#go').onclick = async () => {
    const title = el('#t').value.trim(), url = el('#u').value.trim(), file = el('#f').files[0];
    if (!title || !el('#ok').checked || (!file && !url.startsWith('https://'))) return alert('Isi judul, link atau file, dan centang persetujuan.');
    if (file && (file.size >= 150 * 1024 * 1024 || !file.type.startsWith('video/'))) return alert('Pilih file video di bawah 150 MB.');
    el('#go').disabled = true; el('#go').textContent = 'Mengunggah…';
    try {
      const u = await user(), ref = db.ref('pending').push(), extra = file ? await preview(file) : { thumb: '', dur: '' };
      const big = file && file.size > 7e6;
      if (big) { const task = disk(ref.key).put(file, { contentType: file.type }); task.on('state_changed', p => el('#go').textContent = `Mengunggah ${Math.floor(p.bytesTransferred / p.totalBytes * 100)}%`, () => {}); await task; }
      await ref.set({ st: !!big, title, desc: el('#d').value.trim(), url: file ? '' : url, ...extra, owner: u.uid, ts: Date.now() });
      if (file && !big) await db.ref('files/' + ref.key).set(await readFile(file));
      alert('Terkirim. Video tampil setelah disetujui admin.'); location.hash = '';
    } catch (e) { alert('Gagal: ' + e.message); upload(); }
  };
}
