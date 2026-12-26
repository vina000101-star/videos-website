const preview = f => new Promise(ok => {
  const v = document.createElement('video'); v.muted = true; v.preload = 'metadata'; v.playsInline = true;
  let done = false;
  const end = (thumb = '') => { if (done) return; done = true; const d = Math.floor(v.duration || 0); ok({ thumb, dur: d ? `${Math.floor(d / 60)}:${String(d % 60).padStart(2, '0')}` : '' }); URL.revokeObjectURL(v.src); };
  v.onloadeddata = () => { try { v.currentTime = Math.min(1, (v.duration || 2) / 2); } catch { end(); } };
  v.onseeked = () => { try { const c = document.createElement('canvas'); c.width = 320; c.height = 200; c.getContext('2d').drawImage(v, 0, 0, 320, 200); end(c.toDataURL('image/jpeg', .6)); } catch { end(); } };
  v.onerror = () => end(); setTimeout(() => end(), 7000); v.src = URL.createObjectURL(f);
});
function upload() {
  app.innerHTML = `<div class="card"><h2>Upload video</h2><p>Video yang berhasil diunggah langsung tampil di beranda, tanpa menunggu persetujuan admin.</p><input id="t" maxlength="80" placeholder="Judul video"><textarea id="d" maxlength="500" placeholder="Deskripsi"></textarea><input id="u" placeholder="Link YouTube / video https:// (opsional jika pilih file)"><p>Pilih file video, maksimal 150 MB. File disimpan di Firebase Storage.</p><input id="f" type="file" accept="video/*"><label class="row"><input type="checkbox" id="ok" style="width:auto"> Video ini milik saya / saya berhak membagikannya dan sesuai aturan.</label><button class="on" id="go">Upload dan publikasikan</button><p id="status" role="status"></p></div>`;
  const el = s => app.querySelector(s);
  el('#go').onclick = async () => {
    const title = el('#t').value.trim(), url = el('#u').value.trim(), file = el('#f').files[0];
    if (!title || !el('#ok').checked || (!file && !/^https:\/\//i.test(url))) return alert('Isi judul, pilih file atau masukkan link HTTPS, lalu centang persetujuan.');
    if (file && (file.size > 150 * 1024 * 1024 || !file.type.startsWith('video/'))) return alert('Pilih file video maksimal 150 MB.');
    const btn = el('#go'), status = el('#status'); btn.disabled = true;
    try {
      const current = await user();
      const ref = db.ref('videos').push();
      const extra = file ? await preview(file) : { thumb: '', dur: '' };
      let videoUrl = url;
      if (file) {
        status.textContent = 'Menyiapkan upload…';
        const task = disk(ref.key).put(file, { contentType: file.type });
        task.on('state_changed', snap => {
          const pct = snap.totalBytes ? Math.floor(snap.bytesTransferred / snap.totalBytes * 100) : 0;
          status.textContent = `Mengunggah ${pct}%`;
          btn.textContent = `Mengunggah ${pct}%`;
        });
        await task;
        videoUrl = await disk(ref.key).getDownloadURL();
      }
      await ref.set({ title, desc: el('#d').value.trim(), url: videoUrl, thumb: extra.thumb, dur: extra.dur, owner: current.uid, ts: Date.now() });
      alert('Berhasil! Video kamu langsung dipublikasikan.'); location.hash = ''; route();
    } catch (e) {
      console.error(e); status.textContent = 'Upload gagal: ' + (e.code || e.message || 'Kesalahan tidak diketahui');
      btn.disabled = false; btn.textContent = 'Coba upload lagi';
      alert('Gagal upload: ' + (e.message || e));
    }
  };
}
