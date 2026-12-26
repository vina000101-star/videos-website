# Upload ke Vercel
1. Ekstrak zip.
2. github.com > New repository (videos-website) > uploading an existing file > seret SEMUA isi folder (index.html harus di paling atas) > Commit.
3. vercel.com > Continue with GitHub > Add New > Project > Import repo.
4. Project Name: videos-website. Framework Preset: Other. Deploy.
5. Buka https://videos-website.vercel.app lalu verifikasi di Google Search Console.

# Firebase (asentas-4fda5)
1. Authentication: aktifkan Anonymous dan Email/Password; tambah user admin, salin UID.
2. Realtime Database > Rules: tempel firebase/database.rules.json > Publish.
3. Data: admins/UID = true (boolean).
4. Video di atas 7 MB (opsional, perlu paket Blaze): Storage > Rules: tempel firebase/storage.rules, ganti GANTI_UID_ADMIN > Publish.
Panel admin: https://videos-website.vercel.app/#admin
